# Seat: sonar

| Fact | Value |
|---|---|
| Folder | `windows/sonar/` (from the `code/` root) |
| Parent index | `../README.md` |
| Registry | `arch/windows.json` |
| Kind | Reserved seat for the DeepSeek Harness lineage |
| Live top-level entries | 2 (read during the final documentation pass) |
| Seat-specific tooling | `scripts/rebrand/fix-sonar-dsh.mjs` |

## Live correction (read this first)

Older workspace prose describes sonar as an empty seat. That is
false for the live tree. The verified top level is:

| Entry | Kind |
|---|---|
| `merger/` | Directory (present, contents not enumerated in this pass) |
| `window.json` | Derived window configuration |

Any sentence elsewhere claiming this seat is empty is stale until
repaired. The correction is recorded on this page so that future
writers start from the listing, not from the older sentence.

## Identity

Sonar is the reserved seat for the reverse-engineered DeepSeek
Harness (DSH), which is native to this seat in the recorded product
lineage. A reserved seat is a deliberate holding status: the folder,
the registry assignment, and the derived window file exist so the
seat has a stable home before its contents are final.

## Related parked work

The effort-slider plugin at `slider/effort/` (documented in
`../../slider/README.md`) is a DSH plugin. Its integration into
Sonar is parked by recorded decision, as is its port to the Zenix
seat. These are the same posture stated from two sides, and neither
side is quietly in progress:

| Item | Status |
|---|---|
| Effort slider in workspace | Present at `slider/effort/` |
| Sonar integration of the slider | Parked by decision |
| Zenix port of the slider | Parked by decision |
| Sonar seat contents | `merger/` + `window.json` live |

Both parked items start only on explicit operator order.

## Live tooling touching this seat

`scripts/rebrand/fix-sonar-dsh.mjs` exists in the rebrand tooling
set. Its presence is itself evidence that sonar/DSH state is
actively maintained at the registry seam, whatever the integration
status of the slider work.

## Documentation stance

- Describe the seat from its live listing: `merger/`, `window.json`.
- Do not enumerate inside `merger/` from this page; a change that
  opens it should extend this page with the observed listing and
  date the observation.
- Registry assignment remains the truth for aliasing; this page is
  the status record that must change in the same pull request as
  any registry change for this seat.

## Verification

1. Registry assignment: `arch/windows.json`.
2. Seat tooling: `scripts/rebrand/fix-sonar-dsh.mjs` (read before
   running; it is a fix-up script, not a check).
3. Workspace health: `node scripts/rebrand/check-consistency.mjs`.
4. Empty-seat claims: permitted only with a same-change live
   listing proving emptiness.

## Cross-references

Parent index: `../README.md`. Slider: `../../slider/README.md`.
Scripts: `../../scripts-and-rebrand/README.md`.
Troubleshooting: `../../troubleshooting/README.md`.

## Detailed annex: sonar status, stated three ways

| Source | Statement | Standing |
|---|---|---|
| Older workspace prose | Seat described as empty | Superseded by live listing |
| Live top level (read) | `merger/` plus `window.json` | Current shape fact |
| Decision record (D-25 era) | DSH plugin belongs to Sonar; Zenix port parked | Status ruling for slider work |

## What a future opening of `merger/` must record

1. The live listing of `windows/sonar/merger/` in the change.
2. Whether contents are source, build output, or configuration.
3. Whether the registry entry changes as a result.
4. Gate output after any change.
5. An updated identity paragraph on this page, dated by the
   change that observed it.
6. Removal or correction of any remaining empty-seat sentence
   anywhere in the documentation sets.

## Parked-work checklist (applies until an explicit order lands)

- [ ] No Sonar slider-integration branch is described as active.
- [ ] No Zenix port branch is described as active.
- [ ] `slider/effort/` presence is never cited as integration.
- [ ] `fix-sonar-dsh.mjs` presence is cited as tooling, not as
  integration progress.
- [ ] Registry state is quoted from `arch/windows.json`, dated.

## Cross-reference closure (expanded)

Parent index: `../README.md`. Slider:
`../../slider/README.md`. Scripts:
`../../scripts-and-rebrand/README.md`. Troubleshooting:
`../../troubleshooting/README.md`. Decision digest:
`fusion/docs/decisions-and-rules/README.md`. Research digest
(slider items R-07/R-08): `fusion/docs/research-and-theorems/README.md`.

## Detailed annex 2: merger-folder opening protocol

1. List `windows/sonar/merger/` live in the quoting change.
2. Classify contents from observation (source, build, config).
3. State registry impact or explicit no-change.
4. Run the gate and record all-pass output.
5. Repair any remaining empty-seat sentence set-wide.
6. Date every observation added to this page.

## Cross-reference closure (annex 2)

Parent index: `../README.md`. Slider:
`../../slider/README.md`. Scripts:
`../../scripts-and-rebrand/README.md`. Troubleshooting:
`../../troubleshooting/README.md`.
