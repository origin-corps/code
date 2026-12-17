# Launcher Window

The launcher is the desktop shell that presents the nine registered
seats. Its entire live surface is one folder with four entries.

## Live contents of `launcher/`

| Entry | Role |
|---|---|
| `index.html` | The launcher window interface |
| `launch.ps1` | The launch entry point script |
| `window.json` | Derived window/seat configuration |
| `README.md` | Launcher-local notes, canonical for local detail |

## The derived-file rule

`window.json` is generated from `arch/windows.json` by
`scripts/rebrand/sync-window-json.mjs`. It is not an authored file.
The consistency gate checks freshness of derived files explicitly,
because a hand-edited derived file is the most common launcher drift:
the edit looks correct locally, then the next regeneration silently
erases it, or the gate fails until the source is fixed properly.

Correct change flow, step by step:

1. Edit `arch/windows.json` (seats, aliases) or
   `arch/layouts.json` (layout mapping) — the authored sources.
2. Run `node scripts/rebrand/sync-window-json.mjs` from `code/`
   to regenerate every derived `window.json`.
3. Run `node scripts/rebrand/check-consistency.mjs` and confirm
   every check passes.
4. Record both command outputs in the pull request description.

## Layout mapping

`arch/layouts.json` maps launcher layout choices onto registry
entries. Three artifacts must agree one-to-one at all times:

| Artifact | Authored or derived |
|---|---|
| `arch/windows.json` | Authored (registry truth) |
| `arch/layouts.json` | Authored (layout mapping) |
| Launcher cards in the window | Presented from the above |

The gate proves the agreement mechanically: no card without a
registry entry, no registry entry without its card, no alias
resolving to zero parts, no alias resolving to two parts.

## What the launcher does not do

- It does not define seats or aliases; the registry does.
- It does not store editable configuration in `window.json`;
  regeneration owns that file.
- It does not document seats; seat pages under
  `registry-and-seats/seats/` own seat facts.

## Verification checklist

| Step | Command or check | Expected result |
|---|---|---|
| Registry parses | Gate check 1 | Pass |
| Derived files fresh | Gate check 7 | Pass after sync |
| Cards match registry | Gate check 6 | Pass |
| Layouts agree | Gate check 5 | Pass |
| Full health | Whole gate run | Every check passes |

## Cross-references

Registry contract: `../registry-and-seats/README.md`.
Generator and gate: `../scripts-and-rebrand/README.md`.
First-run tour: `../getting-started/README.md`.
Failure handling: `../troubleshooting/README.md`.
Superproject launcher map: `fusion/docs/code-launcher/README.md`.

## Detailed annex: file-by-file reading guide

| File | Read when | Never do |
|---|---|---|
| `index.html` | Studying window presentation | Treat presentation as registry truth |
| `launch.ps1` | Tracing how the window starts | Duplicate launch logic elsewhere |
| `window.json` | Verifying generated output | Hand-edit; regenerate instead |
| `README.md` | Launcher-local detail questions | Expect it to restate registry clauses |

## Change-flow worked sequence

1. State the intended presentation or assignment change in the
   pull request description.
2. Edit only authored sources: `arch/windows.json` for seats and
   aliases, `arch/layouts.json` for layout mapping.
3. Run the derived-file generator:
   `node scripts/rebrand/sync-window-json.mjs` from `code/`.
4. Inspect the regenerated `window.json` diff; it must contain
   only generator output.
5. Run the gate:
   `node scripts/rebrand/check-consistency.mjs`.
6. Confirm every check passes, including derived freshness.
7. Record both command outputs in the pull request.
8. Update `launcher/README.md` only if local detail changed.

## Failure signatures and their meanings

| Signature | Meaning | First action |
|---|---|---|
| Cards missing for a seat | Registry-to-card correspondence broken | Compare `windows.json` with registry entries |
| Seat present twice | Alias resolves to two parts | Fix the registry assignment |
| Window shows stale layout | Derived file not regenerated | Run the sync script, then the gate |
| Launch script cannot find a seat | Seat folder or registry entry missing | Gate checks 2 and 3 name the gap |
| Layout choice has no effect | Layouts file disagrees with registry | Gate check 5 names the disagreement |

## Verification checklist (run in order)

- [ ] Registry parses (gate check 1).
- [ ] Every seat folder exists (gate check 2).
- [ ] Every alias resolves to exactly one part (checks 3, 11, 12).
- [ ] Every alias is on the ladder (check 4).
- [ ] Layouts agree with the registry (check 5).
- [ ] Cards match registry entries one-to-one (check 6).
- [ ] Derived files are generator output (check 7).
- [ ] Per-seat folder facts hold (checks 8–13).

## Cross-reference closure

Registry: `../registry-and-seats/README.md`. Generator and gate:
`../scripts-and-rebrand/README.md`. Tour: `../getting-started/README.md`.
Failures: `../troubleshooting/README.md`. Superproject map:
`fusion/docs/code-launcher/README.md`.

## Detailed annex 2: presentation-versus-registry tests

| Test | Procedure | Pass condition |
|---|---|---|
| Card inventory | List launcher cards | One card per registry seat |
| Alias inventory | List aliases in registry | Every alias has exactly one target |
| Layout spot check | Compare one layout entry | Matches registry assignment |
| Derived freshness | Diff generated output | No hand-edit residue |
| Launch path | Trace one seat launch | Script reaches the registered folder |

## Common presentation bugs

1. Card present, registry entry removed: delete the card path by
   regenerating, never by editing generated output.
2. Registry entry present, card missing: regenerate and re-gate.
3. Layout opens the wrong seat: layouts file disagrees; repair
   the authored mapping.
4. Stale window after registry edit: sync script not run.

## Cross-reference closure (annex 2)

Registry: `../registry-and-seats/README.md`. Gate:
`../scripts-and-rebrand/README.md`. Tour:
`../getting-started/README.md`. Failures:
`../troubleshooting/README.md`.
