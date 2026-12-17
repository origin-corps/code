# Planning (Launcher)

Index page for the launcher workspace planning record. The record
itself was not moved, rewritten, or reformatted by the documentation
pass that created this page.

## Records

| Record | Location | State |
|---|---|---|
| Workspace progress log | `code/docs/PROGRESS.md` | Canonical, untouched, in place |
| Superproject grind tree | Plan record (see presence note) | Presence-checked per checkout |
| Defect register | Plan record (see presence note) | Presence-checked per checkout |
| This index | `code/docs/planning/README.md` | Created by the documentation pass |

## Presence note (verified discrepancy)

Superproject rule files place the plan record under a `.plan/`
directory at the Fusion root. In the working tree used to write this
documentation set, that directory does not exist: a direct read
returned a not-found error, and the root listing contains no such
folder. The same record set (telemetry, operation-clean documents,
review tracking) is present in the operator's local reference
snapshot outside the repository.

Consequences applied here and across the documentation sets:

- Plan paths are cited as the rule-file home of a record, with
  presence to be re-checked in each checkout.
- Snapshot paths are named as provenance, never used as published
  links that a reader without the snapshot could follow.
- Dashboard regeneration is documented as a command for trees that
  contain it; no gate result is quoted from prose memory.

## Rules carried into this workspace

The snapshot grind-tree head states the operating rules plainly:
one specific task is taken, broken into sub-to-dos, and ground to
completion before shifting; the dashboard is regenerated after
every step where the tree exists; tests are never weakened; every
claim carries command, output, and file location. The defect
discipline matches: open items stay open until fixed with evidence,
superseded items are marked with their successor named, and review
comments are addressed or explicitly deferred with a link.

## What lives where

| Question | Answer home |
|---|---|
| What happened in this workspace, in order | `code/docs/PROGRESS.md` |
| What is the superproject doing next | Plan-record grind tree (presence-checked) |
| What defects are open | Plan-record defect register (presence-checked) |
| How to contribute | `CONTRIBUTING.md` at workspace root; `fusion/docs/contributing/` |

## Cross-references

Progress log: `../PROGRESS.md`.
Workspace map: `../README.md`.
Superproject telemetry: `fusion/docs/telemetry-and-planning/README.md`.
Contributing discipline: `fusion/docs/contributing/README.md`.

## Detailed annex: how the records relate

| Record | Owner layer | Update trigger |
|---|---|---|
| `code/docs/PROGRESS.md` | Launcher workspace | Work performed inside `code/` |
| Grind tree (plan record) | Superproject | Task order or task state changes |
| Defect register (plan record) | Superproject | A defect is found, verified, fixed, or closed |
| Dashboard (generated) | Superproject | Any plan, ledger, pin, or count change |
| This index page | Launcher documentation | The log gains a new role or section |

## Presence caveat restated with evidence

Rule files at the Fusion root place the plan record under a
`.plan/` directory. Verification during this documentation pass:

1. A direct read of `.plan/telemetry` returned a not-found error.
2. The Fusion root listing contains no `.plan/` entry, while other
   dot-folders (`.claude/`, `.git/`, `.vscode/`) are present.
3. The same record set exists in the local snapshot at
   `_archive/_draft/`: `telemetry/` with dashboard, grind tree,
   censuses, and generator; `docs/operation-clean/` with the
   decision log and ladder; `review-tracking/` with defects,
   master plan, and queues.

Therefore: presence is a per-checkout fact. Document it, never
assume it in either direction.

## Operating rules in full (from the snapshot grind-tree head)

- One specific task is taken and broken into sub-to-dos.
- That one task is ground to completion before shifting: research,
  bug fixing, security audits, and a detailed breakdown where the
  task calls for one (the snapshot names Inferno as its example).
- The dashboard is regenerated after every step, in trees that
  contain it.
- Research uses the in-app browser; if a site will not open, the
  operator supplies the content.
- Tests are never weakened to make a run pass.
- Every claim carries command, output, and file location.
- Loop transformers and loop quantization are different things
  and must not be conflated (snapshot reminder, verbatim rule).

## Goal hierarchy (snapshot reminder, paraphrased with status)

| Level | Statement | Status kind |
|---|---|---|
| Main goal | The entire Fusion superproject, complete | Programme goal |
| Side goal | Maximum quality at exact 1.0 BPW (1.5 BPW is the implemented stepping stone) | Target with implemented-state facts |
| Research breadth | FP and INT families both in scope | Standing direction |
| Loop quantization | Never implemented anywhere; first implementation is project work | Open flagship gap |

## Update procedure for this workspace log

1. Append entries to `code/docs/PROGRESS.md`; never rewrite old
   entries out of order.
2. Keep each entry dated and evidence-bearing (command, output,
   file location).
3. Mirror cross-component state in the superproject plan record
   when that record is present in the checkout; otherwise note
   snapshot provenance in the working thread.
4. Regenerate derived instruments only from trees containing
   them.
5. Link new log sections from this page in the same change.

## Cross-reference closure

Progress log: `../PROGRESS.md`. Workspace map: `../README.md`.
Superproject telemetry: `fusion/docs/telemetry-and-planning/README.md`.
Contributing discipline: `fusion/docs/contributing/README.md`.
Troubleshooting: `../troubleshooting/README.md`.

## Detailed annex 2: log-entry quality bar

| Entry element | Required |
|---|---|
| Date | Present on every entry |
| Task identity | Named item from grind tree or issue |
| Commands run | Exact commands, not paraphrases |
| Observed output | Verbatim results or exact excerpts |
| File locations | Paths for every changed file |
| Left undone | Explicit list, even when empty |
| Next step | Named, or explicit stop with blocker evidence |

## Presence-check log format

1. Name the checkout tree inspected.
2. State whether the plan-record folder exists there.
3. If absent, name the snapshot mirror used as provenance.
4. Never mix numbers produced by different trees in one claim.
5. Record the check date beside any presence statement quoted
   later.

## Cross-reference closure (annex 2)

Progress log: `../PROGRESS.md`. Workspace map: `../README.md`.
Telemetry rules: `fusion/docs/telemetry-and-planning/README.md`.
Contributing: `fusion/docs/contributing/README.md`.
Troubleshooting: `../troubleshooting/README.md`.
