/**
 * Newline-delimited JSON-RPC 2.0 over byte streams. Frames with `id` and
 * `method` are requests, `id` alone is a response, and `method` alone is a
 * notification. Malformed lines are ignored; handler failures become error frames.
 *
 * @module @deepseek-ai/dsh-sdk-protocol/transport
 */

import { randomUUID } from 'node:crypto'
import type { Readable, Writable } from 'node:stream'
import { StringDecoder } from 'node:string_decoder'

type JsonRpcId = string | number
type RequestHandler = (method: string, params: Record<string, unknown>) => Promise<unknown>
type NotificationHandler = (method: string, params: Record<string, unknown>) => void

/** A JSON-RPC error response, preserving the wire `code` and optional `data`. */
export class JsonRpcResponseError extends Error {
  /**
   * @param code - the wire error code, or `undefined` when the peer sent none.
   * @param message - the wire error message.
   * @param data - the optional structured error payload, verbatim.
   */
  constructor(readonly code: number | undefined, message: string, readonly data?: unknown) {
    super(message)
    this.name = 'JsonRpcResponseError'
  }
}

/**
 * Outbound request and notification surface used by the runtime server and
 * SDK clients.
 */
export interface JsonRpcTransportPeer {
  /**
   * Send a request and await its response.
   * @param method - the JSON-RPC method name.
   * @param params - the request parameters object.
   * @param signal - optional cancellation; removes the pending waiter, rejects on abort, and ignores late responses.
   * @returns the result; rejects with {@link JsonRpcResponseError} on an error
   * response, and with a plain `Error` on a write failure or closure.
   */
  request(method: string, params: object, signal?: AbortSignal): Promise<unknown>
  /**
   * Send a notification; omitted params produce no `params` member.
   * @param method - the JSON-RPC method name.
   * @param params - the optional notification parameters object.
   */
  notify(method: string, params?: object): void
}

interface PendingRequest {
  resolve: (value: unknown) => void
  reject: (error: Error) => void
}

/**
 * Line-delimited endpoint over caller-owned streams. {@link start} attaches input
 * listeners; outbound writes also observe output errors. {@link close} rejects
 * pending requests without destroying the streams. Closure, input end and errors,
 * and output write errors permanently reject pending and later outbound requests
 * with the first failure; accepted inbound requests may still answer after input
 * termination while the output remains usable.
 * Missing request handlers return `-32601`; handler failures and non-serializable results return `-32603`.
 * Notifications without a handler are dropped.
 */
export class JsonRpcLineTransport implements JsonRpcTransportPeer {
  private buffer = ''
  private failure: Error | undefined
  private readonly decoder = new StringDecoder('utf8')
  private outputErrorListenerAttached = false
  private outputErrorListenerRemovalRequested = false
  private outputFailure: Error | undefined
  private outputFailureNeedsClose = false
  private outputCloseObserved = false
  private pendingOutputWrites = 0
  private closed = false
  private started = false
  private requestHandler: RequestHandler | undefined
  private notificationHandler: NotificationHandler | undefined
  private readonly pending = new Map<JsonRpcId, PendingRequest>()

  constructor(
    private readonly input: Readable,
    private readonly output: Writable,
  ) {}

  /** Attach the input listeners and begin reading frames. Idempotent. */
  start(): void {
    if (this.started) return
    this.started = true
    this.input.on('data', this.onData)
    this.input.on('error', this.onInputError)
    this.input.on('end', this.onInputEnd)
  }

  /**
   * Detach input listeners and reject pending and future outbound requests. The
   * output error listener remains until in-flight writes settle. Safe before
   * {@link start}; starting again does not reset the request failure.
   */
  close(): void {
    this.closed = true
    this.input.off('data', this.onData)
    this.input.off('error', this.onInputError)
    this.input.off('end', this.onInputEnd)
    this.requestOutputErrorListenerRemoval()
    this.failPending(new Error('JSON-RPC transport closed'))
  }

  /**
   * Install the request handler, replacing any prior handler.
   * @param handler - resolves to the response `result`; a rejection becomes a
   * `-32603` error response carrying the message.
   */
  onRequest(handler: RequestHandler): void {
    this.requestHandler = handler
  }

  /**
   * Install the notification handler, replacing any prior handler.
   * @param handler - invoked per notification with the method and normalized
   * params object.
   */
  onNotification(handler: NotificationHandler): void {
    this.notificationHandler = handler
  }

