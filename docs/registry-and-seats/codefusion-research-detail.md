# CodeFusion Per-Part Research — Detailed Annex

This page brings the detailed per-part research record into this
repository as a faithful distillation. It is an annex to the seat
pages in this category, not a replacement for them. Where this page
and a live seat page disagree, the live seat page and the live
registry win.

## Provenance and reading rules

| Item | Detail |
|---|---|
| Primary snapshot source | Operator reference snapshot mirror, `review-tracking/DRAFT.md` (CodeFusion per-part research, sections numbered 2-64 plus an introduction; 63 `##` headings) |
| Index source | Snapshot mirror, `RESEARCH-INDEX.md` items R-05 and R-06 |
| Blueprint source | Snapshot mirror, `BLUEPRINT.md` launcher rows (project map, extraction row, parked row) |
| Distilled | 2026-12-29, from the snapshot mirror named above |
| Live authority layered over the snapshot | `arch/windows.json`, `arch/layouts.json`, live `windows/` listings, and the seat pages in this category |
| Snapshot-era values | Always labelled "snapshot era" in this page; never presented as current state |
| Index page | `README.md` in this category |
| Seat pages | `seats/ingot.md`, `seats/onyx.md`, `seats/codeix.md`, `seats/gsx-cli.md`, `seats/zingma.md`, `seats/sonar.md`, `seats/zenix.md`, `seats/merger.md`, `seats/vs-ext.md` |

Reading rules for this annex:

1. A snapshot-era number describes the tree at the time the research
   was written. It is evidence about that era, not a live count.
2. A live top-level count in this page was read from the live
   `windows/<seat>/` folder during the 2026-12-29 verification pass.
3. The registry file `arch/windows.json` carries its own
   `updatedAt` value of 2026-11-12. Its `contents` strings are
   therefore snapshot-era descriptions even though the file is live.
4. Where the snapshot plan and the live registry disagree, this page
   states both, labels each, and follows the live registry.

## Snapshot-versus-live discrepancy register

| Topic | Snapshot-era position | Live position (2026-12-29) | Standing |
|---|---|---|---|
| Part count in prose | Eight parts, including a separate Chromix part | Seven registry parts; Chromix is the name of Codeix's integrated browser, not a part or folder | Live registry wins |
| Editor codename | A rename from Onyx to Aster was planned in detail | Codename is Onyx in the registry, the folder, and `BRAND.md` | Live registry wins; the Aster rename is recorded history, not adopted state |
| Registry parts | Ingot, Aster/Onyx, Chromix, Codeix, GSX-CLI, Zingma, Sonar, Zenix | Ingot, Onyx, Codeix, GSX-CLI, Zingma, Sonar, Zenix | Seven parts, six live aliases, GSX-CLI alias `null` |
| Utility folders | Not registry parts in the snapshot plan | `windows/merger/` and `windows/vs-ext/` exist as single-file utility folders with no registry entry | Live listing wins |
| Gate size | Eight checks in the snapshot era | Thirteen checks in the live gate script | Live script wins; evolution is detailed in the scripts annex |
| Payload home | A bundled payload tree under the old bundle layout | `payloads/` with ten live categories (see below) | Live listing wins |
| Launcher cards | One card per part in the snapshot era | Two cards (Editor window, Fusion window); part choice moved to in-app layouts | Live `launcher/index.html` and `arch/layouts.json` win |

## The registry contract, distilled

Snapshot research sections 10-13 describe the registry as the single
source of truth for codenames, aliases, folders, contents, and
status. The live registry confirms that design:

| Field | Snapshot-era description | Live fact |
|---|---|---|
| Top-level keys | Update date, naming block, launcher block, parts array, alias-resolve map | Same five keys in `arch/windows.json` |
| Part record | Codename, alias, folder, contents, status | Same five fields per part |
| Alias-resolve map | Exactly the ladder keys, each pointing at one real part | Verified by the gate on every run |
| Provenance field | Proposed (kind, source, evidence path) but not yet added | Still absent from the live registry; do not claim it exists |
| Contents strings | Verified numbers at the time of writing | Snapshot-era numbers; see the per-seat sections below |

The snapshot research is explicit about why the schema is rigid:
the launcher script, the typed mirror in `arch/brand.ts`, the
generated `window.json` files, and the gate all read the same shape.
A field added in a hurry without updating every reader produces a
file that parses but means something different, which fails silently
and is therefore worse than a parse error. That reasoning still
holds for the live tree.

## Alias ladder and resolution, distilled

