# Seat: merger

| Fact | Value |
|---|---|
| Folder | `windows/merger/` (from the `code/` root) |
| Parent index | `../README.md` |
| Registry | `arch/windows.json` |
| Kind | Merged-window utility seat (shortcut entry) |
| Live top-level entries | 1 (read during the final documentation pass) |
| Seat-specific guard | Consistency-gate folder checks |

## Live top level, entry by entry

| Entry | Kind |
|---|---|
| `windows.lnk` | Windows shortcut file (only entry) |

The seat is a launcher entry point, not a source tree. There is no
code, no documentation, and no configuration inside this folder
beyond the single shortcut file. Any description of merger
*behavior* belongs to the utility the shortcut launches, not to
this folder.

## Two-merger disambiguation (binding for writers)

Two distinct trees share the name merger, and conflating them is
the documented failure mode for this seat:

| Tree | Live shape | Meaning |
|---|---|---|
| `windows/merger/` (this seat) | `windows.lnk` only | Registered seat: the launcher entry |
| `merger/` (workspace root) | Top-level utility tree in the `code/` root listing | The merged-window utility tree itself |

Rules that follow:

1. Documentation and registry entries must path-qualify which
   merger they mean, every time.
2. The seat side is verified by registry assignment plus gate
   folder checks.
3. The utility side is verified by opening the root `merger/`
   tree in the change that describes it. This page verified only
   the seat side (one shortcut file) in this pass.

## Identity

Merged-window utility lineage: the seat exists so the launcher can
present the merged-window utility alongside the eight product
seats under one registry. Its recorded summary in superproject
prose carries the `windows.lnk` lineage, which the live listing
confirms exactly.

## Documentation stance

- Seat facts: one shortcut file, registry assignment, gate proof.
- Utility facts: root tree, described from its own listing when a
  change needs them.
- No internal documentation exists in the seat to index; this page
  plus the gate are the complete seat documentation surface.

## Verification

1. Registry assignment: `arch/windows.json` (seat entry).
2. Folder shape: live listing of `windows/merger/` (one entry).
3. Workspace health: `node scripts/rebrand/check-consistency.mjs`
   from `code/`.
4. Utility claims: live listing of root `merger/` in the same
   change.

## Cross-references

Parent index: `../README.md`. Registry contract:
`../README.md` in this category. Launcher window:
`../../launcher/README.md`. Troubleshooting (name conflation):
`../../troubleshooting/README.md`.

## Detailed annex: disambiguation drill for future writers

Before writing the word merger in any change, answer in order:

1. Which tree do you mean: `windows/merger/` or root `merger/`?
2. What did you list live in this change to justify the sentence?
3. Does the claim belong to the shortcut, the utility, or both?
4. Does the registry entry need to change with your sentence?
5. Does the gate still pass after the change?

Worked examples of correct sentences:

| Sentence | Tree meant | Evidence needed |
|---|---|---|
| "The seat contains one shortcut file." | `windows/merger/` | Live listing (1 entry) |
| "The utility tree holds the merged-window code." | Root `merger/` | Live listing of the root tree |
| "The launcher reaches the utility via the seat." | Both, by path | Registry entry plus both listings |

## Shortcut lifecycle

1. The shortcut is the seat. Replacing its target is a seat change.
2. Retargeting requires a registry-aware change plus gate run.
3. Deleting the shortcut without a registry change is a broken
   seat (gate existence checks will name it).
4. Documenting shortcut internals beyond its existence belongs to
   the utility tree's own records, not to this page.

## Cross-reference closure (expanded)

Parent index: `../README.md`. Launcher:
`../../launcher/README.md`. Troubleshooting:
`../../troubleshooting/README.md`. Registry:
`../README.md` in this category. Superproject map:
`fusion/docs/code-launcher/README.md`.

## Detailed annex 2: disambiguation drill, pocket form

| Before writing "merger", answer | If unclear |
|---|---|
| Seat or root utility tree? | List both paths live |
| Shortcut or code? | Seat is shortcut-only today |
| Registry involved? | Quote the entry exactly |
| Gate needed? | Yes, after any seat change |

## Cross-reference closure (annex 2)

Parent index: `../README.md`. Launcher:
`../../launcher/README.md`. Troubleshooting:
`../../troubleshooting/README.md`. Registry:
`../README.md` in this category.

## Detailed annex 3: shortcut-seat verification

1. List `windows/merger/` live; expect one shortcut entry.
2. Quote the registry seat entry exactly.
3. Run the gate after any seat-touching change.
4. Path-qualify every merger sentence in the change.
5. Open root `merger/` only for utility-side claims.

## Cross-reference closure (annex 3)

Parent index: `../README.md`. Launcher:
`../../launcher/README.md`. Troubleshooting:
`../../troubleshooting/README.md`. Registry:
`../README.md` in this category.