  /**
   * Send a request and await its response.
   * @param method - the JSON-RPC method name.
   * @param params - the request parameters object.
   * @param signal - optional abandonment signal: aborting removes the pending
   * entry (no state is retained for a response that may never come) and
   * rejects with the signal's reason.
   * @returns the result; rejects per {@link JsonRpcTransportPeer.request}.
   */
  request(method: string, params: object, signal?: AbortSignal): Promise<unknown> {
    if (this.failure !== undefined) return Promise.reject(this.failure)
    const id = `req_${randomUUID().replaceAll('-', '')}`
    const message = { jsonrpc: '2.0', id, method, params }
    return new Promise((resolve, reject) => {
      let detach = (): void => {}
      if (signal !== undefined) {
        if (signal.aborted) {
          reject(abortError(signal.reason))
          return
        }
        const onAbort = (): void => {
          this.pending.delete(id)
          reject(abortError(signal.reason))
        }
        signal.addEventListener('abort', onAbort, { once: true })
        detach = () => { signal.removeEventListener('abort', onAbort) }
      }
      this.pending.set(id, {
        resolve: (value) => {
          detach()
          resolve(value)
        },
        reject: (error) => {
          detach()
          reject(error)
        },
      })
      try {
        this.write(message)
      } catch (error) {
        this.pending.delete(id)
        detach()
        reject(error instanceof Error ? error : new Error(String(error)))
      }
    })
  }

  notify(method: string, params?: object): void {
    this.write(params === undefined ? { jsonrpc: '2.0', method } : { jsonrpc: '2.0', method, params })
  }

  /**
   * Wait for prior frame write callbacks. The empty barrier emits no bytes.
   * @returns a promise that settles with the output write callback.
   */
  flush(): Promise<void> {
    return new Promise<void>((resolve, reject) => {
      this.writeOutput('', (error) => {
        if (error) reject(error)
        else resolve()
      })
    })
  }

  private readonly onData = (chunk: Buffer | string): void => {
    this.buffer += typeof chunk === 'string' ? chunk : this.decoder.write(chunk)
    this.drainLines()
  }

  private drainLines(): void {
    for (;;) {
      const newline = this.buffer.indexOf('\n')
      if (newline < 0) break
      const line = this.buffer.slice(0, newline).trim()
      this.buffer = this.buffer.slice(newline + 1)
      if (!line) continue
      void this.handleLine(line).catch((error: unknown) => {
        this.failPending(error instanceof Error ? error : new Error(String(error)))
      })
    }
  }

  private readonly onInputError = (error: Error): void => {
    this.failPending(error)
  }

  private readonly onOutputError = (error: Error): void => {
    this.failOutput(error, true)
  }

  private readonly onOutputClose = (): void => {
    this.outputCloseObserved = true
    this.outputErrorListenerRemovalRequested = true
    this.failOutput(this.outputFailure ?? new Error('JSON-RPC output closed'), false)
    this.removeOutputErrorListenerWhenIdle()
  }

  private readonly onInputEnd = (): void => {
    this.buffer += this.decoder.end()
    this.drainLines()
    this.failPending(new Error('JSON-RPC input closed'))
  }

  private async handleLine(line: string): Promise<void> {
    let message: unknown
    try {
      message = JSON.parse(line)
    } catch {
      // Only JSON syntax errors reach this catch; malformed peer lines are ignored.
      return
    }
    if (!message || typeof message !== 'object') return
    const frame = message as Record<string, unknown>
    const id = frame.id
    const method = frame.method
    if ((typeof id === 'string' || typeof id === 'number') && typeof method === 'string') {
      await this.handleIncomingRequest(id, method, objectParams(frame.params))
      return
    }
    if (typeof id === 'string' || typeof id === 'number') {
      this.handleIncomingResponse(id, frame)
      return
    }
    if (typeof method === 'string') {
      this.notificationHandler?.(method, objectParams(frame.params))
    }
  }

  private async handleIncomingRequest(id: JsonRpcId, method: string, params: Record<string, unknown>): Promise<void> {
    const handler = this.requestHandler
    let response: string
    if (!handler) {
      response = this.serializeFrame({
        jsonrpc: '2.0',
        id,
        error: { code: -32601, message: 'method not found: ' + method },
      })
    } else {
      try {
        const result = await handler(method, params)
        response = this.serializeFrame({ jsonrpc: '2.0', id, result })
      } catch (error) {
        response = this.serializeFrame({
          jsonrpc: '2.0',
          id,
          error: { code: -32603, message: error instanceof Error ? error.message : String(error) },
        })
      }
    }

    try {
      // A request accepted before input termination may still be answered.
      // Output failures are handled separately and must not trigger a second frame.
      this.writeOutput(response, undefined, true)
    } catch {
      // writeOutput records output failures; a closed transport cannot answer.
    }
  }