The ladder is unchanged between the snapshot research and the live
registry. It is an edition ladder from lightest to heaviest surface.

| Alias | Live part | Resolution note |
|---|---|---|
| Lite | Zingma | Seat for the Qoder Quest/agents window lineage |
| Plus | Sonar | Reserved seat for the reverse-engineered DeepSeek Harness (DSH) |
| Pro | Codeix | OpenAI Codex surface; its integrated browser is named Chromix |
| Studio | Onyx | Deep editor workspace |
| Max | Ingot | Largest-tree label by size; explicitly not a "main part" role |
| Ultra | Zenix | Native Claude Desktop seat |
| `#` (display) | GSX-CLI | Alias is `null` in the registry; the alias seat is retired |
| Retired | (`Core`) | Retired label; maps to no part |

Resolution rules carried from the snapshot research and confirmed
in the live launcher script `launcher/launch.ps1`:

1. A codename match is tried first, case-insensitively.
2. An unmatched argument resolves through `aliasResolve`.
3. An unknown argument prints the known list and exits non-zero;
   it never falls through to a default part.
4. Aliases are never folder names, window titles, or file names.
   Changing an alias is a data edit; changing a codename moves
   folders and is therefore expensive.

## Provenance model, distilled

Snapshot research sections 14-15 define five provenance labels.
Each part carries exactly one label, and the label decides which
handling rules apply. The labels remain the research model; the
live registry expresses provenance in prose inside `contents`
strings rather than in a dedicated field.

| Label | Meaning in the snapshot research | Handling consequence |
|---|---|---|
| RE | Bytes extracted from a shipped vendor artifact | Evidence directory, reversible literal patches only, never described as official |
| FORK | Source tree with stated upstream lineage | Manifest or lockfile evidence; toolchain recorded; no extraction claim |
| PKG | Official vendor package, inventoried, not modified | Identity and hashes; no extraction, no re-signing |
| NATIVE | Official application used as-is on this host | No rebranding by default; profile isolation; licence caution |
| UNKNOWN | Artifact not yet identified | Recorded search required; never a euphemism for not looking |

Snapshot-era label assignments, with live corrections applied:

| Part | Snapshot-era label | Live standing |
|---|---|---|
| Ingot | FORK (ZCode lineage) | Fork lineage still the recorded provenance; live shape below |
| Onyx (snapshot: Aster) | RE (Qoder desktop build) | Built application plus `SOURCE/` coexist live; see the Onyx section |
| Chromix | FORK (Zephium browser) | No longer a separate part; name for Codeix's integrated browser |
| Codeix | PKG (official Codex packages) | Packages now live inside `layout/` at top level; see below |
| GSX-CLI | FORK (opencode, plus a MiMoCode source drop) | Full workspace tree live; top level listed below |
| Zingma | RE (Qoder agents window split) | `SOURCE/` plus `window.json` live |
| Sonar | UNKNOWN, then planned RE (DSH) | Live shape is `merger/` plus `window.json`; registry status still reads `empty` |
| Zenix | NATIVE (Claude Desktop) | `SOURCE/` plus `window.json` live |

## Per-part research, aligned to the live seat pages

Each subsection follows the same order: snapshot-era research
distilled, then the live shape, then the correction this pass
applies, then the seat page that owns the live detail.

### Ingot — alias Max

Snapshot-era research (sections 17 and 33-34): Ingot is the monorepo
fork in the ZCode lineage and the largest tree in the workspace.
Its alias reason states size, not importance, and the research
insists Ingot is not the main part. The recorded start entry is the
package manager's desktop development command run inside the part
folder, guarded by a missing-manifest check that fails loudly.
Known risks recorded at the time were package-manager symlinks
breaking on a tree move, many spawned processes, and port clashes;
the mitigation was to record warnings and stop the process.

| Fact | Live value |
|---|---|
| Live top-level entries | 48 |
| Live shape | Monorepo directories, pnpm workspace files, governance documents |
| Start guard | `scripts/rebrand/check-ingot-contract.mjs` (26 checks, passing live) |
| Seat page | `seats/ingot.md` |

Correction applied: older prose quotes a snapshot-era recursive
file count and size for this seat. This page asserts only the live
top-level count; recursive totals are not restated as current.

### Onyx — alias Studio

Snapshot-era research (sections 16 and 35-38, written under the
then-planned codename Aster): the editor seat derived from a
reverse-engineered Qoder desktop build, with identity edits limited
to product-name literals, a recorded patch log (file, offset, old
and new literals, hashes before and after), syntax checks, and
relaunches. The research records a hard limit: no C++ or Chromium
source exists for that host, so the JavaScript resource layer is
the only modifiable surface. The planned Onyx-to-Aster rename is
detailed in snapshot sections 21-23 and the scripts annex; it is
not the live state.

