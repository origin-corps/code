# Seat: zenix

| Fact | Value |
|---|---|
| Folder | `windows/zenix/` (from the `code/` root) |
| Parent index | `../README.md` |
| Registry | `arch/windows.json` |
| Kind | Extracted source tree (Claude Desktop lineage) |
| Live top-level entries | 2 (read during the final documentation pass) |
| Seat-specific tooling | `scripts/rebrand/fix-zenix.mjs` |

## Live top level, entry by entry

| Entry | Kind |
|---|---|
| `SOURCE/` | Directory (extracted source tree) |
| `window.json` | Derived window configuration |

## Identity

Zenix holds a native Claude Desktop build as an extracted `SOURCE/`
tree. The seat shape is the minimal extracted-seat shape: one source
tree plus its derived window configuration, with everything else
inside `SOURCE/`.

## Naming (recorded decision)

The product and seat name is **Zenix**. The former suffixed spelling
was removed from product, folder, registry, and documentation by
recorded decision. Documents using the suffixed spelling are stale;
repair them when touched rather than copying the spelling forward.
Wire-visible legacy spellings, where any exist, are read-only
aliases and must be labeled as such at their surface.

## Version claims

Superproject prose recorded a 5.1231.2 lineage at its last verified
refresh. That is a dated claim about an older extraction state. The
version of the tree today must be re-verified inside `SOURCE/` in
the same change that quotes it; this pass verified presence and
shape only, and opened nothing inside `SOURCE/`.

## Parked work attached to this seat

The effort-slider Zenix port is parked by recorded decision (see
`../../slider/README.md`). Parked means not started and not in
progress; it begins only on explicit operator order. Seat fix-up
tooling is live regardless: `scripts/rebrand/fix-zenix.mjs`.

## Documentation stance

- Extraction provenance stays inside the seat tree.
- This page asserts shape, identity, naming rule, and tooling.
- Internal-version and internal-layout claims require opening
  `SOURCE/` in the quoting change.

## Verification

1. Registry assignment: `arch/windows.json`.
2. Seat tooling: `scripts/rebrand/fix-zenix.mjs` (read before use).
3. Workspace health: `node scripts/rebrand/check-consistency.mjs`
   from `code/`, folder-level checks covering this seat.

## Comparison with sibling extracted seats

| Seat | Top level | Note |
|---|---|---|
| zenix | `SOURCE/`, `window.json` | Claude Desktop extraction |
| zingma | `SOURCE/`, `window.json` | Qoder Quest/agents extraction |
| codeix | `layout/`, `window.json` | Layout-led extracted seat |
| sonar | `merger/`, `window.json` | Reserved seat, content present |

## Cross-references

Parent index: `../README.md`. Slider: `../../slider/README.md`.
Scripts: `../../scripts-and-rebrand/README.md`.

## Detailed annex: extracted-seat obligations for zenix

1. Open `SOURCE/` before any version, lineage, or internal-layout
   claim is published.
2. Quote version strings exactly as observed, with their file
   paths, in the quoting change.
3. Date every observation; extracted trees drift from prose
   silently.
4. Keep extraction provenance inside the seat; link from here.
5. Treat the suffixed former spelling as retired everywhere,
   including in newly written history summaries.
6. Treat the slider port as parked until an explicit order lands;
   `fix-zenix.mjs` presence is tooling, not port progress.

## Fix-script discipline

| Script | Nature | Before running |
|---|---|---|
| `scripts/rebrand/fix-zenix.mjs` | Fix-up script | Read it; understand its writes |
| `scripts/rebrand/check-consistency.mjs` | Verification gate | Run after any fix, record output |

## Comparison closure with sibling seats

| Seat | Shape | Distinctive obligation |
|---|---|---|
| zenix | `SOURCE/` + `window.json` | Version claims need `SOURCE/` evidence |
| zingma | `SOURCE/` + `window.json` | Same discipline, different product |
| codeix | `layout/` + `window.json` | Open `layout/` before contents claims |
| sonar | `merger/` + `window.json` | Never describe as empty without a listing |

## Cross-reference closure (expanded)

Parent index: `../README.md`. Slider status:
`../../slider/README.md`. Scripts:
`../../scripts-and-rebrand/README.md`. Decision digest:
`fusion/docs/decisions-and-rules/README.md`.

## Detailed annex 2: version-claim protocol

1. Open `SOURCE/` before quoting any version.
2. Quote the exact version string and its file path.
3. Date the observation in the quoting change.
4. Search this set for older version sentences and repair them.
5. Keep the retired suffixed spelling out of new text.
6. Run the gate after any registry-affecting change.

## Cross-reference closure (annex 2)

Parent index: `../README.md`. Slider:
`../../slider/README.md`. Scripts:
`../../scripts-and-rebrand/README.md`. Decisions:
`fusion/docs/decisions-and-rules/README.md`.
