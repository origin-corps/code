# Seat: vs-ext

| Fact | Value |
|---|---|
| Folder | `windows/vs-ext/` (from the `code/` root) |
| Parent index | `../README.md` |
| Registry | `arch/windows.json` |
| Kind | VS Code extension utility seat (single payload) |
| Live top-level entries | 1 (read during the final documentation pass) |
| Seat-specific guard | Consistency-gate folder checks |

## Live top level, entry by entry

| Entry | Kind |
|---|---|
| `Anthropic.claude-code-2.1.322@win32-x64.vsix` | VSIX extension package (only entry) |

## Identity

Vs-ext is the VS Code extension utility seat: the extension-side
counterpart to the large source seats. Its entire live surface is
one package file, the Anthropic Claude Code extension for
win32-x64 at version 2.1.322, frozen exactly as its filename
records.

## Version and platform truth

Version and platform claims for this seat are filename claims:

| Claim | Source |
|---|---|
| Publisher/product | `Anthropic.claude-code` in the filename |
| Version | `2.1.322` in the filename |
| Platform | `win32-x64` in the filename |
| Package format | `.vsix` extension |

Any prose stating a different version without a corresponding file
change is wrong by construction. When the package is updated, the
new filename is the new truth and the old filename's disposition
(replaced, removed, or retained deliberately) must be stated in
the same change. Silent accumulation of duplicate package files is
drift: the gate's folder-level checks will surface it, and this
page would stop describing the seat correctly.

## Documentation stance

- No internal documentation exists in this seat to index: it is a
  single payload file by design.
- This page plus the gate's folder-level checks are the complete
  documentation surface for the seat.
- Registry assignment in `arch/windows.json` is the truth for how
  the launcher reaches this seat.

## Verification

1. Folder shape: live listing of `windows/vs-ext/` (one entry).
2. Registry assignment: `arch/windows.json`.
3. Workspace health: `node scripts/rebrand/check-consistency.mjs`
   from `code/`.
4. Update changes: old and new filenames both recorded, gate
   output recorded, this page's version table updated in the
   same pull request.

## Comparison with sibling utility seats

| Seat | Live shape | Kind |
|---|---|---|
| vs-ext | One `.vsix` file | Extension payload |
| merger | One `.lnk` file | Shortcut entry |
| sonar | `merger/` + `window.json` | Reserved seat with content |
| codeix | `layout/` + `window.json` | Layout-led extracted seat |

## Cross-references

Parent index: `../README.md`. Registry contract:
`../README.md` in this category. Payload rules:
`../../payloads-and-skills/README.md`. Gate:
`../../scripts-and-rebrand/README.md`.

## Detailed annex: single-file seat lifecycle

| Stage | Required evidence in the change |
|---|---|
| Package present | Live listing showing the one filename |
| Package updated | Old filename, new filename, disposition of old file |
| Package removed | Registry impact stated; gate rerun recorded |
| Second file appears | Explicit rationale; this page updated same-change |
| Version quoted anywhere | Filename from the same change, re-read live |

## Why filename truth is sufficient here

1. The seat contains exactly one file, so the filename is the
   complete manifest available at the seam.
2. Version and platform are encoded in that filename by the
   packaging convention (`<publisher>.<product>-<version>@<platform>.vsix`).
3. Internal package contents are vendor artifacts; describing
   them from `code/docs/` would fork vendor truth.
4. The gate's folder-level checks verify existence and registry
   agreement mechanically, which is the correct level of
   workspace-owned verification for a payload seat.

## Update runbook

1. List `windows/vs-ext/` live; record the current filename.
2. Place the replacement package; state old-file disposition.
3. Update the version table on this page in the same change.
4. Search the documentation set for the old version string and
   repair every occurrence.
5. Run the consistency gate and record all-pass output.
6. Confirm the registry entry needs no change, or change it with
   regeneration in the same pull request.

## Cross-reference closure (expanded)

Parent index: `../README.md`. Payload rules:
`../../payloads-and-skills/README.md`. Gate:
`../../scripts-and-rebrand/README.md`. Registry contract:
`../README.md` in this category. Troubleshooting:
`../../troubleshooting/README.md`.

## Detailed annex 2: update-evidence pack

| Evidence | Required content |
|---|---|
| Before listing | Exact old filename |
| After listing | Exact new filename |
| Disposition | Replaced, removed, or retained deliberately |
| Gate output | All-pass recorded |
| Stale-string sweep | Old version searched across the set |

## Cross-reference closure (annex 2)

Parent index: `../README.md`. Payload rules:
`../../payloads-and-skills/README.md`. Gate:
`../../scripts-and-rebrand/README.md`. Registry:
`../README.md` in this category.
