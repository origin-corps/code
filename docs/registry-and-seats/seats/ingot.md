# Seat: ingot

| Fact | Value |
|---|---|
| Folder | `windows/ingot/` (from the `code/` root) |
| Parent index | `../README.md` |
| Registry | `arch/windows.json` |
| Kind | Source monorepo (ZCode lineage) |
| Live top-level entries | 48 (read during the final documentation pass) |
| Seat-specific guard | `scripts/rebrand/check-ingot-contract.mjs` (+ test) |

## Live top level, entry by entry

| Entry | Kind |
|---|---|
| `apps/` | Directory |
| `config/` | Directory |
| `docs/` | Directory (seat-internal documentation) |
| `packages/` | Directory |
| `patches/` | Directory |
| `public/` | Directory |
| `scripts/` | Directory |
| `specs/` | Directory |
| `third-party/` | Directory |
| `.architecture-baseline.json` | File |
| `.dockerignore` | File |
| `.env.development` | File |
| `.env.e2e.local.example` | File |
| `.env.example` | File |
| `.env.production` | File |
| `.gitattributes` | File |
| `.gitignore` | File |
| `.npmrc` | File |
| `.nvmrc` | File |
| `.oxfmtrc.json` | File |
| `.oxlintrc.json` | File |
| `.prettierignore` | File |
| `.release-it.mjs` | File |
| `AGENTS.md` | Seat-internal agent/maintainer rules |
| `architecture-policy.yaml` | Architecture policy |
| `BRAND_GUIDELINES.md` | Brand guidelines (seat-internal) |
| `CONTEXT.md` | Domain context |
| `dependency-graph.mmd` | Dependency graph diagram source |
| `DESIGN.md` | Design specification |
| `Dockerfile.desktop-e2e` | Desktop end-to-end test container |
| `knip.json` | Knip configuration |
| `LICENSE` | License file |
| `lint-staged.config.mjs` | Lint-staged configuration |
| `mise.toml` | Toolchain pinning |
| `NOTICE.md` | Notices |
| `package-lock.json` | Lockfile |
| `package.json` | Package manifest |
| `pnpm-lock.yaml` | pnpm lockfile |
| `pnpm-workspace.yaml` | pnpm workspace definition |
| `README.md` | Seat readme |
| `skills-lock.json` | Skills lockfile |
| `THIRD-PARTY-NOTICES.md` | Third-party notices |
| `tsconfig.base.json` | TypeScript base config |
| `UI_PLUGIN.en.md` | UI plugin docs (English) |
| `UI_PLUGIN.md` | UI plugin docs |
| `vitest.config.ts` | Vitest configuration |
| `vitest.setup.ts` | Vitest setup |
| `window.json` | Derived window configuration |

## Identity

Ingot is the ZCode (Zhipu) source monorepo and, by a wide margin, the
largest seat tree in the workspace. Superproject prose recorded it at
160,239 files and roughly 3.9 GB at its last verified refresh. That
figure is an order-of-magnitude historical statement: re-measure with
a live count before quoting any size in a new change.

## Internal governance (seat-owned)

Inside ingot, work is governed by ingot's own documents: `AGENTS.md`
(maintainer rules, toolchain via `mise.toml`, workspace-freshness and
verification commands), `CONTEXT.md` (domain vocabulary), `DESIGN.md`
(UI design rules), and `architecture-policy.yaml`. Those documents bind
work performed inside the seat tree. This workspace's registry gate
binds at the seam between the seat and the launcher.

## Documentation stance

- Seat-internal documentation (`docs/` tree and the root-level guides
  above) stays inside the seat and is canonical there.
- This page records identity, live shape, seam guard, and corrections.
- Nothing vendor-internal is copied into `code/docs/`: a copied
  monorepo manual would drift from the tree it describes.

## Verification

1. Registry assignment: `arch/windows.json`.
2. Seat contract: `node scripts/rebrand/check-ingot-contract.mjs`
   from `code/`, with its test file as the check's own guard.
3. Workspace health: `node scripts/rebrand/check-consistency.mjs`.
4. Any summary here that disagrees with the live listing or the
   registry is wrong until repaired; the listing and registry win.

## Cross-references

Parent index: `../README.md`. Gate: `../../scripts-and-rebrand/README.md`.
Superproject launcher map: `fusion/docs/code-launcher/README.md`.

## Detailed annex: seam rules between workspace and monorepo

| Concern | Workspace side (this set) | Seat side (ingot-internal) |
|---|---|---|
| Registry assignment | `arch/windows.json` | Seat `window.json` is derived |
| Contract check | `check-ingot-contract.mjs` | Seat architecture policy files |
| Toolchain | Gate runs under Node from `code/` | `mise.toml`, `.nvmrc`, pnpm workspace |
| Domain vocabulary | Seat page summary only | `CONTEXT.md` canonical inside |
| UI design rules | Not restated here | `DESIGN.md` canonical inside |
| Agent rules | Superproject discipline | Seat `AGENTS.md` canonical inside |

## Size-claim protocol

1. Never quote the historical file-count or byte-size figures as
   current.
2. A current size claim requires a live count command recorded
   in the quoting change.
3. State what was counted (files, bytes, or both, and whether
   ignored directories were included).
4. Date the count. Monorepo size is a moving quantity; an undated
   size sentence becomes false silently.
5. Update this page and any superproject page quoting the old
   figure in the same change.

## Verification checklist (seat-touching changes)

- [ ] Live top-level listing compared with the table above.
- [ ] `check-ingot-contract.mjs` run, output recorded.
- [ ] Full consistency gate run, all-pass output recorded.
- [ ] Seat-internal rule files read before editing inside ingot.
- [ ] No vendor documentation copied into `code/docs/`.

## Cross-reference closure (expanded)

Parent index: `../README.md`. Gate:
`../../scripts-and-rebrand/README.md`. Registry:
`../README.md` in this category. Superproject map:
`fusion/docs/code-launcher/README.md`.

## Detailed annex 2: seam-change checklist

- [ ] Live top-level listing compared with the 48-entry table.
- [ ] Seat-internal rule files read before editing inside ingot.
- [ ] Contract check run and recorded.
- [ ] Full gate run and recorded.
- [ ] No vendor documentation copied into `code/docs/`.
- [ ] Size claims, if any, re-measured in this change.

## Cross-reference closure (annex 2)

Parent index: `../README.md`. Gate:
`../../scripts-and-rebrand/README.md`. Registry:
`../README.md` in this category. Superproject map:
`fusion/docs/code-launcher/README.md`.
