# Effort Slider

`slider/` contains exactly one entry: the `effort/` directory. This
page documents the effort-slider plugin from its live contents and
its recorded decision status.

## Live contents of `slider/effort/` (15 entries, read)

| Entry | Role |
|---|---|
| `docs/` | Plugin documentation directory |
| `lib/` | Plugin library code |
| `preview/` | Preview assets |
| `test/` | Plugin test suite |
| `package.json` | Plugin package manifest |
| `README.md` | Canonical plugin documentation |
| `LICENSE` | Plugin license file |
| `ANIMATION.md` | Animation notes |
| `PUBLISHING.md` | Publishing notes |
| `install-profile.ps1` | PowerShell install profile |
| `install.cmd` | Command install entry |
| `cordis.patch.yml` | Cordis patch configuration |
| `screenshots.json` | Screenshot manifest |
| `.gitattributes` | Git attributes |
| `.gitignore` | Ignore rules |

## Recorded identity

The plugin was adopted as `dsh-claude-effort-slider` version 0.9.4
under the MIT license: a DeepSeek Harness plugin with a six-stop
effort scale. The decision record heading (snapshot decision log,
D-25) states the placement directly: the DSH plugin belongs to
Sonar, and the Zenix port is parked.

## Status discipline

| Item | Status |
|---|---|
| Sonar (DSH) integration | Parked by decision |
| Zenix port | Parked by decision |
| Plugin presence in workspace | Present at `slider/effort/` |
| Test state | Re-run fact only; see below |

Parked means parked. Neither integration is in progress, neither is
secretly half-landed, and both start only on explicit operator
order. Older prose describing 38 of 38 tests passing is adoption-era
evidence: it may be cited as history, never as current test state.
Current test state requires running the suite under `test/` in the
same change that quotes it, with output recorded.

## Research trail

The snapshot research index carries two relevant items:

- R-07: effort-slider reverse-engineering (DSH plugin).
- R-08: Claude Code effort-slider archaeology.

These items explain how the plugin was understood before adoption.
They are research records, cited here for provenance; the plugin's
own `README.md` and `docs/` remain canonical for usage.

## Live correction carried by this page

The sonar seat is sometimes described in older prose as empty. The
live top level of `windows/sonar/` contains a `merger/` folder and
`window.json`. Slider and sonar status must therefore be read from
live artifacts — the registry, this folder, and
`scripts/rebrand/fix-sonar-dsh.mjs` — not from the older empty-seat
sentence.

## Boundaries

- Plugin usage: `slider/effort/README.md` and `slider/effort/docs/`.
- Workspace indexing: this page.
- Decision record: superproject decision log, D-25 entry.
- Seat facts: `../registry-and-seats/seats/sonar.md`.

## Detailed annex: entry-by-entry reading guide

| Entry | Read it for |
|---|---|
| `README.md` | Canonical plugin usage and install story |
| `docs/` | Plugin documentation directory, read at its own level |
| `lib/` | Implementation entry points (read before modifying) |
| `preview/` | Preview assets used by documentation and demos |
| `test/` | The test suite; run it before quoting any test state |
| `package.json` | Package identity, scripts, dependencies |
| `LICENSE` | License terms (MIT, per adoption record) |
| `ANIMATION.md` | Animation behavior notes |
| `PUBLISHING.md` | Publishing procedure notes |
| `install-profile.ps1` | PowerShell install profile |
| `install.cmd` | Command-file install entry |
| `cordis.patch.yml` | Cordis patch configuration |
| `screenshots.json` | Screenshot manifest for previews |
| `.gitattributes` | Line-ending and attribute rules |
| `.gitignore` | Ignore rules for generated material |

## Status table restated with evidence homes

| Claim | Evidence home |
|---|---|
| Plugin present in workspace | Live listing of `slider/effort/` (15 entries) |
| Version 0.9.4 lineage | Adoption decision record (D-25 era) |
| Sonar integration parked | Same decision record, heading-level |
| Zenix port parked | Same decision record, heading-level |
| Test state today | A fresh run of `test/`, recorded in the quoting change |

## What parked means operationally

1. No integration branch is in flight for Sonar.
2. No port branch is in flight for Zenix.
3. Documentation must not describe either as pending-imminent.
4. Work resumes only on an explicit operator order recorded in
   the working thread, after which this page's status table is
   updated in the same change that starts the work.
5. The plugin itself remains present and readable in the
   workspace regardless of integration status.

## Research provenance (snapshot headings)

| Item | Title gist |
|---|---|
| R-07 | Effort slider reverse-engineering (DSH plugin) |
| R-08 | Claude Code effort-slider archaeology |

These records explain how the plugin was understood. They do not
substitute for reading `slider/effort/README.md` before any
modification.

## Cross-reference closure

Plugin canonical docs: `slider/effort/README.md`.
Seat status: `../registry-and-seats/seats/sonar.md`.
Decision digest: `fusion/docs/decisions-and-rules/README.md`.
Research digest: `fusion/docs/research-and-theorems/README.md`.

## Detailed annex 2: parked-work guardrails

| Statement found in prose | Verdict |
|---|---|
| "Slider integration is in progress" | Wrong while parked; repair to parked |
| "Slider is present in the workspace" | Correct; cite `slider/effort/` listing |
| "Tests pass 38/38" without a fresh run | Stale adoption evidence; re-run or date it |
| "Port to Zenix is pending" | Misleading; parked by decision is the status |
| "Plugin docs are canonical here" | Wrong home; `slider/effort/README.md` is canonical |

## Fresh-test protocol for any quoting change

1. Run the suite under `slider/effort/test/` as its local
   documentation directs.
2. Record command, date, and observed counts.
3. Quote counts only with that provenance attached.
4. If the suite cannot run in the environment, state that
   plainly instead of repeating adoption-era numbers.

## Cross-reference closure (annex 2)

Plugin docs: `slider/effort/README.md`. Seat status:
`../registry-and-seats/seats/sonar.md`. Decisions:
`fusion/docs/decisions-and-rules/README.md`. Research:
`fusion/docs/research-and-theorems/README.md`.
