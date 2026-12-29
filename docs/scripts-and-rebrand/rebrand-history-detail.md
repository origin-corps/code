# Rebrand and Recovery History — Detailed Annex

This page records how the workspace got its current names, folders,
gate, and tooling: the renaming cycles, the workspace rename and
submodule recovery, the payload-tree rename, and the evolution of
the consistency gate from eight checks to thirteen. Content is a
faithful distillation of the operator reference snapshot mirror,
with snapshot-era values labelled and live values re-read for this
page on 2026-12-29.

## Provenance and reading rules

| Item | Detail |
|---|---|
| Snapshot research source | Snapshot mirror, `review-tracking/DRAFT.md` sections 3-9 (session history) and 21-23, 30-32, 59-64 (rename, generator, gate, phases) |
| Snapshot index source | Snapshot mirror, `RESEARCH-INDEX.md` item R-10 (workspace rename and git recovery) |
| Snapshot blueprint source | Snapshot mirror, `BLUEPRINT.md` (project map rows for this workspace) |
| Snapshot drift source | Snapshot mirror, `review-tracking/PROGRESS.md` findings D1-D5 |
| Snapshot hygiene source | Snapshot mirror, `telemetry/TODO-TREE.md` section T14 |
| Distilled | 2026-12-29 |
| Live authority layered over the snapshot | Live `arch/windows.json`, live `scripts/rebrand/` listing, live gate script and gate output, live `git` state |
| Index page | `README.md` in this category |

Reading rules:

1. "Snapshot era" marks a value, name, or count as it stood in the
   snapshot record. Snapshot-era material is audit history.
2. A name the snapshot planned but the live registry did not adopt
   is recorded here as a plan, never as current state.
3. Live script counts, gate checks, and pins were re-read for this
   page; the commands are listed at the end.

## Timeline: naming cycles (snapshot era, distilled)

The snapshot history sections record seven session arcs. The arcs
that produced the current names and tools:

| Arc | What happened (snapshot era) | Lasting rule it produced |
|---|---|---|
| Baseline repair | Systematic text damage (escaped quotes, broken JSON, mangled string literals) across many files was repaired with parser-driven scripts, then verified by parsing plus a full typecheck | Generated files are regenerated, never patched; every JSON and script file must parse before a phase is green |
| Repo Wiki evidence | A knowledge-surface feature was recovered from shipped artifacts (feature flags, IPC method names, table names, snapshot layout, scanner caps) instead of being designed from imagination | Claims come from artifacts; an invented demonstration was deleted once noticed, which is why observation, inference, and unknown are labelled |
| Skills vendoring | Dozens of reference skills were copied (duplicates skipped), a provenance document was written as the only rebrand authority, and a narrow script rebranded product tokens in prose only | Datasets, fixtures, and platform adapters are never rebranded; manual edits to vendored skills are drift |
| Desktop binary proven | A shipped desktop build was copied, hash-matched against the original, extracted, and lightly identity-patched; the launch was verified live | The JavaScript resource layer is the only modifiable surface when no native source exists; patches are logged reversibly |
| Naming cycle | The operator corrected several invented names across multiple rounds (detail below); two assistant-invented names were rejected outright | A codename must come from a decision, never a suggestion; codename changes are expensive, alias changes are cheap |
| Restructure and gate | The tree was flattened into purpose-named folders, a consistency gate was written because prose kept going stale, and a payload bundle tree was added with documented empty seats | Scripts derive their root from their own location; an empty folder with a readme and manifest reads as deliberate, not accidental |

### The name cycle in detail (snapshot era)

| Era name | Fate recorded in the snapshot |
|---|---|
| Titanium | Renamed more than once; dropped |
| Obsidian | Became Onyx (the folder rename was once blocked by a file handle and used a temporary junction, later replaced by a real folder) |
| Prism | Briefly replaced by Magnus; both dropped |
| Aether | Replaced by Zingma under the operator's rule: take the upstream codename Lingma and replace the leading letter |
| Maxxi | Renamed to Ingot |
| Magnus, Prism, Titanium, Maxxi, Aether, and the phrase CodeFusion Max | Recorded as dropped names that are not part names and are not coming back |
| Aster | Planned in the snapshot research as the next codename for the editor seat (full procedure in snapshot sections 21-23); the live registry retains Onyx, so Aster is recorded here as an unadopted plan, not a current part name |
| Codeix / Zenix swap | An early draft had the two seats' identities swapped; the operator corrected it: Codeix is the OpenAI Codex surface, Zenix is the native Claude Desktop seat. The correction is preserved here so a future summary cannot reintroduce the swap |

