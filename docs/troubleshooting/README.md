# Troubleshooting (Launcher)

Launcher-specific failure modes, final form. Each entry gives the
symptom, the verified cause class, and the fix.

## Gate red: first diagnostic

```powershell
node scripts/rebrand/check-consistency.mjs
```

Run from the `code/` directory. Causes in frequency order:

1. Seat folder renamed without a registry update.
2. Alias added without a ladder check, or resolving to zero/two parts.
3. Hand-edited derived `window.json`.
4. Launcher cards edited independently of `arch/windows.json`.
5. Folder-fact drift in checks 8–13 (contents, status, executables).

Fix the wrong side — the registry is truth — regenerate derived
files, rerun until every check passes. Never edit the gate.

## Derived file disagrees with the registry

Symptom: `window.json` (launcher-level or per-seat, for example
`windows/ingot/window.json` and `windows/onyx/window.json`, both live)
does not match `arch/windows.json`.

Cause: a hand-edit to a generated file.

Fix: regenerate with `scripts/rebrand/sync-window-json.mjs`. A hand
patch is erased by the next regeneration and flagged by the gate
until the authored source is fixed instead.

## Alias opens the wrong seat, or nothing

Cause: the alias resolves to zero or two parts in the registry —
exactly what gate checks 3 and 4 exist to catch.

Fix: inspect the registry entry, assign exactly one on-ladder
target or retire the alias explicitly (the retired `#` alias is the
precedent), then rerun the gate.

## Seat surprises verified live

| Symptom | Live truth | Action |
|---|---|---|
| Sonar described as empty | `windows/sonar/` contains `merger/` and `window.json` | Describe from the listing; see `fix-sonar-dsh.mjs` |
| Codeix described with top-level MSIX trees | Top level is `layout/` plus `window.json` only | Open `layout/` before describing contents |
| Onyx described as source-only | Built app (`Onyx.exe`, Chromium packs) and `SOURCE/` coexist | Run `check-onyx.mjs` when touching the seat |
| Vs-ext described as a tree | Single file: `Anthropic.claude-code-2.1.322@win32-x64.vsix` | Filename is the version truth |
| Merger seat confused with merger utility | Seat: `windows.lnk` only. Utility: root `code/merger/` tree | Always path-qualify the name |
| Ingot rules contradict workspace rules | Ingot is a full monorepo with its own `AGENTS.md` governance | Internal rules bind inside ingot; workspace gate binds at the seam |

## Payload count disagreements

Expect them. The `skills/` listing exceeds 120 entries (read was
truncated), so every fixed total in older prose is stale. Recount
with a full untruncated listing in the same change that publishes a
number, or publish no number. Merge conflicts are governed by
`payloads/CONFLICT.md`; helpers are `scripts/check-mods.mjs` and
`scripts/merge_cct_skills.sh`.

## Slider status confusion

The effort slider exists at `slider/effort/` (15 entries). Its Sonar
integration and Zenix port are parked by recorded decision. If
documentation somewhere describes either as in progress, the
documentation is wrong: parked means parked until an explicit
operator order starts it.

## Escalation shape

Record the failing gate output verbatim, the registry entry involved,
and the seat listing, in the issue or pull request. A troubleshooting
claim without those three artifacts is a guess, and guesses are how
the stale sentences corrected above were born.

## Detailed annex: symptom index

| Symptom | Likely section | First command |
|---|---|---|
| Gate red, registry-related | Gate failures | `node scripts/rebrand/check-consistency.mjs` |
| Window file disagrees | Derived-file drift | Regenerate, then gate |
| Alias opens wrong seat | Alias resolution | Read the `arch/windows.json` entry |
| Seat described wrongly in docs | Seat-surprises table above | List the seat top level live |
| Payload total disputed | Counting protocol | Full untruncated listing in-change |
| Slider status disputed | Parked-status rules | Read `slider/effort/` listing plus decision digest |
| Ingot rules conflict | Seat-internal governance | `windows/ingot/AGENTS.md` inside the seat |

## Gate triage, check by check

| Check family | Failure means | Repair owner |
|---|---|---|
| Parse | Registry JSON malformed | Registry editor |
| Existence | Seat folder missing or renamed | Registry plus filesystem, deliberately |
| Resolution | Alias has zero or two targets | Registry assignment |
| Ladder | Alias retired or misspelled | Registry alias spelling |
| Layouts | Layout mapping drifted | `arch/layouts.json` |
| Cards | Presentation drifted from registry | Launcher cards via regeneration path |
| Derived freshness | Hand-edited generated file | Sync script |
| Folder facts 8–13 | Seat truth drifted from claims | Seat tree or registry claim, whichever is wrong |

## Evidence bundle for escalations

1. Verbatim gate output, not a paraphrase.
2. The registry entry involved, quoted exactly.
3. A live top-level listing of the seat involved.
4. The point in history when the registry entry last changed.
5. The specific documentation sentence that misled, quoted, so it
   can be repaired in the same change.

## Documentation-repair rule

When live truth contradicts prose, repair the prose in the same
change that acts on the truth, flag the correction on the affected
page, and search the documentation set for other copies of the
stale sentence. Stale sentences travel in packs; fixing one
instance and leaving its siblings is how they survive.

## Cross-reference closure

Gate: `../scripts-and-rebrand/README.md`. Registry:
`../registry-and-seats/README.md`. Seat pages:
`../registry-and-seats/seats/`. Superproject troubleshooting:
`fusion/docs/troubleshooting/README.md`.

## Detailed annex 2: escalation packet contents

| Artifact | Why it is required |
|---|---|
| Verbatim gate output | Paraphrase hides the failing check |
| Registry entry quoted | Prevents fixing the wrong layer |
| Live seat listing | Prose shapes drift; listings do not |
| Sibling stale sentences searched | Corrections must be set-wide |
| Tree and date of observation | Stale evidence repeats old dead ends |

## Repair verification sequence

1. Apply the repair at the owning source.
2. Regenerate derived files if the registry changed.
3. Run the full gate; record all-pass output.
4. Run the seat check if the seat has one.
5. Search touched documentation for the stale sentence.
6. Update every page that carried the stale sentence.

## Cross-reference closure (annex 2)

Gate: `../scripts-and-rebrand/README.md`. Registry:
`../registry-and-seats/README.md`. Seat pages:
`../registry-and-seats/seats/`. Superproject troubleshooting:
`fusion/docs/troubleshooting/README.md`.
