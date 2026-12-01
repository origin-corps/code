import { EventEmitter, once } from 'node:events'
import { PassThrough, Writable } from 'node:stream'
import { describe, expect, it } from 'vitest'
import { JsonRpcLineTransport, JsonRpcResponseError } from '../src/index.ts'

function transportPair() {
  const aToB = new PassThrough()
  const bToA = new PassThrough()
  const a = new JsonRpcLineTransport(bToA, aToB)
  const b = new JsonRpcLineTransport(aToB, bToA)
  return { a, b, aToB, bToA }
}

describe('JsonRpcLineTransport', () => {
  it('supports bidirectional requests and notifications over newline-delimited JSON-RPC', async () => {
    const { a, b } = transportPair()
    const notifications: Record<string, unknown>[] = []

    a.onRequest(async (method, params) => {
      expect(method).toBe('echo')
      return { echoed: params }
    })
    b.onNotification((method, params) => {
      notifications.push({ method, params })
    })
    a.start()
    b.start()

    const response = await b.request('echo', { value: 42 })
    expect(response).toEqual({ echoed: { value: 42 } })

    a.notify('session.status', { sessionId: 'main', status: 'idle' })
    a.notify('heartbeat')
    await new Promise(resolve => setTimeout(resolve, 10))
    expect(notifications).toEqual([
      { method: 'session.status', params: { sessionId: 'main', status: 'idle' } },
      { method: 'heartbeat', params: {} },
    ])

    a.close()
    b.close()
  })

  it('reports JSON-RPC request errors from the remote peer with their wire code', async () => {
    const { a, b } = transportPair()
    a.onRequest(async () => {
      throw new Error('handler boom')
    })
    a.start()
    b.start()

    const failure = await b.request('explode', {}).then(
      () => { throw new Error('request unexpectedly succeeded') },
      (error: unknown) => error,
    )
    expect(failure).toBeInstanceOf(JsonRpcResponseError)
    expect(failure).toMatchObject({ message: 'handler boom', code: -32603, data: undefined })

    a.close()
    b.close()
  })

  it('returns an internal error when a handler result cannot be serialized', async () => {
    const { a, b } = transportPair()
    a.onRequest(async () => ({ value: 1n }))
    a.start()
    b.start()

    await expect(b.request('unserializable-result', {})).rejects.toMatchObject({ code: -32603 })

    a.close()
    b.close()
  })

  it('returns an internal error when a handler resolves undefined', async () => {
    const { a, b } = transportPair()
    a.onRequest(async () => undefined)
    a.start()
    b.start()

    await expect(b.request('undefined-result', {})).rejects.toMatchObject({ code: -32603 })

    a.close()
    b.close()
  })

  it('rejects immediately on a pre-aborted signal without registering pending state', async () => {
    const { b } = transportPair()
    b.start()
    const controller = new AbortController()
    controller.abort(new Error('already gone'))
    await expect(b.request('never-sent', {}, controller.signal)).rejects.toThrow('already gone')
    expect((b as unknown as { pending: Map<string, unknown> }).pending.size).toBe(0)
    b.close()
  })

  it('abandons a pending request on abort, stringifying a non-Error reason', async () => {
    const { b } = transportPair()
    b.start()
    const controller = new AbortController()
    const pending = b.request('never-answered', {}, controller.signal)
    controller.abort('plain-string-reason')
    await expect(pending).rejects.toThrow('JSON-RPC request aborted: plain-string-reason')
    // The abandonment removed the pending entry — nothing is retained for a
    // response that may never come.
    expect((b as unknown as { pending: Map<string, unknown> }).pending.size).toBe(0)
    b.close()
  })

  it('preserves structured error data from an error response frame', async () => {
    const { aToB, bToA, b } = transportPair()
    b.start()

    const pending = b.request('remote-error-data', {})
    const requestChunk = (await once(bToA, 'data'))[0] as Buffer | string
    const request = JSON.parse(String(requestChunk)) as { id: string }
    aToB.write(`${JSON.stringify({ jsonrpc: '2.0', id: request.id, error: { code: 7, message: 'structured', data: { detail: 'x' } } })}\n`)

    const failure = await pending.then(
      () => { throw new Error('request unexpectedly succeeded') },
      (error: unknown) => error,
    )
    expect(failure).toBeInstanceOf(JsonRpcResponseError)
    expect(failure).toMatchObject({ code: 7, message: 'structured', data: { detail: 'x' } })

    b.close()
  })

  it('stringifies non-Error request handler failures', async () => {
    const { a, b } = transportPair()
    a.onRequest(async () => {
      throw 'string boom'
    })
    a.start()
    b.start()

    await expect(b.request('explode-string', {})).rejects.toThrow('string boom')

    a.close()
    b.close()
  })

  it('reports method-not-found when no request handler is installed', async () => {
    const { a, b } = transportPair()
    a.start()
    b.start()

    await expect(b.request('missing', {})).rejects.toThrow('method not found: missing')

    a.close()
    b.close()
  })

  it('normalizes non-object request params and ignores notifications without a handler', async () => {
    const { aToB, bToA, b } = transportPair()
    const seen: Record<string, unknown>[] = []
    b.onRequest(async (method, params) => {
      seen.push({ method, params })
      return { ok: true }
    })
    b.start()

    aToB.write('{"jsonrpc":"2.0","method":"ignored"}\n')
    aToB.write('{"jsonrpc":"2.0","id":7,"method":"array-params","params":[]}\n')
    const chunk = (await once(bToA, 'data'))[0] as Buffer | string

    expect(seen).toEqual([{ method: 'array-params', params: {} }])
    expect(JSON.parse(String(chunk))).toEqual({ jsonrpc: '2.0', id: 7, result: { ok: true } })
    b.close()
  })

  it('ignores malformed frames and accepts notifications without params', async () => {
    const { aToB, b } = transportPair()
    const notifications: Record<string, unknown>[] = []
    b.onNotification((method, params) => {
      notifications.push({ method, params })
    })
    b.start()
    b.start()

    aToB.write('not json\n')
    aToB.write('\n')
    aToB.write('null\n')
    aToB.write('{"jsonrpc":"2.0","params":{}}\n')
    aToB.write('{"jsonrpc":"2.0","method":"tick"}\n')
    aToB.emit('data', '{"jsonrpc":"2.0","method":"string-chunk"}\n')
    await new Promise(resolve => setTimeout(resolve, 10))

    expect(notifications).toEqual([
      { method: 'tick', params: {} },
      { method: 'string-chunk', params: {} },
    ])
    b.close()
  })

  it('preserves multibyte UTF-8 characters split across Buffer chunks', async () => {
    const input = new PassThrough()
    const output = new PassThrough()
    const transport = new JsonRpcLineTransport(input, output)
    const notifications: Record<string, unknown>[] = []
    transport.onNotification((method, params) => { notifications.push({ method, params }) })
    transport.start()

    const frame = Buffer.from(`${JSON.stringify({ jsonrpc: '2.0', method: 'message', params: { text: '你好' } })}\n`)
    const character = Buffer.from('你')
    const characterStart = frame.indexOf(character)
    expect(characterStart).toBeGreaterThanOrEqual(0)
    input.write(frame.subarray(0, characterStart + 1))
    input.write(frame.subarray(characterStart + 1))
    await new Promise(resolve => setTimeout(resolve, 10))

    expect(notifications).toEqual([{ method: 'message', params: { text: '你好' } }])
    transport.close()
  })

  it('flush waits for all earlier output writes', async () => {
    const events: string[] = []
    const output = new Writable({
      write(chunk: Buffer, _encoding, callback) {
        const label = chunk.length === 0 ? 'barrier' : 'frame'
        events.push(`start:${label}`)
        setTimeout(() => {
          events.push(`finish:${label}`)
          callback()
        }, 5)
      },
    })
    const transport = new JsonRpcLineTransport(new PassThrough(), output)

    transport.notify('tick')
    await transport.flush()

    expect(events).toEqual([
      'start:frame',
      'finish:frame',
      'start:barrier',
      'finish:barrier',
    ])
    transport.close()
  })

  it('reports an output callback failure from flush', async () => {
    const output = new Writable({
      write(_chunk, _encoding, callback) {
        callback(new Error('flush failed'))
      },
    })
    const transport = new JsonRpcLineTransport(new PassThrough(), output)

    await expect(transport.flush()).rejects.toThrow('flush failed')
    transport.close()
  })

  it('rejects pending and future requests when the output stream errors', async () => {
    const input = new PassThrough()
    const error = Object.assign(new Error('broken pipe'), { code: 'EPIPE' })
    const output = new Writable({
      write(_chunk, _encoding, callback) {
        setImmediate(() => {
          callback(error)
        })
      },
    })
    const transport = new JsonRpcLineTransport(input, output)
    const outputClosed = new Promise<void>(resolve => output.once('close', () => resolve()))
    const uncaughtErrors: unknown[] = []
    const onUncaughtException = (uncaughtError: unknown): void => {
      uncaughtErrors.push(uncaughtError)
    }
    process.on('uncaughtException', onUncaughtException)
    transport.start()

    const pending = transport.request('write-fails', {})

    try {
      await expect(pending).rejects.toBe(error)
      await outputClosed
      expect(uncaughtErrors).toEqual([])
      await expect(transport.request('after-output-error', {})).rejects.toBe(error)
    } finally {
      process.off('uncaughtException', onUncaughtException)
      transport.close()
    }

    await new Promise<void>(resolve => setImmediate(resolve))
    expect(output.listenerCount('error')).toBe(0)
  })

  it('keeps output error handling until in-flight writes settle after close', async () => {
    const input = new PassThrough()
    const error = Object.assign(new Error('broken pipe'), { code: 'EPIPE' })
    let finishWrite: ((error?: Error | null) => void) | undefined
    const output = new Writable({
      write(_chunk, _encoding, callback) {
        finishWrite = callback
      },
    })
    const transport = new JsonRpcLineTransport(input, output)
    const outputClosed = new Promise<void>(resolve => output.once('close', () => resolve()))
    const uncaughtErrors: unknown[] = []
    const onUncaughtException = (uncaughtError: unknown): void => {
      uncaughtErrors.push(uncaughtError)
    }
    process.on('uncaughtException', onUncaughtException)
    transport.start()

    const pending = transport.request('write-fails', {})
    try {
      transport.close()

      expect(output.listenerCount('error')).toBe(1)
      await expect(pending).rejects.toThrow('JSON-RPC transport closed')
      if (!finishWrite) throw new Error('output write did not start')
      finishWrite(error)

      await outputClosed
      expect(uncaughtErrors).toEqual([])
      expect(output.listenerCount('error')).toBe(0)
    } finally {
      process.off('uncaughtException', onUncaughtException)
      transport.close()
    }
  })


  it('answers requests accepted before input EOF, including handler failures', async () => {
    const input = new PassThrough()
    const output = new PassThrough()
    const transport = new JsonRpcLineTransport(input, output)
    let releaseHandlers!: () => void
    const handlerGate = new Promise<void>(resolve => { releaseHandlers = resolve })
    let handlersStarted = 0
    let resolveHandlersStarted!: () => void
    const bothHandlersStarted = new Promise<void>(resolve => { resolveHandlersStarted = resolve })
    const responses: Record<string, unknown>[] = []
    let responseBuffer = ''
    let resolveResponses!: () => void
    const bothResponsesReceived = new Promise<void>(resolve => { resolveResponses = resolve })

    transport.onRequest(async method => {
      handlersStarted += 1
      if (handlersStarted === 2) resolveHandlersStarted()
      await handlerGate
      if (method === 'handler-fails') throw new Error('handler failed after EOF')
      return { delivered: 'after EOF' }
    })
    output.on('data', (chunk: Buffer | string) => {
      responseBuffer += String(chunk)
      for (;;) {
        const newline = responseBuffer.indexOf('\n')
        if (newline < 0) break
        const line = responseBuffer.slice(0, newline)
        responseBuffer = responseBuffer.slice(newline + 1)
        responses.push(JSON.parse(line) as Record<string, unknown>)
        if (responses.length === 2) resolveResponses()
      }
    })
    transport.start()

    input.write([
      JSON.stringify({ jsonrpc: '2.0', id: 'success', method: 'succeed' }),
      JSON.stringify({ jsonrpc: '2.0', id: 'failure', method: 'handler-fails' }),
    ].join('\n') + '\n')
    await bothHandlersStarted
    const inputEnded = once(input, 'end')
    input.end()
    await inputEnded
    releaseHandlers()
    await bothResponsesReceived

    expect(responses).toEqual(expect.arrayContaining([
      { jsonrpc: '2.0', id: 'success', result: { delivered: 'after EOF' } },
      { jsonrpc: '2.0', id: 'failure', error: { code: -32603, message: 'handler failed after EOF' } },
    ]))
    transport.close()
  })

  it('keeps the output error listener until asynchronous destruction emits close', async () => {
    const error = Object.assign(new Error('broken pipe'), { code: 'EPIPE' })
    const output = new Writable({
      write(_chunk, _encoding, callback) {
        callback(error)
      },
      destroy(failure, callback) {
        setTimeout(() => callback(failure), 20)
      },
    })
    const outputClosed = new Promise<void>(resolve => output.once('close', () => resolve()))
    const transport = new JsonRpcLineTransport(new PassThrough(), output)
    const uncaughtErrors: unknown[] = []
    const onUncaughtException = (uncaughtError: unknown): void => {
      uncaughtErrors.push(uncaughtError)
    }
    process.on('uncaughtException', onUncaughtException)

    try {
      transport.notify('will-fail')
      transport.close()
      expect(output.listenerCount('error')).toBe(1)
      await outputClosed
      expect(uncaughtErrors).toEqual([])
      expect(output.listenerCount('error')).toBe(0)
    } finally {
      process.off('uncaughtException', onUncaughtException)
      transport.close()
    }
  })

  it('rejects pending requests when the input closes', async () => {
    const { aToB, b } = transportPair()
    b.start()

    const pending = b.request('never-replies', {})
    aToB.end()

    await expect(pending).rejects.toThrow('JSON-RPC input closed')
    await expect(b.request('after-eof', {})).rejects.toThrow('JSON-RPC input closed')
    b.close()
  })

  it('rejects pending requests when the input errors', async () => {
    const { aToB, b } = transportPair()
    b.start()

    const pending = b.request('never-replies', {})
    aToB.emit('error', new Error('input broke'))

    await expect(pending).rejects.toThrow('input broke')
    await expect(b.request('after-error', {})).rejects.toThrow('input broke')
    b.close()
  })

  it('rejects pending requests when the transport closes', async () => {
    const { b } = transportPair()

    const pending = b.request('never-replies', {})
    b.close()

    await expect(pending).rejects.toThrow('JSON-RPC transport closed')
    await expect(b.request('after-close', {})).rejects.toThrow('JSON-RPC transport closed')
  })

  it('rejects a request when writing the frame throws', async () => {
    const input = new PassThrough()
    const output = Object.assign(new EventEmitter(), {
      write() {
        throw new Error('write exploded')
      },
    })
    const transport = new JsonRpcLineTransport(input, output as never)

    await expect(transport.request('write-fails', {})).rejects.toThrow('write exploded')
    transport.close()
  })

  it('stringifies non-Error write failures', async () => {
    const input = new PassThrough()
    const output = Object.assign(new EventEmitter(), {
      write() {
        throw 'write string'
      },
    })
    const transport = new JsonRpcLineTransport(input, output as never)

    await expect(transport.request('write-fails', {})).rejects.toThrow('write string')
    transport.close()
  })

  it('uses a fallback message for malformed JSON-RPC error responses', async () => {
    const { aToB, bToA, b } = transportPair()
    b.start()

    const pending = b.request('remote-error', {})
    const requestChunk = (await once(bToA, 'data'))[0] as Buffer | string
    const request = JSON.parse(String(requestChunk)) as { id: string }
    aToB.write(`${JSON.stringify({ jsonrpc: '2.0', id: request.id, error: {} })}\n`)

    await expect(pending).rejects.toThrow('JSON-RPC error')
    b.close()
  })

  it('ignores responses that do not match a pending request', async () => {
    const { aToB, b } = transportPair()
    b.start()

    aToB.write('{"jsonrpc":"2.0","id":"unknown","result":{"ignored":true}}\n')
    await new Promise(resolve => setTimeout(resolve, 10))

    b.close()
  })
})