The alias ladder changed twice in the same era: it began with a
single retired-prone bottom rung, the bottom label was retired,
and a new rung was inserted between the lightest two seats at the
operator's request — producing the live ladder
Lite, Plus, Pro, Studio, Max, Ultra. The retired label renders as
`#`; GSX-CLI holds no alias at all. The registry distinguishes a
retired label (once assigned, kept for history) from an absent one
(never assigned), even though displays render both the same way.

The launcher's own name settled late in the cycle: product name
Launcher Desktop, window title exactly Launcher, and no part named
after the product. The one surviving product-named string of that
era was an executable filename, whose rename was later executed
and recorded as finding D3 in the drift record (see below).

## Workspace rename and submodule recovery (R-10, snapshot era)

Snapshot index item R-10 records the 2026-11-12 workspace rename
and superproject git recovery. Distilled, with live standing:

| Step (snapshot era) | Snapshot record | Live standing (2026-12-29) |
|---|---|---|
| Folder renames | Launcher workspace folder renamed from its hyphenated product name to `code/`; the engine folder renamed likewise to `transformers/` | Confirmed live: this workspace is `code/` in the superproject |
| Remote renames | Both submodule remotes repointed to the short repository names | Live `code/` remote re-read for this page: `origin` is the `origin-corps/code` repository. The superproject module definition, read the same day, records the `origin-labs-ai/code` URL with branch `main`. Both observations are stated here without reconciliation; remotes are operational facts to re-check per checkout, not prose to assert |
| Path sweep | A 93-file path sweep with quote-safe rules updated references across the tree | Historical step; its surviving lesson is in the runbook below (sweep, then gate) |
| Superproject recovery | The superproject repository was re-initialised adopting the full remote history (eight commits in the snapshot record) | Historical step; the live superproject pin for this workspace is re-read from submodule status, never quoted from this row |
| Module definition fix | The recorded submodule path was corrected so the module definition matches the renamed folder | Live reading confirms path `code`, branch `main` for this workspace |

### Submodule hygiene rows that belong to this history (T14)

| Row | Snapshot-era action | Live standing |
|---|---|---|
| Registration | Initialise submodules and absorb nested git directories so each `.git` entry is a file into the module store, removing the ambiguous uninitialised status | Re-verified live: submodule status lists `code` at `3213e9dc7` on `main` with no uninitialised marker |
| Branch record | Recorded branch changed from `master` to `main` to match the checkout | Confirmed in the live module definition read for this page |
| Pins | Superproject gitlinks moved to the then-current submodule commits | Era pins are not restated; the live pin is the status line above |
| Scratch untracking | Backup artifacts untracked with ignore rules, files kept on disk | Standing practice for this workspace |

## Payload-tree rename (snapshot era to live)

| Era | Layout | Standing |
|---|---|---|
| Snapshot research era | A bundled payload tree at the workspace root area (`inbuilt/` in the snapshot research, holding skills, extras, and three reserved empty folders for agents, bundled assets, and plugins) | Historical layout; reserved folders were each documented with a readme and manifest so emptiness read as deliberate |
| Rename step | The bundle was renamed to the top-level `payloads/` catalog (2026-11-01 in the live readme record) | Live layout |
| Live | Ten category directories plus `CONFLICT.md` and `README.md` at the `payloads/` top level | Re-verified live 2026-12-29; `skills/` totals are asserted only with the listing method named in the research annex |

The reserved-folder lesson survives the rename: an empty category
with a readme is a deliberate seat; an empty folder with no note
invites deletion and misreading.

## The planned Aster rename — recorded plan, not adopted state

Snapshot sections 21-23 detail a complete rename procedure for
moving the editor seat from Onyx to Aster: check for process
handles first (the earlier Obsidian-to-Onyx move was blocked by
one and used a temporary junction), rename the folder, edit the
registry codename, folder, and contents, update the typed mirror,
the launcher card and script path, regenerate every manifest, run
the gate, and sweep documentation — with rollback defined as the
exact reverse, possible in one atomic commit because the alias and
the evidence were never touched.

