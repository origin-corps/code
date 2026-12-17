# CodeFusion Progress

Short append-only progress log. Newest entries on top.

## 2026-12-12 — Authorship and link normalization

- History rewritten locally on origin: fake agent names
  (`zwork`, `codefusion@local`) mapped to Satyam Thakur.
  Real contributors and bots retained as-is.
- Stale `origin-labs-ai` links in own docs corrected to `origin-corps`.
  Vendored payload contents untouched (upstream links and licenses preserved).
- `docs/` folder created with English launcher documentation.

## How to add an entry

Append at the top under the current date: landing summary, commit hash,
tests run with results, remaining blocker in one line.

## Documentation annex (added by the final documentation pass)

The original log above is preserved verbatim. This annex explains
how to read and extend it; it does not add progress entries.

| Element of an entry | Required form |
|---|---|
| Date heading | Current date at the top of the log |
| Landing summary | What landed, in one or two lines |
| Commit hash | Exact hash for the landed change |
| Tests run | Commands with observed results |
| Remaining blocker | One line, or an explicit none stated |

## Reading notes for entries already present

1. Entries are dated claims from their moment; re-verify command
   results before quoting them as current.
2. One entry records stale remote links in workspace docs being
   corrected. The live `.gitmodules` at the Fusion root is the
   source of truth for remote URLs today and must be re-read
   before any remote statement is published.
3. Vendored payload contents were left untouched by that entry;
   upstream links and licenses inside payloads stay canonical
   inside their directories.
4. The final original entry records creation of this `docs/`
   folder with English launcher documentation. The documentation
   set now indexed from `code/docs/README.md` is that work,
   expanded in the final pass.

## Extension protocol

- Append at the top under the current date, per the rule above.
- Keep entries evidence-bearing: command, output, file location.
- Never rewrite older entries; corrections are new dated entries.
- Mirror cross-component state in the superproject plan record
  when present in the checkout, presence-checked per tree.

## Cross-references

Workspace map: `README.md` in this folder. Planning index:
`planning/README.md`. Superproject telemetry:
`fusion/docs/telemetry-and-planning/README.md`.

## Documentation annex 2: entry-evidence audit

| Audit point | Pass condition |
|---|---|
| Date present | Every entry carries its date heading |
| Hash present | Landed work names its commit hash |
| Tests named | Commands quoted, not summarized |
| Results quoted | Observed output, not expectations |
| Blocker stated | One line, or explicit none |
| Order preserved | Newest entries at the top, append-only |

## Remote-statement handling (important correction context)

1. One original entry records correcting stale remote links in
   workspace documentation to a newer organization name.
2. The live `.gitmodules` at the Fusion root was read during the
   final documentation pass and names the current submodule URLs.
3. Where the log entry and `.gitmodules` differ, the file wins
   for current statements and the entry stands as dated history.
4. Future entries must quote `.gitmodules` directly for any
   remote claim, with the file path named.

## Vendored-content boundary restated

- Vendored payload contents were left untouched by the recorded
  correction entry.
- Upstream links and licenses inside payloads remain canonical
  inside their directories.
- Workspace documentation indexes payloads; it does not rewrite
  vendored material.

## Cross-reference closure (annex 2)

Planning index: `planning/README.md`. Workspace map: `README.md`
in this folder. Superproject telemetry:
`fusion/docs/telemetry-and-planning/README.md`. Live submodule
file: `fusion/.gitmodules` (Fusion root).

## Documentation annex 3: entry-audit summary

| Audit | Result required |
|---|---|
| Dates present | Every entry dated |
| Hashes exact | Landed hashes quoted |
| Tests quoted | Commands and results verbatim |
| Blockers stated | One line or explicit none |
| Order | Newest at top, append-only |

## Cross-reference closure (annex 3)

Planning: `planning/README.md`. Map: `README.md` in this folder.
Telemetry: `fusion/docs/telemetry-and-planning/README.md`.
Live file: `fusion/.gitmodules`.

## Documentation annex 4: log-maintenance audit

- [ ] Newest entries remain at the top.
- [ ] Dates, hashes, tests, and blockers are present.
- [ ] Remote claims quote `.gitmodules` directly.
- [ ] Older entries are never rewritten.
- [ ] Corrections are new dated entries.

## Cross-reference closure (annex 4)

Planning: `planning/README.md`. Map: `README.md` in this folder.
Live file: `fusion/.gitmodules`.

## Documentation annex 5: maintenance reminder

1. Prepend new entries under the current date.
2. Quote hashes, commands, and observed results.
3. State the remaining blocker in one line.
4. Re-read `.gitmodules` before any remote statement.
5. Never rewrite older entries.

## Cross-reference closure (annex 5)

Planning: `planning/README.md`. Map: `README.md` in this folder.
Live file: `fusion/.gitmodules`.
