# Scripts and Rebrand Tooling

Live `code/scripts/` contains the `rebrand/` directory plus two root
scripts. This page is the file-by-file index, read during the final
documentation pass.

## `scripts/rebrand/` — 12 files

| File | Role |
|---|---|
| `check-consistency.mjs` | The consistency gate (primary verification) |
| `sync-window-json.mjs` | Regenerates derived `window.json` files |
| `migrate-arch.mjs` | Architecture/registry migration helper |
| `rename-parts.mjs` | Staged rename tooling, stage one |
| `rename-parts-2.mjs` | Staged rename tooling, stage two |
| `rename-parts-3.mjs` | Staged rename tooling, stage three |
| `check-ingot-contract.mjs` | Ingot seat contract check |
| `check-ingot-contract.test.mjs` | Test for the ingot contract check |
| `check-onyx.mjs` | Onyx seat check |
| `check-onyx.test.mjs` | Test for the onyx check |
| `fix-sonar-dsh.mjs` | Sonar/DSH fix-up script |
| `fix-zenix.mjs` | Zenix fix-up script |

## Root scripts

| File | Role |
|---|---|
| `check-mods.mjs` | Mods check, counterpart to `payloads/mods/` |
| `merge_cct_skills.sh` | Skill merge helper for the payload library |

## The consistency gate in detail

Run from the `code/` directory:

```powershell
node scripts/rebrand/check-consistency.mjs
```

It proves, in a single run:

1. `arch/windows.json` parses.
2. Every registered seat folder exists.
3. Every alias resolves to exactly one part.
4. Every assigned alias is on the ladder.
5. Layout mapping agrees with the registry.
6. Launcher cards and registry entries match one-to-one.
7. Derived `window.json` files are generated, not hand-edited.
8. Seat contents match registry claims.
9. Seat status matches registry claims.
10. Seat executables match registry claims.
11. No alias resolves to zero parts.
12. No alias resolves to two parts.
13. Folder-level facts hold for every seat.

Healthy state: every check passes. A red gate stops the step. The
output names the exact mismatch; the fix lands in the registry, the
seat, or the derived files through their generator — never by
editing the gate to pass.

## Rename and migration flow

The staged rename scripts exist because workspace renames touch the
registry, folder names, derived files, and documentation together.
The recorded `code-fusion/` to `code/` rename is the worked example.
Safe sequence for any future rename:

1. Run the gate; record the all-pass output.
2. Apply the staged rename scripts in order.
3. Regenerate derived files with `sync-window-json.mjs`.
4. Run the gate again; record the output.
5. Update documentation references in the same change.

## Seat-specific checks

`check-ingot-contract.mjs` and `check-onyx.mjs` guard the two seats
whose folder facts are most complex (the ingot monorepo and the
onyx built-application-plus-source coexistence). Each ships with a
test file. Run them alongside the main gate whenever their seats
change, and record their outputs in the pull request.

## Detailed annex: rename/migration runbook

| Step | Action | Evidence to record |
|---|---|---|
| 0 | Baseline gate run | All-pass output before any move |
| 1 | Apply staged rename scripts in order | Script names and exit results |
| 2 | Regenerate derived files | `sync-window-json.mjs` output |
| 3 | Gate run | All-pass output after the rename |
| 4 | Seat checks for touched seats | Ingot/onyx check outputs where relevant |
| 5 | Documentation sweep | Pages updated in the same pull request |
| 6 | Review comments addressed | Each comment answered or deferred with link |

## Gate failure triage table

| Failing check family | Usual cause | First repair |
|---|---|---|
| Registry parse | Malformed `windows.json` | Fix JSON syntax at the named location |
| Folder existence | Seat renamed or deleted | Restore path or update registry deliberately |
| Alias resolution | Zero or two targets | Assign exactly one on-ladder target |
| Ladder membership | Retired or unknown alias | Retire the alias or correct its spelling |
| Layout agreement | Layouts edited independently | Reconcile `layouts.json` with registry |
| Card correspondence | Cards edited independently | Regenerate or repair cards from registry |
| Derived freshness | Hand-edited `window.json` | Run the sync script |
| Folder facts (8–13) | Seat contents/status/executable drift | Repair seat or registry claim, whichever is wrong |

## Seat-check ownership

| Check | Seat | Guard for the check itself |
|---|---|---|
| `check-ingot-contract.mjs` | ingot | `check-ingot-contract.test.mjs` |
| `check-onyx.mjs` | onyx | `check-onyx.test.mjs` |
| `fix-sonar-dsh.mjs` | sonar | Read before running; fix-up, not a check |
| `fix-zenix.mjs` | zenix | Read before running; fix-up, not a check |

## Root script ownership

| Script | Surface |
|---|---|
| `check-mods.mjs` | Payload `mods/` category health |
| `merge_cct_skills.sh` | Skill merges under `payloads/CONFLICT.md` policy |

## Cross-reference closure

Registry contract: `../registry-and-seats/README.md`.
Launcher derived files: `../launcher/README.md`.
Failures: `../troubleshooting/README.md`.
Payload policy: `../payloads-and-skills/README.md`.

## Detailed annex 2: script selection guide

| Task | Script to use | Script to avoid |
|---|---|---|
| Prove workspace health | `check-consistency.mjs` | Ad-hoc folder eyeballing |
| Refresh derived windows | `sync-window-json.mjs` | Hand-editing `window.json` |
| Registry migration | `migrate-arch.mjs` plus gate | Direct multi-file edits without gate |
| Workspace rename | Staged `rename-parts*.mjs` in order | One-shot manual renames |
| Ingot seam check | `check-ingot-contract.mjs` | Copying monorepo rules into workspace docs |
| Onyx seam check | `check-onyx.mjs` | Source-only prose |
| Sonar/Zenix fix-ups | Respective `fix-*.mjs`, read first | Blind execution of fix-ups |

## Pre-flight checklist for any script run

- [ ] Script purpose understood from this index or its header.
- [ ] Working directory is `code/` for gate-family scripts.
- [ ] Expected outputs known before execution.
- [ ] Fix-up scripts read fully before running.
- [ ] Output recorded verbatim for the pull request.

## Cross-reference closure (annex 2)

Registry: `../registry-and-seats/README.md`. Launcher:
`../launcher/README.md`. Failures: `../troubleshooting/README.md`.
Payload policy: `../payloads-and-skills/README.md`.