| Fact | Live value |
|---|---|
| Live top-level entries | 26 |
| Live shape | Built application (`Onyx.exe`, Chromium packs and libraries) plus a `SOURCE/` tree |
| Start guard | `scripts/rebrand/check-onyx.mjs` (14 checks, passing live) |
| Seat page | `seats/onyx.md` |

Correction applied: older prose describes this seat as source-only.
The live listing shows a built application and a source tree
coexisting. Neither half may be dropped from the description.

### Codeix — alias Pro (and the Chromix name)

Snapshot-era research (sections 17-18 and 40, with Chromix treated
as its own fork in sections 17 and 39): Codeix holds two official
OpenAI Codex packages plus a toggle whose semantics were unknown,
handled with the lightest possible contact — inventory identity
and hashes, execute nothing. Chromix was researched at the time as
a separate browser fork with its own workspace.

| Fact | Live value |
|---|---|
| Live top-level entries | 2 (`layout/` plus `window.json`) |
| Live shape | The two MSIX packages sit inside `layout/`, not at the seat top level |
| Chromix standing | Name for Codeix's integrated browser; no `windows/chromix` folder exists |
| Seat page | `seats/codeix.md` |

Correction applied: older prose presents MSIX packages at the top
level and, in the oldest layer, Chromix as a separate seat. Both
are superseded by the live listing and the live registry note.

### GSX-CLI — alias retired (`#`)

Snapshot-era research (sections 17 and 41): GSX-CLI is the opencode
workspace fork with an additional MiMoCode source drop from Xiaomi.
The plan deliberately did not install dependencies, because
installation would mutate a folder whose build status had no gate
yet. The expected entry was a bun run once dependencies existed,
documented rather than executed.

| Fact | Live value |
|---|---|
| Live top-level entries | 19 |
| Live shape | Full agent workspace tree (configuration folders, scripts, examples, mods, plugins) |
| Alias standing | `null` in the registry; rendered as `#`; the retired `Core` label also maps to no part |
| Seat page | `seats/gsx-cli.md` |

Correction applied: older prose lists top-level entries from the
snapshot era. This page asserts the live top-level count and shape
only, and invents no entry point the live tree does not show.

### Zingma — alias Lite

Snapshot-era research (sections 16 and 42-45): Zingma is the split
of the Qoder agents (Quest) window out of the same vendor artifact
as the editor build. The research treats the window's independence
as a hypothesis to test — map its service dependencies, stub one
service at a time, re-render after each stub, and enumerate every
stub — rather than assuming a clean split. The name derives from
the upstream codename Lingma by replacing the leading letter, per
the operator's recorded rule.

| Fact | Live value |
|---|---|
| Live top-level entries | 2 (`SOURCE/` plus `window.json`) |
| Live shape | Extracted window tree under `SOURCE/` |
| Seat page | `seats/zingma.md` |

### Sonar — alias Plus

Snapshot-era research (sections 19 and 46-48): Sonar is reserved
for the reverse-engineered DeepSeek Harness. The official package
is explicitly not the target. Because the artifact class was
unknown (installer, package, container, desktop application, or web
surface), the plan's first phase was a recorded discovery search
with classification criteria and stop conditions, keeping the
UNKNOWN label until a search produced a result. Guessing an
extraction procedure before classification would have been fiction.

| Fact | Live value |
|---|---|
| Live top-level entries | 2 (`merger/` plus `window.json`) |
| Registry status string | `empty` (snapshot-era registry wording; see correction) |
| Related parked work | The effort-slider plugin at `slider/effort/` belongs to this seat lineage; Sonar integration and the Zenix port are parked by decision, not in progress |
| Seat page | `seats/sonar.md` |

Correction applied: older prose calls this seat empty, meaning
only `window.json` on disk. The live folder contains `merger/` as
well. The registry status string and the live folder shape are
stated separately on the seat page so neither is silently rewritten.

### Zenix — alias Ultra

Snapshot-era research (sections 18 and 49-51): Zenix is the native
Claude Desktop seat, labelled NATIVE, used as-is with no rebranding
by default. The setup plan copies the payload, hashes every copied
file, launches with an isolated profile where supported, and
records whether sign-in was required without recording credential
material. If copying were refused on licence grounds, the recorded
fallback was an in-place launcher entry, with the mode stated in
the registry contents line.