Live standing, stated plainly so this history cannot be misread:
the rename was not adopted. The live registry codename is Onyx,
the live folder is `windows/onyx`, `BRAND.md` assigns Studio to
Onyx, and the live gate passes against Onyx. This section is kept
because the procedure itself — order, handle check, rollback — is
the reusable runbook below, and because older documents mentioning
Aster must be understood as referring to this unadopted plan.

## Gate evolution: eight checks to thirteen

### Snapshot era: the eight-check gate

Snapshot sections 12 and 31-32 describe an eight-check gate whose
checks encoded invariants that renames had actually broken:

| # (snapshot era) | Check | Failure it encoded |
|---|---|---|
| 1 | Launcher title matches in registry and page | Title drift between data and shell |
| 2 | Launcher manifest matches registry identity | Generated manifest left stale after an edit |
| 3 | Card count equals part count | Card added or removed without a registry change |
| 4 | Card codenames equal part codenames, in order | Reordering hidden by set comparison |
| 5 | Resolve-map keys equal ladder keys | Alias map drifting from the ladder |
| 6 | Every assigned alias is on the ladder | Alias assigned off-ladder |
| 7 | Every part folder exists | Registry path updated without moving the folder |
| 8 | Every alias points at a real codename | Alias left pointing at a deleted part |

The snapshot gate printed one PASS or FAIL line per check with a
detail string, exited zero only when all passed, never wrote
files, and its pasted output — not a summary claim — was the
evidence entered into phase reports.

### Live: the thirteen-check gate

The live launcher no longer lists parts as cards. Per the live
layout registry ruling, it asks one question (Editor window or
Fusion window), and part choice moved inside the app as layouts.
The gate script was rebuilt around that shape. Live checks,
read from `scripts/rebrand/check-consistency.mjs` and confirmed
by a passing run on 2026-12-29:

| # (live) | Check | What it proves |
|---|---|---|
| 1 | Launcher window title | Registry title and page title are both `Launcher` |
| 2 | Launcher manifest matches registry choices | `launcher/window.json` choices equal the registry choices |
| 3 | Launcher offers exactly two choices | The two-choice ruling holds |
| 4 | Card count equals choice count | Page cards correspond one-to-one to choices |
| 5 | Cards list the launcher choices | Card names equal the choices, in order |
| 6 | Every layout points at a real part | No layout dangles |
| 7 | Every part has a layout | No part is unreachable in-app |
| 8 | Layout numbering is contiguous from 1 | Stable layout order 1 through 7 |
| 9 | Every alias layout's alias resolves to its part | Layout alias and registry alias agree |
| 10 | Alias resolve keys equal the ladder | The resolve map has exactly the ladder keys |
| 11 | Every assigned alias is on the ladder | No off-ladder assignment |
| 12 | Every tracked part folder exists | Registry folders exist (the local-only GSX-CLI folder is excluded by design in the script) |
| 13 | Every alias points at a real part | Each alias resolves to exactly one part |

Mapping across the evolution: snapshot checks 1, 2, 5, 6, and 8
survive in recognisable form (live 1, 2, 10, 11, 13); snapshot
checks 3 and 4 (one card per part) were replaced by the two-choice
checks (live 3, 4, 5) when the launcher ruling changed; snapshot
check 7 became live check 12 with an explicit local-only exclusion;
and live checks 6-9 are new coverage for the layout registry that
did not exist in the snapshot era.

Future checks proposed in the snapshot research — skills-bundle
parity, manifest byte-equality regeneration, vendor-naming scan,
ASCII-only script check, and provenance-field completeness — are
not present in the live gate script read for this page. They are
recorded here as proposals, not as implemented coverage. In
particular, the live gate does not compare per-seat `window.json`
files against the registry and does not check seat contents,
status, or executables; those facts are guarded, where they are
guarded, by the seat-specific scripts below.

## Seat-specific guards (live layer over the snapshot gate)

| Script | Guards | Live result on 2026-12-29 |
|---|---|---|
| `check-ingot-contract.mjs` (+ test) | Ingot registry entry, root package, `dev:desktop` chain, workspace packages, and the `cf-cli` entry points | 26/26 checks passed |
| `check-onyx.mjs` (+ test) | Onyx registry entry, layout host source tree, executable presence, and the launcher start contract (including rejection of the retired executable name) | 14/14 checks passed |

