# Seat: codeix

| Fact | Value |
|---|---|
| Folder | `windows/codeix/` (from the `code/` root) |
| Parent index | `../README.md` |
| Registry | `arch/windows.json` |
| Kind | Extracted application lineage (Codex MSIX) |
| Live top-level entries | 2 (read during the final documentation pass) |
| Seat-specific guard | Consistency-gate folder checks |

## Live top level, entry by entry

| Entry | Kind |
|---|---|
| `layout/` | Directory (only top-level directory) |
| `window.json` | Derived window configuration |

## Correction to older prose

Older workspace prose describes codeix as holding OpenAI Codex MSIX
trees named `ui-old` and `ui-new`. Whatever material of that lineage
exists in the seat today sits under `layout/`; at the top level there
is only `layout/` plus `window.json`. Descriptions of contents must
therefore be written from inside `layout/`, in the change that opens
it — not from the older top-level sentence.

## Identity

Codeix is the Codex MSIX lineage seat. Its associated browser seat is
Chromix, per the superproject record. Extraction and
reverse-engineering evidence for the seat lives with the seat tree
and in the superproject research record (the seven-seats
reverse-engineering item), summarized here by reference only.

## Documentation stance

- Extracted material stays inside the seat, under `layout/`.
- This page asserts only the two-entry top level, the identity, and
  the correction.
- No deeper content claim is made in this pass, because `layout/`
  was not opened beyond its top-level presence. A future change that
  opens it should extend this page with the observed listing and
  date the observation.

## Verification

1. Registry assignment: `arch/windows.json`.
2. Workspace health: `node scripts/rebrand/check-consistency.mjs`
   from `code/`; its folder-level checks are the standing proof of
   seat/registry agreement.
3. Content claims: re-list `layout/` live in the same change that
   publishes them.

## Comparison with sibling extracted seats

| Seat | Top level | Shape |
|---|---|---|
| codeix | `layout/`, `window.json` | Layout-led extracted seat |
| zingma | `SOURCE/`, `window.json` | Source-led extracted seat |
| zenix | `SOURCE/`, `window.json` | Source-led extracted seat |
| sonar | `merger/`, `window.json` | Reserved seat with content present |

## Cross-references

Parent index: `../README.md`. Registry contract:
`../README.md` in this category. Research record: superproject
`RESEARCH-INDEX` R-06 (seven-seats reverse engineering), cited by
reference.

## Detailed annex: what opening `layout/` must record

1. The live listing of `windows/codeix/layout/` in the change.
2. Whether contents are MSIX trees, extracted surfaces, or layout
   configuration, stated from observation.
3. Names of the `ui-old` and `ui-new` lineages if present, quoted
   exactly as observed, not assumed.
4. Registry entry before and after, if anything changes.
5. Gate output after the change.
6. An updated identity paragraph on this page, dated by the
   change that observed the contents.

## Correction ledger for this seat

| Older claim | Live evidence | Disposition |
|---|---|---|
| MSIX trees at seat top level | Top level is `layout/` plus `window.json` | Corrected on this page |
| Browser association unspecified | Superproject record names Chromix | Recorded by reference |
| Deep contents known | `layout/` not opened in this pass | Explicitly not claimed |

## Verification checklist

- [ ] Top-level listing re-read in the quoting change.
- [ ] `layout/` opened before any contents claim.
- [ ] Registry entry quoted from `arch/windows.json`.
- [ ] Gate run recorded with all-pass output.
- [ ] Correction flagged on this page, not smoothed over.

## Cross-reference closure (expanded)

Parent index: `../README.md`. Registry contract:
`../README.md` in this category. Gate:
`../../scripts-and-rebrand/README.md`. Research digest:
`fusion/docs/research-and-theorems/README.md`. Troubleshooting:
`../../troubleshooting/README.md`.

## Detailed annex 2: layout-opening protocol

1. List `windows/codeix/layout/` live in the quoting change.
2. Name observed trees exactly; do not assume older names.
3. State which lineage each observed tree belongs to, from
   evidence inside the tree.
4. Record registry impact (none, or entry diff).
5. Run the gate and record all-pass output.
6. Replace the correction ledger row with observed contents.

## Cross-reference closure (annex 2)

Parent index: `../README.md`. Gate:
`../../scripts-and-rebrand/README.md`. Research:
`fusion/docs/research-and-theorems/README.md`. Troubleshooting:
`../../troubleshooting/README.md`.

## Detailed annex 3: layout-opening evidence form

| Field | Required content |
|---|---|
| Listing | Full `layout/` top level from quoting change |
| Lineage names | Exact observed directory names |
| Registry impact | Entry diff or explicit no-change |
| Gate output | All-pass recorded |
| Page update | Identity paragraph dated by observation |

## Cross-reference closure (annex 3)

Parent index: `../README.md`. Gate:
`../../scripts-and-rebrand/README.md`. Research:
`fusion/docs/research-and-theorems/README.md`. Troubleshooting:
`../../troubleshooting/README.md`.