| Fact | Live value |
|---|---|
| Live top-level entries | 2 (`SOURCE/` plus `window.json`) |
| Live shape | Extracted Claude Desktop material under `SOURCE/` |
| Parked work | The effort-slider port to this seat is parked by decision |
| Seat page | `seats/zenix.md` |

### Merger and vs-ext — utility folders

The snapshot research predates these folders as named seats. The
live tree carries both as single-file utility folders with no
registry entry and no alias.

| Folder | Live top level | Standing |
|---|---|---|
| `windows/merger/` | 1 entry (`windows.lnk`) | Merged-window utility shortcut |
| `windows/vs-ext/` | 1 entry (a single Anthropic Claude Code `.vsix` payload) | Extension payload holder |

Correction applied: older summaries sometimes fold these two
folders into the registry part count. Live, they are folders under
`windows/` without registry parts, which is why the workspace has
nine folders and seven registry parts.

## Skills and payload research, distilled

Snapshot research sections 52-56 cover the former bundled payload
tree: a skills inventory with a provenance document as the only
authority on which files may be rebranded, narrow rebrand rules
(product-name tokens in prose only; datasets, fixtures, and
platform adapters excluded because renaming them would falsify
examples or break loaders), and manifest discipline (every folder
carries a readme and a JSON-lines manifest; an empty manifest is a
valid record that a folder is intentionally empty).

Live standing, re-read during the 2026-12-29 pass:

| Fact | Live value |
|---|---|
| `payloads/` top level | 10 category directories plus `CONFLICT.md` and `README.md` (12 entries) |
| Categories | `agents`, `commands`, `extras`, `hooks`, `loops`, `mcps`, `mods`, `plugins`, `settings`, `skills` |
| `payloads/skills/` listing | Past 120 entries by truncated directory read; a full untruncated listing in this pass (Python `Path.iterdir()`) returned 1,856 top-level entries (954 directories and 902 files) |
| Former bundled seat | Gone from the live top level; mentioned in older prose only as history |

Rule carried forward: payload totals are asserted only with the
listing method named. A truncated read that stops past 120 entries
supports no total, and this page asserts none from such a read.

## Reverse-engineering methodology and phases, distilled

Snapshot sections 57-58 define the evidence method still used by
the seat pages: route by artifact type (Electron/asar to JavaScript
analysis, archive to member inventory, MSIX/AppX to package
identity, managed assembly to metadata, native binary to layout and
string evidence, web surface to a re-scope decision); never claim
decompilation without naming the tool; extract conservatively
without overwriting prior evidence; label every finding as
observation, inference, or unknown; and record patches with file,
offset, old and new literals, and hashes before and after.

Snapshot sections 59-63 define five phases — baseline, launcher
shell, parts wiring, the three reserved seats, then rebrand,
bundle, and documentation — each ending with the consistency gate.
Snapshot section 64 closes with verification commands, recorded
risks (handle locks, vendor updates invalidating offsets,
restructure path breakage, stale generated files), and open
questions. Those phases are the historical plan shape; the live
workspace state is the seat pages plus the gate, not this section
quoted as a current task list.

## Alignment table: snapshot sections to live pages

| Snapshot research | Live home in this documentation set |
|---|---|
| Sections 2-9 (context and session history) | This page (history distilled); scripts annex for dates |
| Sections 10-15 (registry, gate, ladder, provenance) | `README.md` in this category; this page |
| Sections 16-20 (lineages and evidence layout) | Per-seat sections above |
| Sections 21-23 (planned Aster rename) | Scripts annex (recorded plan; not adopted live) |
| Sections 24-32 (launcher and gate detail) | `../launcher/README.md`; scripts annex for gate evolution |
| Sections 33-51 (per-part research) | Per-seat sections above and `seats/*.md` |
| Sections 52-56 (skills and bundle) | Skills section above; `../payloads-and-skills/README.md` |
| Sections 57-64 (methodology, phases, risks) | This page; `../planning/plan-record-detail.md` for the grind rows |

## Verification

| Check | Command (run from the `code/` directory) |
|---|---|
| Registry and alias contract | `node scripts/rebrand/check-consistency.mjs` |
| Onyx seat facts | `node scripts/rebrand/check-onyx.mjs` |
| Ingot seat facts | `node scripts/rebrand/check-ingot-contract.mjs` |
| Live seat shapes | Re-list `windows/<seat>/` and compare top-level counts |

A claim in this annex is current only if one of these checks, or a
fresh live listing recorded with its date, supports it.
