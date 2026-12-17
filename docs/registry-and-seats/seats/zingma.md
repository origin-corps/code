# Seat: zingma

| Fact | Value |
|---|---|
| Folder | `windows/zingma/` (from the `code/` root) |
| Parent index | `../README.md` |
| Registry | `arch/windows.json` |
| Kind | Extracted source tree (Quest/agents window) |
| Live top-level entries | 2 (read during the final documentation pass) |
| Seat-specific guard | Consistency-gate folder checks |

## Live top level, entry by entry

| Entry | Kind |
|---|---|
| `SOURCE/` | Directory (extracted source tree) |
| `window.json` | Derived window configuration |

## Identity

Zingma is Qoder's native Quest/agents window, held in the workspace
as an extracted `SOURCE/` tree. The seat's shape is deliberately
minimal at the top level: one extracted tree plus its derived window
configuration. Everything else about the product lives inside
`SOURCE/`.

## Documentation stance

- Extraction provenance stays inside the seat tree.
- This page asserts only the two-entry shape, the identity, and the
  registry role.
- Version, lineage, and internal-structure claims require opening
  `SOURCE/` in the same change that publishes them. Extracted trees
  age by definition: a version sentence copied from older prose is a
  dated claim about an older extraction, not a fact about the tree
  today.

## What was not opened in this pass

`SOURCE/` was verified present at the top level only. Its internal
layout, version markers, and documentation files were not enumerated
here, and this page makes no claim about them. A future pass that
opens `SOURCE/` should extend this page with the observed listing,
the observation date, and the extraction provenance found inside.

## Verification

1. Registry assignment: `arch/windows.json`.
2. Workspace health: `node scripts/rebrand/check-consistency.mjs`
   from `code/`; folder-level checks cover this seat.
3. Content claims: live listing of `SOURCE/` in the same change.

## Comparison with sibling extracted seats

| Seat | Top level | Note |
|---|---|---|
| zingma | `SOURCE/`, `window.json` | Qoder Quest/agents extraction |
| zenix | `SOURCE/`, `window.json` | Claude Desktop extraction |
| codeix | `layout/`, `window.json` | Layout-led, not source-led |
| sonar | `merger/`, `window.json` | Reserved seat, content present |

## Cross-references

Parent index: `../README.md`. Registry contract:
`../README.md` in this category. Gate:
`../../scripts-and-rebrand/README.md`. Troubleshooting:
`../../troubleshooting/README.md`.

## Detailed annex: extracted-seat discipline

Extracted seats (zingma, zenix, and layout-led codeix) follow one
documentation discipline, stated here once and applied on each
seat page:

1. The extraction is identified by its top-level shape.
2. Provenance claims cite evidence found inside the tree during
   the quoting change.
3. Version claims are dated observations, never carried forward
   from older prose.
4. Internal documentation stays inside the extraction; workspace
   documentation indexes it by reference.
5. The registry assignment is the only workspace-level truth
   about how the launcher reaches the seat.

## What opening `SOURCE/` must record

| Observation | Record on this page |
|---|---|
| Top-level internal layout | Listing from the quoting change |
| Version markers found | Exact strings observed, with file paths |
| Product identification | Names as observed inside the tree |
| Documentation files inside | Paths cited by reference, not copied |
| Registry impact | Entry before/after, or explicit no-change |

## Comparison closure with sibling seats

| Seat | Shape | Opening obligation |
|---|---|---|
| zingma | `SOURCE/` + `window.json` | Open `SOURCE/` before content claims |
| zenix | `SOURCE/` + `window.json` | Open `SOURCE/` before version claims |
| codeix | `layout/` + `window.json` | Open `layout/` before contents claims |
| sonar | `merger/` + `window.json` | Open `merger/` before status claims |

## Cross-reference closure (expanded)

Parent index: `../README.md`. Troubleshooting:
`../../troubleshooting/README.md`. Gate:
`../../scripts-and-rebrand/README.md`. Superproject launcher map:
`fusion/docs/code-launcher/README.md`.

## Detailed annex 2: source-opening protocol

1. List `windows/zingma/SOURCE/` live in the quoting change.
2. Quote product and version strings exactly as observed.
3. Name internal documentation files by path, cited not copied.
4. Record registry impact or explicit no-change.
5. Run the gate and record all-pass output.
6. Date every observation added to this page.

## Cross-reference closure (annex 2)

Parent index: `../README.md`. Troubleshooting:
`../../troubleshooting/README.md`. Gate:
`../../scripts-and-rebrand/README.md`. Superproject map:
`fusion/docs/code-launcher/README.md`.

## Detailed annex 3: source-opening evidence form

| Field | Required content |
|---|---|
| Listing | Full `SOURCE/` top level from quoting change |
| Version strings | Exact observations with file paths |
| Internal docs | Paths cited, never copied |
| Registry impact | Diff or explicit no-change |
| Gate output | All-pass recorded |

## Cross-reference closure (annex 3)

Parent index: `../README.md`. Troubleshooting:
`../../troubleshooting/README.md`. Gate:
`../../scripts-and-rebrand/README.md`. Superproject map:
`fusion/docs/code-launcher/README.md`.
