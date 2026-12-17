# Brand

This is a pointer page by design. Brand truth lives in exactly four
places, and this page exists so that no reader invents a fifth.

## Canonical brand homes

| Question | Canonical home |
|---|---|
| What brand decisions are made, and what is undecided | `BRAND.md` at the workspace root |
| Machine-readable brand tokens | `arch/brand.ts` |
| Registry and layout files beside the tokens | `arch/windows.json`, `arch/layouts.json` |
| Architecture-folder notes | `arch/README.md` |
| Superproject documentation logo | `fusion/docs/assets/logo.svg` |
| Seat-internal brand material | Inside the seat (example: ingot `BRAND_GUIDELINES.md`) |

## The `arch/` folder (live, four entries)

| Entry | Role |
|---|---|
| `windows.json` | Registry: seats, aliases, layouts |
| `layouts.json` | Layout mapping |
| `brand.ts` | Brand tokens consumed by the launcher |
| `README.md` | Architecture-folder notes |

## Recorded naming facts

Two recorded decisions are the naming facts most often misquoted:

- **Zenix.** The product name is Zenix. The former suffixed spelling
  was removed from product, folder, registry, and documentation by
  recorded decision. Older documents using the suffixed spelling are
  stale and should be repaired when touched.
- **Transformers-Fusion.** The engine product name uses the
  normalized spelling. The legacy spelling survives only where a
  wire-visible identifier requires a read-only alias.

## Change flow

1. Record the brand decision in `BRAND.md` with its rationale.
2. Update tokens in `arch/brand.ts` and assets at their homes.
3. Regenerate derived window files if the registry changed.
4. Run `node scripts/rebrand/check-consistency.mjs` from `code/`
   and record the all-pass output.

A token or asset change with no `BRAND.md` record is drift by
definition. The consistency gate's folder-level checks are how such
drift surfaces mechanically.

## What this page deliberately does not contain

- No restatement of `BRAND.md` contents (that would fork the record).
- No token values (the `.ts` file is the machine-readable truth).
- No logo variants (each product mark lives with its product).

## Cross-references

Workspace root brand record: `code/BRAND.md`.
Registry: `../registry-and-seats/README.md`.
Gate: `../scripts-and-rebrand/README.md`.
Superproject documentation logo: `fusion/docs/assets/logo.svg`.

## Detailed annex: every brand-adjacent file, mapped

| File | Home | Authority |
|---|---|---|
| `BRAND.md` | Workspace root | Decided versus undecided brand matters |
| `arch/brand.ts` | Registry folder | Machine-readable brand tokens |
| `arch/windows.json` | Registry folder | Seat and alias assignments |
| `arch/layouts.json` | Registry folder | Layout mapping consumed by the launcher |
| `arch/README.md` | Registry folder | Architecture-folder notes |
| `fusion/docs/assets/logo.svg` | Superproject docs | Documentation logo referenced by the root README |
| `windows/ingot/BRAND_GUIDELINES.md` | Ingot seat top level | Seat-internal brand guidelines |

## Naming decisions in detail

| Name | Current spelling | Recorded rule |
|---|---|---|
| Claude Desktop seat | Zenix | Suffixed spelling removed from product, folder, registry, and docs |
| Engine product | Transformers-Fusion | Normalized spelling; legacy spelling only as read-only alias where wire-visible |
| Launcher workspace | CodeFusion (product) in `code/` (folder) | Workspace rename recorded; folder and product names are distinct layers |

## Change procedure, step by step

1. Open `BRAND.md` and check whether the intended change is a
   decision, a correction, or a new undecided item.
2. Record the decision or correction in `BRAND.md` first, with
   rationale and date context from the working thread.
3. Update tokens in `arch/brand.ts` to match the recorded decision.
4. Update assets at their canonical homes (seat-internal guidelines
   stay inside their seats; the documentation logo stays in
   `fusion/docs/assets/`).
5. If the registry changed, regenerate derived window files with
   `scripts/rebrand/sync-window-json.mjs`.
6. Run `node scripts/rebrand/check-consistency.mjs` from `code/`.
7. Confirm every check passes and record the output in the pull
   request description.
8. Repair any documentation page that still carries the old
   spelling or token description in the same change.

## Drift patterns this page exists to prevent

| Drift pattern | Detection |
|---|---|
| Token changed, record missing | Gate folder-level checks; review against `BRAND.md` |
| Old product spelling copied forward | Search touched files for the retired spelling |
| Logo referenced before it exists | The asset path above must exist in the same change |
| Seat guidelines copied into workspace docs | Seat-internal files stay canonical inside seats |
| Registry edited without derived regeneration | Gate derived-freshness check |

## Verification checklist

- [ ] `BRAND.md` contains the decision before any token changes.
- [ ] `arch/brand.ts` values match the recorded decision.
- [ ] No retired spelling remains in touched files.
- [ ] Derived window files were regenerated, not hand-edited.
- [ ] Consistency gate output is all-pass and recorded.
- [ ] Superproject-facing pages link here instead of restating
  brand values.

## Cross-reference closure

Registry contract: `../registry-and-seats/README.md`.
Gate operation: `../scripts-and-rebrand/README.md`.
Workspace map: `../README.md`.
Superproject contributing rules: `fusion/docs/contributing/README.md`.

## Detailed annex 2: token-versus-record audit

| Audit item | Pass condition |
|---|---|
| Decision recorded first | `BRAND.md` entry exists before token diff |
| Token values match record | `arch/brand.ts` read in the same change |
| Retired spellings absent | Search of touched files returns no retired spelling |
| Logo path live | `fusion/docs/assets/logo.svg` exists in the change |
| Derived files fresh | Sync script run when registry changed |
| Gate recorded | All-pass output in the pull request |

## Spelling-control table

| Spelling | Standing |
|---|---|
| Zenix | Current product and seat name |
| Suffixed former seat spelling | Retired; repair on sight in touched files |
| Transformers-Fusion | Current normalized engine product name |
| Legacy engine spelling | Read-only alias only where wire-visible |
| CodeFusion | Launcher product name |
| `code/` | Launcher workspace folder name |

## Token-change review questions

1. Which record entry authorizes this token change?
2. Which assets consume the token, by path?
3. Which pages restate the old value and need repair?
4. Does the gate still pass with the new values?
5. Is any seat-internal guideline affected, by reference only?

## Cross-reference closure (annex 2)

Records: `BRAND.md`. Tokens: `arch/brand.ts`. Registry:
`../registry-and-seats/README.md`. Gate:
`../scripts-and-rebrand/README.md`. Logo: `fusion/docs/assets/logo.svg`.