These two guards exist because the main gate proves the registry
contract, while these prove the two heaviest seat contracts. The
snapshot-era fix scripts for the Sonar and Zenix seats remain in
the tooling set as maintenance helpers, not as checks.

## Drift findings that shaped the current tooling (D1-D5, snapshot era)

Distilled from the snapshot drift record; resolutions are stated
with live standing where re-verified:

| Finding | Snapshot-era contradiction | Resolution and live standing |
|---|---|---|
| D1 | Brand alias table named a different codename than the parts table, registry, folder, and launcher | Evidence-led resolution: machine-readable sources outvoted the single prose line. Live files name Onyx consistently |
| D2 | Launcher script looked for an executable absent from disk, so the alias start failed | Root cause was the unrecorded rename in D3. Live script starts `Onyx.exe`; the Onyx guard explicitly rejects the retired name |
| D3 | Brand document described the old executable name as pending a future mechanical rename | Disk showed the rename already done. Live brand rules record the rename as executed |
| D4 | Launcher page and script help text still named the absent executable | Same root cause; every surface corrected together, then gate-verified |
| D5 | Research draft opening claimed a uniform section format and exact totals its own file did not match | Actual counts measured (63 `##` sections, 511 lines in the snapshot file) and substituted; the draft was demoted to audit record. This annex follows that precedent: counts are measured, then written |

## Live tooling inventory (re-read 2026-12-29)

`scripts/rebrand/` holds twelve files. Historical rename scripts
are kept deliberately: they document how the current names were
reached, and deleting them would erase the audit trail.

| File | Role |
|---|---|
| `check-consistency.mjs` | The thirteen-check gate (registry, layouts, launcher page and manifest, folders) |
| `check-onyx.mjs` | Onyx editor-seat smoke check |
| `check-onyx.test.mjs` | Regression tests for the Onyx check |
| `check-ingot-contract.mjs` | Ingot launch-contract validator |
| `check-ingot-contract.test.mjs` | Regression tests for the Ingot validator, including negative paths |
| `sync-window-json.mjs` | Regenerates per-seat `window.json` files and the launcher manifest from the registry |
| `fix-sonar-dsh.mjs` | Sonar/DSH seat fix-up helper |
| `fix-zenix.mjs` | Zenix seat fix-up helper |
| `migrate-arch.mjs` | Historical architecture-to-`arch` migration helper |
| `rename-parts.mjs` | Historical rename sweep, stage one |
| `rename-parts-2.mjs` | Historical rename sweep, stage two |
| `rename-parts-3.mjs` | Historical rename sweep, stage three |

## Rename runbook (generalised from the snapshot procedure)

For any future codename, folder, or registry rename in this
workspace, the snapshot procedure — still the correct shape —
generalised:

1. Run the gate; record the all-pass output as the baseline.
2. Confirm no process holds a handle on any folder being moved
   (editor, indexer, running application). A blocked rename is
   recorded with the exact error; no silent junction workaround.
3. Move folders first, then edit the registry. Either order fails
   the gate exactly once; the failure must point at the stale side
   and must not panic anyone into hand-editing generated files.
4. Update the typed mirror, launcher surfaces, and documentation
   in the same change.
5. Regenerate derived files with `sync-window-json.mjs`; never
   hand-edit a generated `window.json`.
6. Sweep authored files case-insensitively for the old name; each
   hit is updated or explicitly marked as former-name history.
7. Run the gate and the touched seats' guards; paste outputs.
8. Rollback, if needed, is the exact reverse in one commit:
   folders back, registry and mirror reverted, regenerate, gate.

## Verification

| Check | Command (run from the `code/` directory unless noted) |
|---|---|
| Consistency gate | `node scripts/rebrand/check-consistency.mjs` |
| Ingot contract | `node scripts/rebrand/check-ingot-contract.mjs` |
| Onyx contract | `node scripts/rebrand/check-onyx.mjs` |
| Guard tests | `node --test scripts/rebrand/check-onyx.test.mjs scripts/rebrand/check-ingot-contract.test.mjs` |
| Submodule standing | `git submodule status` (run from the superproject root) |
| Tooling inventory | List `scripts/rebrand/` (twelve files at last reading) |
