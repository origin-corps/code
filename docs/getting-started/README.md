# Getting Started (Launcher)

First-run orientation for the CodeFusion workspace. The workspace is
file-based: a registry, seat folders, payload libraries, one launcher
window, and rebrand tooling. There is no compile step for exploring it;
the correct first moves are reading the registry and running the gate.

## Step 1: Read the registry folder

The `arch/` directory contains exactly four entries:

| Entry | Role |
|---|---|
| `windows.json` | The registry: seats, aliases, layout assignments |
| `layouts.json` | Launcher layout mapping |
| `brand.ts` | Brand tokens consumed by the launcher |
| `README.md` | Architecture notes for the folder |

Read `windows.json` before opening any seat folder. It assigns every
alias to exactly one seat under `windows/`, so no guesswork about which
folder serves which name is ever necessary.

## Step 2: Open the launcher window folder

The `launcher/` directory contains exactly four entries:

| Entry | Role |
|---|---|
| `index.html` | Launcher window interface |
| `launch.ps1` | Launch entry point |
| `window.json` | Derived configuration, generated from the registry |
| `README.md` | Launcher-local notes |

The derived nature of `window.json` is the single most important fact
for a new reader: it is produced by
`scripts/rebrand/sync-window-json.mjs` from `arch/windows.json`.
Hand-edits are drift and are detected by the consistency gate.

## Step 3: Prove workspace health

Run the consistency gate from the `code/` directory:

```powershell
node scripts/rebrand/check-consistency.mjs
```

The gate verifies, in one run:

1. `arch/windows.json` parses.
2. Every registered seat folder exists.
3. Every alias resolves to exactly one part.
4. Every assigned alias is on the ladder.
5. Layout mapping agrees with the registry.
6. Launcher cards and registry entries correspond one-to-one.
7. Derived `window.json` files are generated, not hand-edited.
8. Per-seat folder contents match registry claims.
9. Per-seat status matches registry claims.
10. Per-seat executables match registry claims.
11. No alias resolves to zero parts.
12. No alias resolves to two parts.
13. Folder-level facts hold for every seat.

All checks passing is the healthy state. A red check names the exact
mismatch; repair the registry, the seat, or the derived files through
their generators, then rerun.

## Step 4: Tour in dependency order

| Order | Folder | Why now |
|---|---|---|
| 1 | `arch/` | Registry truth before any seat |
| 2 | `launcher/` | How the registry is presented |
| 3 | `registry-and-seats/` | Nine seats with live listings |
| 4 | `payloads-and-skills/` | Ten payload categories |
| 5 | `slider/` | Effort-slider plugin and parked status |
| 6 | `scripts-and-rebrand/` | Gate and rename tooling |
| 7 | `brand/`, `planning/` | Pointer records |

## Step 5: Rules before the first change

- Work on a branch; never commit directly to the default branch.
- One task per pull request, with Conventional Commits.
- No commit, push, pull request, label, or remote change without
  explicit operator order in the working thread.
- Seat trees are vendor-shaped: summarize and link from this
  documentation set; never copy vendor documentation into it.
- Counts are listed live in the same change that publishes them.
- Derived files are regenerated, never hand-edited.

## Common first-run mistakes

| Mistake | Correction |
|---|---|
| Reading seats before the registry | Registry first; it assigns every alias |
| Hand-editing `window.json` | Regenerate via `sync-window-json.mjs` |
| Treating seat presence as health | Run the gate; only its output is health |
| Quoting payload totals from prose | List the directory in the same change |
| Editing vendor trees to fix docs | Document at the seam; vendor tree stays canonical inside |

## Detailed annex: first-hour checklist in order

| Minute | Action | Done when |
|---|---|---|
| 0–5 | List the Fusion root and confirm `code/` is present and populated | `code/arch/` and `code/windows/` list entries |
| 5–10 | Read `arch/windows.json` end to end | You can name every alias and its single target seat |
| 10–15 | Read `arch/layouts.json` and `arch/brand.ts` | You can say which file owns layout and which owns tokens |
| 15–20 | Open `launcher/` and identify the derived file | You can explain why `window.json` is never hand-edited |
| 20–25 | Run the consistency gate | Output recorded; all-pass or exact failures named |
| 25–35 | Read the registry-and-seats index page | You know the live shape of all nine seats |
| 35–45 | Open the one seat relevant to your task | Its page's verification route is understood |
| 45–50 | List `payloads/` top level | Ten categories plus two files can be named |
| 50–55 | Read `slider/` status (present, integrations parked) | Parked items are not mistaken for in-progress work |
| 55–60 | Read workspace `CONTRIBUTING.md` and the root rules | Branch, pull-request, and authority rules are clear |

## Gate output reading guide

| Output element | Meaning | Action |
|---|---|---|
| Check name passes | That contract clause holds today | No action; cite as health evidence |
| Check name fails with a path | The named file or folder drifted | Repair that path's owning source |
| Derived-file failure | A generated file was hand-edited or is stale | Run the sync script, then the gate |
| Alias failure | Zero or two targets, or off-ladder spelling | Fix the registry entry deliberately |
| Folder-fact failure (8–13) | Seat contents/status/executable disagree with registry | Repair whichever side is wrong; registry wins ties |

## Environment notes

- The gate runs under Node from the `code/` directory; script
  paths in this set are written relative to that directory.
- Seat-internal toolchains (for example the ingot monorepo's own
  package manager setup) belong to work inside those seats and
  are documented in the seats, not here.
- No step in this tour modifies the workspace. The only commands
  run are reads and the gate.

## Cross-reference closure

Registry: `../registry-and-seats/README.md`. Launcher:
`../launcher/README.md`. Gate detail:
`../scripts-and-rebrand/README.md`. Failures:
`../troubleshooting/README.md`. Superproject start:
`fusion/docs/getting-started/README.md`.

## Detailed annex 2: hour-one failure answers

| Failure seen in hour one | Answer |
|---|---|
| Gate red on first run | Read the named check; repair its owning source |
| `window.json` looks editable | It is generated; edit registry/layouts instead |
| Seat folder looks foreign | Read its seat page before touching it |
| Payload total needed for a report | Full listing in-change, or publish no total |
| Plan-record path dead | Presence-check per checkout; snapshot provenance |
| Slider described as active work | Parked by decision; repair the sentence |

## Cross-reference closure (annex 2)

Registry: `../registry-and-seats/README.md`. Launcher:
`../launcher/README.md`. Gate detail:
`../scripts-and-rebrand/README.md`. Failures:
`../troubleshooting/README.md`. Superproject start:
`fusion/docs/getting-started/README.md`.