  private handleIncomingResponse(id: JsonRpcId, frame: Record<string, unknown>): void {
    const pending = this.pending.get(id)
    if (!pending) return
    this.pending.delete(id)
    if (frame.error && typeof frame.error === 'object') {
      const error = frame.error as Record<string, unknown>
      pending.reject(new JsonRpcResponseError(
        typeof error.code === 'number' ? error.code : undefined,
        typeof error.message === 'string' ? error.message : 'JSON-RPC error',
        error.data,
      ))
      return
    }
    pending.resolve(frame.result)
  }

  private serializeFrame(message: Record<string, unknown>): string {
    const serialized = JSON.stringify(message)
    if (serialized === undefined) throw new TypeError('JSON-RPC frame could not be serialized')
    if (Object.prototype.hasOwnProperty.call(message, 'result')) {
      const encoded = JSON.parse(serialized) as Record<string, unknown>
      if (!Object.prototype.hasOwnProperty.call(encoded, 'result')) {
        throw new TypeError('JSON-RPC handler result could not be serialized')
      }
    }
    return serialized + '\n'
  }

  private write(message: Record<string, unknown>, allowAfterInputFailure = false): void {
    this.writeOutput(this.serializeFrame(message), undefined, allowAfterInputFailure)
  }

  private writeOutput(
    chunk: string,
    callback?: (error?: Error | null) => void,
    allowAfterInputFailure = false,
  ): void {
    if (this.closed) throw this.failure ?? new Error('JSON-RPC transport closed')
    if (this.outputFailure !== undefined) throw this.outputFailure
    if (!allowAfterInputFailure && this.failure !== undefined) throw this.failure
    if (this.outputCloseObserved || this.output.destroyed) {
      const error = this.outputFailure ?? new Error('JSON-RPC output closed')
      this.failOutput(error, false)
      throw error
    }

    this.attachOutputErrorListener()
    this.pendingOutputWrites += 1
    try {
      this.output.write(chunk, (error) => {
        if (error) this.failOutput(error, true)
        try {
          callback?.(error)
        } finally {
          this.finishOutputWrite()
        }
      })
    } catch (error) {
      this.finishOutputWrite()
      const failure = error instanceof Error ? error : new Error(String(error))
      this.failOutput(failure, false)
      throw failure
    }
  }

  private attachOutputErrorListener(): void {
    if (this.outputErrorListenerAttached) return
    this.outputErrorListenerAttached = true
    this.output.on('error', this.onOutputError)
    this.output.once('close', this.onOutputClose)
  }

  private requestOutputErrorListenerRemoval(): void {
    if (!this.outputErrorListenerAttached) return
    this.outputErrorListenerRemovalRequested = true
    this.removeOutputErrorListenerWhenIdle()
  }

  private finishOutputWrite(): void {
    this.pendingOutputWrites -= 1
    this.removeOutputErrorListenerWhenIdle()
  }

  private removeOutputErrorListenerWhenIdle(): void {
    if (!this.outputErrorListenerRemovalRequested || this.pendingOutputWrites > 0) return
    if (this.outputFailureNeedsClose && !this.outputCloseObserved) return
    this.output.off('error', this.onOutputError)
    this.output.off('close', this.onOutputClose)
    this.outputErrorListenerAttached = false
    this.outputErrorListenerRemovalRequested = false
  }

  private failOutput(error: Error, waitForClose: boolean): void {
    this.outputFailure ??= error
    this.outputFailureNeedsClose ||= waitForClose
    this.outputErrorListenerRemovalRequested = true
    this.failPending(error)
    this.removeOutputErrorListenerWhenIdle()
  }

  private failPending(error: Error): void {
    this.failure ??= error
    const pending = [...this.pending.values()]
    this.pending.clear()
    for (const waiter of pending) waiter.reject(error)
  }
}

/** Normalize JSON-RPC `params` to a plain object (arrays and scalars collapse to `{}`). */
function objectParams(params: unknown): Record<string, unknown> {
  return params && typeof params === 'object' && !Array.isArray(params) ? params as Record<string, unknown> : {}
}

/** Normalize an abort reason into the rejection Error (a non-Error reason is stringified). */
function abortError(reason: unknown): Error {
  return reason instanceof Error ? reason : new Error(`JSON-RPC request aborted: ${String(reason)}`)
}
