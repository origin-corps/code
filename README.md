<div align="center">
  <img src="docs/assets/CF.jpg" alt="CodeFusion" width="200" />

  # CodeFusion

  **The Windows launcher workspace of the Fusion superproject.**

  One launcher, one registry, nine folders, seven registry parts - every part addressed by codename,
  every alias resolved to exactly one part, and the registry, layouts, launcher, and folders
  checked by a 13-point gate. Counts in this document are verified against the live tree (2026-12-29) with the gate

  command below.

  <p>
    <a href="#-table-of-contents"><b>TOC</b></a> •
    <a href="#-vision"><b>Vision</b></a> •
    <a href="#-the-problem"><b>Problem</b></a> •
    <a href="#-what-codefusion-is"><b>CodeFusion</b></a> •
    <a href="#-the-launcher-desktop"><b>Launcher</b></a> •
    <a href="#-the-naming-authority"><b>Naming</b></a> •
    <a href="#-the-seats"><b>Seats</b></a> •
    <a href="#-payloads"><b>Payloads</b></a> •
    <a href="#-scripts-and-the-gate"><b>Gate</b></a> •
    <a href="#-provenance"><b>Provenance</b></a> •
    <a href="#-catalogs--inventories"><b>Catalogs</b></a>
  </p>

  [![Registry](https://img.shields.io/badge/parts-7-8b5cf6?style=flat-square)](arch/windows.json)
  [![Seats](https://img.shields.io/badge/folders-9-f59e0b?style=flat-square)](windows/)
  [![Payloads](https://img.shields.io/badge/skill%20dirs-954-22c55e?style=flat-square)](payloads/skills/)
  [![Gate](https://img.shields.io/badge/consistency-13%2F13-16a34a?style=flat-square)](scripts/rebrand/check-consistency.mjs)
  [![Submodule](https://img.shields.io/badge/pin-3213e9dc7-0ea5e9?style=flat-square)](https://github.com/origin-corps/code)
</div>

---

```powershell
.\launcher\launch.ps1                    # list parts + aliases
.\launcher\launch.ps1 studio             # alias -> Onyx, starts Onyx.exe
.\launcher\launch.ps1 max                # alias -> Ingot, runs pnpm dev:desktop
node scripts/rebrand/check-consistency.mjs   # 13/13 gate
node scripts/rebrand/check-onyx.mjs          # Onyx built-app + source smoke check (14 checks)
node scripts/rebrand/check-ingot-contract.mjs # Ingot launch-contract validation (26 checks)
node --test scripts/rebrand/check-onyx.test.mjs scripts/rebrand/check-ingot-contract.test.mjs
node scripts/rebrand/sync-window-json.mjs  # regenerate derived window.json files
```

---

> **Status:** experimental. The launcher is the shell; the seats are the product surfaces.
> **For users and contributors:** run the launcher commands and the consistency gate below;
> counts were last verified against the live tree on 2026-12-29 (gate 13/13; Ingot contract
> 26/26; Onyx check 14/14).

---

## 📋 Table of Contents

- [Vision](#-vision)
- [The Problem](#-the-problem)
- [What CodeFusion is](#-what-codefusion-is)
- [The Launcher Desktop](#-the-launcher-desktop)
- [The Naming Authority](#-the-naming-authority)
- [The Seats](#-the-seats)
- [Payloads](#-payloads)
- [Scripts and the Gate](#-scripts-and-the-gate)
- [Git Workflow](#-git-workflow)
- [Provenance](#-provenance)
- [Roadmap](#-roadmap)
- [FAQ](#-faq)
- [Glossary](#-glossary)
- [Catalogs & Inventories](#-catalogs--inventories)
- [Honest Flags](#-honest-flags)
- [Contributing](#-contributing)
- [References](#-references)
- [License](#-license)
- [Changelog](#-changelog)

---

## 🎯 Vision

One desktop shell that hosts every AI surface the Fusion superproject needs, under one registry
and one naming authority:

- **A launcher with no product logic.** It reads `arch/windows.json`, resolves an alias, and
  starts the two seats that have an entry point. Nothing more.
- **A registry as the single source of truth.** Codename, alias, folder, contents, status —
  one JSON file; per-seat `window.json` files are regenerated from it by the sync script, and
  the launcher's two cards are checked against it by the gate.
- **A naming authority that separates decided from undecided.** `BRAND.md` says what is fixed
  (aliases, ladder, provenance-as-fact) and refuses to invent what is not (roles).
- **Payloads that ship with the launcher**, cataloged file-by-file with full sha256 manifests,
  so a checkout never looks broken. Seat shapes are stated from live listings, including where
  a registry status string and the live folder differ.
- **A gate that catches drift.** 13 checks: registry ↔ layouts ↔ launcher title, manifest, and
  cards ↔ tracked folders. A red gate stops the step.

### Why?

- **Cold-start truth.** A new reader reconstructs the product from the registry alone.
- **No alias drift.** One alias per part; a repeated spelling is a documentation defect (D-29).
- **Provenance is a fact, not a name.** Zephium, opencode, OpenAI Codex, Qoder, DeepSeek and
  Claude describe where a tree came from — never what a part is called.
- **The seat folders stay honest.** Registry status is `present` or `empty` as recorded in
  `arch/windows.json`; live folder shapes are listed separately and never invented.

---

## 🔥 The Problem

1. **The renamed exe that documents don't follow.** The launcher once looked for
   `CodeFusion.exe` while the disk carried `Onyx.exe` — the launch failed with exit 1 and the
   docs described a file that did not exist. The fix (review-tracking D3) renamed the
   documentation to match the disk, and the 2026-11-14 drift sweep re-pointed the last four
   script references.
2. **The junction that wasn't.** `windows/onyx` was once a junction to `windows/obsidian`;
   today it is a real folder (verified: not a reparse point), and the registry's junction note
   is the stale line pending cleanup.
3. **The seat that pretends to be main.** Ingot is the monorepo tree — and
   BRAND.md's rule is explicit: size says size, **Ingot is not the main part**. Roles are not
   assigned; the alias registry is.

The launcher solves these by refusing to invent: it lists what the registry says, starts what
actually exists, and fails loud with the exact path when something is missing.

---

## 📦 What CodeFusion is

CodeFusion is the `code/` submodule of the Fusion superproject: the Windows launcher workspace
holding the Launcher Desktop, the component registry, nine seat folders, the payload catalog
and the rebrand tooling.

| Piece | Path | Job |
|---|---|---|
| Launcher Desktop | `launcher/` | index.html + launch.ps1 + window.json + README.md (4 files) — "Launcher" window |
| Registry | `arch/windows.json` | codename, alias, folder, contents, status per part |
| Typed mirror | `arch/brand.ts` | `findPart()` / `findPartByAlias()` / `resolvePart()` |
| Layouts | `arch/layouts.json` | in-app layout picker: Lite..Ultra + GSX-CLI |
| Seats | `windows/<codename>/` | nine folders, seven registry parts, two utility folders |
| Payloads | `payloads/` | ten categories (agents, commands, extras, hooks, loops, mcps, mods, plugins, settings, skills) plus `CONFLICT.md` and `README.md` |
| Tooling | `scripts/rebrand/` | rename, sync, consistency and seat guards (12 files) |
| Naming | `BRAND.md` | what is decided and what is not |
| Notices | `THIRD_PARTY_NOTICES.md` | vendored components + takedown URL |

The product name is **CodeFusion**; the launcher's window title is **Launcher**; the seats are
addressed by codename. The workspace is pinned in the superproject at `3213e9dc7` (verified by
`git submodule status` from the superproject root on 2026-12-29) and tracks `main`.

## 🚀 The Launcher Desktop

The launcher is the smallest honest surface: it lists the registry, resolves an alias, starts
the two seats with an entry point, and fails loud. The walkthrough follows `launch.ps1`.

### The flow (launcher/launch.ps1, 68 lines)

```powershell
param([Parameter(Position = 0)][string]$Part)          # "onyx" or "studio"
$root = Split-Path -Parent $PSScriptRoot
$registry = Get-Content (Join-Path $root "arch\windows.json") -Raw | ConvertFrom-Json
```

1. **No argument → list.** Prints CODENAME / ALIAS / FOLDER / STATUS / CONTENTS for all seven
   registry parts, then the ladder order and the retired aliases.
2. **Codename path.** `$_.codename -ieq $Part` — case-insensitive match.
3. **Alias path.** Unmatched argument resolves through `aliasResolve` in the registry
   ("studio" → "Onyx"); the script prints the resolution line.
4. **Start or report.** Ingot runs `pnpm dev:desktop` from its folder; Onyx starts `Onyx.exe`
   with its folder as working directory. Every other codename reports contents + status, exit 0.
5. **Fail loud.** Unknown part or alias → the known list, exit 1; missing exe → the exact path,
   exit 1.

### The registry schema (arch/windows.json)

| Field | Meaning |
|---|---|
| `updatedAt` | 2026-11-12 |
| `naming.ladder` | Lite, Plus, Pro, Studio, Max, Ultra |
| `naming.retiredAliases` | Core (`#` maps to no part) |
| `parts[].codename` | the part's identity — case-insensitive address |
| `parts[].alias` | one alias per part; `null` for the retired seat |
| `parts[].folder` | `windows/<codename>` |
| `parts[].contents` | the verified contents string in the launcher list |
| `parts[].status` | present / empty |
| `launcher` | name, windowTitle, folder, role, status, choices |
| `aliasResolve` | alias → codename, each spelling listed exactly once (D-29) |

Per-seat `window.json` files are **derived** — regenerated from the registry by
`node scripts/rebrand/sync-window-json.mjs` (live on disk today in the codeix, ingot, onyx,
sonar, zenix, and zingma folders; the local-only gsx-cli folder carries none). The 13-check gate
verifies the launcher manifest choices, not a per-seat `window.json` comparison; the Ingot and
Onyx seat guards do compare their seat's `window.json` against the registry.
`arch/brand.ts` is the typed mirror: `PartRecord`, `LAUNCHER`, `ALIAS_LADDER`, `PARTS`,
`ALIASES`, `findPart()`, `findPartByAlias()`, `resolvePart()`.

### The launcher window (index.html)

The launcher asks one question — Editor window or Fusion window — and the layout picker inside
the merged window offers Lite..Ultra + GSX-CLI (`arch/layouts.json`, seven layouts). The page
carries exactly 2 cards (Editor window, Fusion window), checked one-to-one against the registry
choices by the gate. The layout host recorded in `arch/layouts.json` is `vscode-oss` at
`windows/onyx/SOURCE/vscode-main` (host version 1.147.0 in that file); the live Onyx seat is a
built application plus that `SOURCE/` tree (see the Onyx seat below).

---

## 🪪 The naming authority

`BRAND.md` separates decided from not-decided — and refuses to invent the second kind:

**Decided:** the launcher's name is **Launcher Desktop**, window title **Launcher**. Parts are
addressed by their folder codename. The alias ladder is decided:
**Lite → Plus → Pro → Studio → Max → Ultra**, lightest to heaviest. Aliases:

| Alias | Part | Why this alias |
|---|---|---|
| **#** | GSX-CLI | terminal layer — the smallest surface; alias seat retired |
| **Lite** | Zingma | Qoder's native Quest/agents window seat |
| **Plus** | Sonar | the reverse-engineered DeepSeek Harness (DSH) seat |
| **Pro** | Codeix | the Codex coding surface (its integrated browser is Chromix) |
| **Studio** | Onyx | deep editor workspace |
| **Max** | Ingot | largest-tree label — says size, not "main" |
| **Ultra** | Zenix | native Claude Desktop seat |

**Not decided:** roles. No part is labelled main/editor/browser; **Ingot is not the main
part**. The old names (`Magnus`, `Prism`, `Titanium`, `Maxxi`, `Aether`, `CodeFusion Max`) were
dropped and are not coming back. `Core` is retired (`#`) and maps to no part.

**Rules:**
- A part is its codename — case-insensitive; `resolvePart()` accepts codename or alias.
- One alias per part, six live aliases (Lite, Plus, Pro, Studio, Max, Ultra); `#` means the alias seat is retired.
- Provenance is a fact, not a name (Zephium/opencode/Codex/Qoder/DeepSeek/Claude).
- The fork of a part may be stated as fact — that is provenance, not naming.
- The `CodeFusion.exe` name is gone: Onyx's executable is `Onyx.exe` (review-tracking D3).
  The live Onyx seat is a built application plus a `SOURCE/` tree — not source-only.
- The fork naming (CodeFusion, Transformers-Fusion) survives as product vocabulary; the
  folders and repos carry no suffix (D-24, D-29).

## 🪑 The seats

Nine folders, seven registry parts, two utility trees. The deep-dive carries each part's
registry entry, contents, provenance and its launcher-facing facts.

### Ingot — alias Max

| Fact | Value |
|---|---|
| Folder | `windows/ingot` |
| Status | present (registry) |
| Live top level | 48 entries: monorepo directories (`apps/`, `packages/`, `config/`, `docs/`, `scripts/`, `specs/`), pnpm workspace files, governance documents, and `window.json` |
| Contents | ZCode (Zhipu) source monorepo — package `code-fusion` 3.17.0 (verified in its `package.json`), `@origin-ai/cf-*` packages, `apps/cli` (`cf-cli` 0.17.0). Recursive file totals in older prose are snapshot-era registry wording, not a live count |
| Alias logic | Max — largest-tree label; size says size, **not** "main" |
| Entry point | `pnpm dev:desktop` (from package.json) |
| Launcher job | starts from its folder; missing package.json → loud exit 1 |

Ingot is the ZCode source the workspace's `@origin-ai/cf-*` tooling came from. It is the
biggest tree and holds no special role: BRAND.md's rule is that no part is main. Its own docs
(`windows/ingot/AGENTS.md`, `BRAND_GUIDELINES.md`, `CONTEXT.md`, `DESIGN.md`) are Ingot's
internal docs and stay read-only to this project.

### Onyx — alias Studio

| Fact | Value |
|---|---|
| Folder | `windows/onyx` (a real folder — verified: not a reparse point) |
| Status | present |
| Live top level | 26 entries: built application (`Onyx.exe`, Chromium packs/libraries, `locales/`, `resources/`, `tools/`) plus `SOURCE/` and `window.json` — built app plus source, not source-only |
| Contents | `SOURCE/vscode-main` holds the VS Code OSS 1.147.0 source tree recorded as the layout host in `arch/layouts.json`; the built application coexists at the seat top level |
| History | the older RE'd Qoder desktop build line is retired — what we wanted from Qoder is Zingma |
| Executable | `Onyx.exe` (+ `unins000.exe`), present on disk and guarded by `check-onyx.mjs` |
| Entry point | `Onyx.exe`, started with its folder as working directory |
| Registry note | the junction note (`physicalFolder: windows/obsidian`) is stale — cleanup pending |

Onyx is the deep editor workspace. The VS Code OSS source under `SOURCE/` is the layout host
(`layouts.json` host: `vscode-oss` 1.147.0) for the in-app layout picker, and the built
application (`Onyx.exe` with its Chromium payload set) sits beside it at the top level. The
launcher starts the exe, and the docs now agree on the name.

### Codeix — alias Pro

| Fact | Value |
|---|---|
| Folder | `windows/codeix` |
| Status | present |
| Live top level | 2 entries only: `layout/` plus `window.json` |
| Contents | two OpenAI Codex MSIX packages inside `layout/` (`ui-old` 26.707.3748.0, `ui-new` 26.1021.3705.0, versions as recorded in `arch/layouts.json`) plus a `.gitkeep` — the MSIX packages are not at the seat top level |
| Browser | its integrated browser is called **Chromix** — there is no separate `windows/chromix` tree and Chromix is not a registry part |
| Installers | stay local (git-ignored) |

Codeix is the Codex coding surface. The MSIX packages are vendor binaries inside `layout/`,
inventoried and attributed in `THIRD_PARTY_NOTICES.md`. Chromix is a name for Codeix's
integrated browser, not a part.

### GSX-CLI — alias seat retired (#)

| Fact | Value |
|---|---|
| Folder | `windows/gsx-cli` |
| Status | present (registry; the gate script treats this folder as local-only) |
| Live top level | 19 entries: configuration folders (`.claude/`, `.github/`, `.vscode/`), `Script/`, `examples/`, `mods/`, `plugins/`, `scripts/`, and top-level documents — a full agent workspace tree |
| Contents | opencode/MiMoCode lineage workspace (Xiaomi source drop recorded in the registry contents string, whose snapshot-era file count is not restated as a live total) |
| Alias | none — the alias seat is retired (`#`); `Core` is retired and maps to no part |

GSX-CLI is the terminal layer, the smallest surface. It holds no alias by decision; the gate
still checks its folder, contents and status like every seat.

### Zingma — alias Lite

| Fact | Value |
|---|---|
| Folder | `windows/zingma` |
| Status | present |
| Live top level | 2 entries: `SOURCE/` plus `window.json` |
| Contents | Qoder 1.18.0 native Quest/agents window (upstream codename Lingma; version as recorded in `arch/layouts.json`); `SOURCE/` holds the extracted raw and beautified trees |
| Alias logic | Lite — the seat below all others on the ladder |

Zingma is what the project actually wanted from Qoder: the native Quest/agents window,
extracted raw and beautified under `SOURCE/`.

### Sonar — alias Plus (empty seat)

| Fact | Value |
|---|---|
| Folder | `windows/sonar` | 
| Status | **empty** — only `window.json` |
| Contents | seat for the reverse-engineered DeepSeek Harness (DSH) |
| Payload | `code/slider/effort` = `dsh-claude-effort-slider` v0.9.4 (MIT) — the DSH plugin, 6-stop Low→Ultracode, 38/38 tests (D-25) |

Sonar is the DSH seat: empty today, planned payload documented, plugin vendored under
`code/slider/effort` and attributed. The gate treats an empty seat as valid — check 2 accepts
"exists or explicitly empty".

### Zenix — alias Ultra

| Fact | Value |
|---|---|
| Folder | `windows/zenix` |
| Status | present |
| Contents | native Claude Desktop 5.1231.2 — `SOURCE/` with `app.asar` + `ion-dist.asar` + claude-vm VHDX; 11,874 files / 940 MB |
| History | was `Zenix-CC` — the `CC` suffix removed by D-29 (product, folder, registry, docs) |
| Parked port | the effort-slider port is parked in two shapes (D-25): A = DOM-inject into the composer (needs `ion-dist.asar` repack); B = native rebuild wired into the layout system |

Zenix is the native Claude Desktop seat, outside the ladder's role logic. The Claude Desktop
source is extracted under `SOURCE/`; the port stays parked until the operator un-parks it.

### The utility trees (not registry parts)

| Folder | What it is |
|---|---|
| `windows/merger/` | merged window utility — the layout picker lives here (`windows.lnk`) |
| `windows/vs-ext/` | VS Code extension utility tree |

Nine folders, seven parts: the two utility trees carry no registry entry and no alias; they
are product surfaces without being seats. The "seven parts" count is the decided state
(BRAND.md + registry agree), not a stale row.

### How the seats relate to the ladder

Lite → Plus → Pro → Studio → Max → Ultra maps lightest to heaviest surface: Zingma (a single
extracted window) → Sonar (a planned harness seat) → Codeix (vendor packages + toggle) → Onyx
(the editor workspace) → Ingot (the monorepo) → Zenix (the native desktop). The alias is an
edition label, not a role; the registry is the only thing that maps alias to part.

## 🎒 Payloads

The payload catalog ships with the launcher instead of living in a seat folder. Counts below
are computed from the live tree:

| Folder | Live count | Contents |
|---|---|---|
| `payloads/skills` | **954 directories / 6,959 files** | bundled skills + `ADDED-SKILLS.md` + `manifest.jsonl` (per-file sha256) |
| `payloads/extras` | 4 zips | ai-website-cloner-template-master (943,096 B, `af5a3cfdc92a5451`), anthropic-fonts-main (1,780,621 B, `995ae44ebffa3230`), deepseek-stack-main (49,499 B, `94b3f5f483b93d96`), hallmark-main (61,375,608 B, `7257adce3c3f828f`) |
| `payloads/agents` | populated | agent prompt packs with a manifest |
| `payloads/plugins` | populated | plugin payloads with a manifest |
| `payloads/bundled` | **gone** | the former seat no longer exists on disk — docs pending refresh |

The `inbuilt/bundle` → `payloads` rename (2026-11-01) moved the catalog to the top level; the
29 `ds-*` skills + hallmark additions came from `deepseek-stack-main` + `hallmark-main` with
provenance in `ADDED-SKILLS.md`. The live tree has grown far past those first counts (79 dirs /
659 files) — the 954/6,959 numbers above are today's, and the payloads README + arch README
rows carry the stale figures pending this round's cleanup.

## 🧰 Scripts and the Gate

### The rebrand tooling (10 production scripts + 2 regression-test files, verified 2026-12-14)

| Script | Job |
|---|---|
| `check-consistency.mjs` | the 13-point gate: registry ↔ folders ↔ launcher ↔ derived files |
| `check-onyx.mjs` | Onyx (Studio) smoke check: configured VS Code OSS source + `Onyx.exe` launch contract |
| `check-onyx.test.mjs` | regression tests for the Onyx smoke check |
| `check-ingot-contract.mjs` | Ingot (ZCode) launch contract: registry entry ↔ seat entry points |
| `check-ingot-contract.test.mjs` | regression tests for the Ingot contract validator (negative paths included) |
| `sync-window-json.mjs` | writes every `window.json` from the registry |
| `fix-sonar-dsh.mjs` | the DSH seat fixes (Sonar) |
| `fix-zenix.mjs` | the Zenix seat fixes |
| `migrate-arch.mjs` | the arch migration (historical; carries a `inbuilt` comment) |
| `rename-parts.mjs` / `rename-parts-2.mjs` / `rename-parts-3.mjs` | the rename sweeps (historical) |

### The 13-point consistency gate

| # | Check | What it catches |
|---|---|---|
| 1 | `arch/windows.json` parses | registry corruption |
| 2 | every part folder exists (or is explicitly empty) | seat pointing at a missing tree |
| 3 | every alias resolves to exactly one part | alias drift |
| 4 | every assigned alias is on the ladder | ladder drift |
| 5 | layout mapping agrees with the registry | launcher card ↔ registry mismatch |
| 6 | launcher cards ↔ registry one-to-one | missing or extra cards |
| 7 | `window.json` files are derived, not hand-edited | manual drift of derived files |
| 8–13 | folder-level facts (contents, status, exe) | seat-level drift |

Run: `node scripts/rebrand/check-consistency.mjs` → **13/13 checks passed** (EXIT=0,
re-verified 2026-12-06: 13/13 checks passed).

### The Onyx smoke check

Run: `node scripts/rebrand/check-onyx.mjs`

The check reads `arch/windows.json` and `arch/layouts.json`, then verifies the configured
VS Code OSS host (`windows/onyx/SOURCE/vscode-main`), the `Onyx.exe` executable and the
launcher's start-with-seat-folder contract. It reports a missing source tree separately from a
missing executable, and only stats the vendored `SOURCE/` tree — it never reads or rewrites it.
Because `SOURCE/` and `Onyx.exe` are git-ignored, run the command on a populated Onyx seat.
The logic is covered by `node --test scripts/rebrand/check-onyx.test.mjs`.

### The Ingot launch contract

The Ingot seat (`windows/ingot`, alias Max) is the vendored ZCode monorepo. The launcher only
starts it through `windows/ingot/package.json` → `pnpm dev:desktop`, so the contract is checked
read-only by `check-ingot-contract.mjs` (it never edits, builds, copies or reformats the
vendor source):

| Entry point | Expected | Checked |
|---|---|---|
| registry | Ingot / Max / `windows/ingot` / present, `aliasResolve.Max = Ingot` | `arch/windows.json`, `windows/ingot/window.json` |
| `code-fusion` | root package name; `engines.node` + `.nvmrc` | `windows/ingot/package.json` |
| `dev:desktop` | → `dev:desktop:prod` → `node scripts/dev-desktop-env.mjs production` | script chain, `scripts/dev-desktop-env.mjs` |
| `@origin-ai/cf-*` | every `packages/*` manifest; `@origin-ai/cf-desktop` has `dev:runtime` | `packages/*/package.json`, `pnpm-workspace.yaml` |
| `cf-cli` | `apps/cli` is `cf-cli`; `apps/cli/packages/cli` is `@origin-ai/cf-cli`, bin `cf` → `./dist/cf.cjs`, source `src/main.ts` | the two `package.json` files |

Run:

```powershell
node scripts/rebrand/check-ingot-contract.mjs          # 26/26 checks passed
node --test scripts/rebrand/check-ingot-contract.test.mjs   # 5 tests, 5 pass
```

A missing or renamed entry point prints a named `FAIL` line with the exact path and expected
value (and a hint), then exits 1. The same guard runs in
`.github/workflows/codefusion-guardrails.yml`, and `launch.ps1 max` now checks for the
`dev:desktop` script and `pnpm` before starting instead of failing silently.

### Git workflow

The `code` submodule tracks `main`; the checkout's remote is
`https://github.com/origin-corps/code.git`. A component commit lands here first, then is
pinned in the superproject. Backups are untracked; the drift sweep's fixes are documented in
the superproject's TODO-TREE (T14.7).

### The launcher's derived-file discipline

`window.json` per seat and the launcher cards are derived from the registry. The discipline:

1. Edit `arch/windows.json` only.
2. Run `sync-window-json.mjs` to regenerate the derived files.
3. Run the gate; a red check names the drift.
4. Commit registry + derived files together.

Hand-editing a derived file is not forbidden — it is just caught: check 7 compares the derived
files against the registry and fails when they disagree. The fix is always the same: re-run the
sync script.

## 📚 Provenance

`THIRD_PARTY_NOTICES.md` catalogs every vendored component with its upstream and licence, and
names the takedown URL (`https://github.com/origin-corps/code/issues`). The vendored set
includes the payload skills (with `ADDED-SKILLS.md` as the provenance table for the 29 `ds-*`
skills + hallmark), the extras zips, the DSH effort-slider plugin (MIT, v0.9.4, 38/38 tests)
and the seat sources (ZCode/Zhipu, VS Code OSS, OpenAI Codex MSIX, opencode/MiMoCode, Qoder,
Claude Desktop).

The rule: **provenance is a fact, not a name.** A fork may be stated as fact — that is
provenance. Attribution fixes are applied to the vendored copy and to the notices file
together. An upstream author who wants a component removed, re-attributed or updated opens an
issue at the notices URL; the copy and the notices file move together.

## 🛣️ Roadmap

The code workspace's roadmap lives in the superproject's TODO-TREE; the launcher-facing rows:

1. **Done:** the payloads rename, the 29 `ds-*` + hallmark additions, the per-file manifests,
   the D-29 alias cleanup, the 2026-11-14 drift sweep (launch.ps1 → Onyx.exe ×4, arch README
   Onyx row, BRAND.md rules line, THIRD_PARTY_NOTICES URL), the 13/13 gate re-verification.
2. **Pending — this round:** the payloads count refresh (954/6,959 live vs the stale 79/659
   rows in `payloads/README.md`, `arch/README.md`, `PROGRESS.md`) and the windows.json
   junction-note cleanup.
3. **Pending — next rounds:** the Sonar/DSH seat build, the Zenix effort-slider port
   (parked, D-25), the Ingot/Codeix/GSX-CLI deeper catalogs.

A roadmap item is a commitment to evidence. The launcher's part is small by design; the grind
is the seats' own surfaces.

## ❓ FAQ

**Why does the launcher start only two seats?**
Because only two have entry points: Ingot (`pnpm dev:desktop`) and Onyx (`Onyx.exe`). The
others report contents + status — honest about what exists.

**Why is GSX-CLI's alias seat retired?**
The `#` marker means "alias seat retired, maps to no part". GSX-CLI is the terminal layer —
the smallest surface needs no edition label.

**Why "Ingot is not the main part"?**
Because roles are not decided (BRAND.md). Size (3.9 GB) says size. The largest tree is not a
role; the alias Max labels size, and the registry maps it.

**Why does the gate check derived files?**
Because derived files drift: `window.json` and the launcher cards are generated from the
registry, and a hand edit that disagrees with the registry is silent corruption until a reader
hits it. Check 7 makes it loud.

**Why is `payloads/bundled` gone?**
The bundled dot-dirs (`.claude`, `.codex`, `.qoder`, `.zcode`) were empty; the seat was
removed in the tree's growth. The docs still mention it — this round's cleanup row.

**Why keep an exe from a retired build?**
The retired Qoder build's `Onyx.exe` is the only startable editor entry the launcher has. The
VS Code OSS source is the present content and the layout host; the exe is the surface. The
registry says both truths: contents = source, entry = Onyx.exe.

**What is Chromix?**
The browser integrated inside Codeix. Not a part, not a folder, not an alias — a name for
Codeix's integrated browser. There is no `windows/chromix` tree.

**What is the DSH?**
The DeepSeek Harness — Sonar's planned payload. The seat is empty; the plugin
(`dsh-claude-effort-slider` v0.9.4) is vendored under `code/slider/effort` with 38/38 tests
and MIT attribution (D-25). Sonar integration + Zenix port are parked until unparked.

## 📖 Glossary

| Term | Meaning |
|---|---|
| Part / seat | a component surface under `windows/` with one registry entry |
| Codename | the part's identity, case-insensitive |
| Alias | Lite/Plus/Pro/Studio/Max/Ultra — one per part, `#` = retired |
| Ladder | the alias order, lightest to heaviest |
| Registry | `arch/windows.json` — the single source of truth |
| Derived files | `window.json` + launcher cards, generated from the registry |
| Chromix | Codeix's integrated browser — a name, not a part |
| DSH | the DeepSeek Harness — Sonar's planned payload |
| Payloads | skills + extras + agents + plugins with per-file sha256 manifests |
| The gate | `check-consistency.mjs` — 13 checks, red stops the step |
| BRAND.md | the naming authority: decided vs not-decided |
| Provenance | where a tree came from — a fact, never a name |
| Junction | a directory link; `windows/onyx` was one, now a real folder |
| Empty seat | a registry part with status "empty" — valid, not broken |
| Sync script | `sync-window-json.mjs` — regenerates the derived files |

## ⚠️ Honest flags

- The payloads counts in `payloads/README.md`, `arch/README.md` and `PROGRESS.md` say
  **79 dirs / 659 files — stale**; the live tree carries **954 dirs / 6,959 files** (verified
  2026-11-14). The refresh is this round's cleanup row.
- `payloads/bundled` no longer exists; two docs still list it as a seat.
- The windows.json Onyx entry carries a stale junction note (`physicalFolder`:
  `windows/obsidian`); disk says real folder (not a reparse point).
- The `ds-*` + hallmark additions were 183 hallmark files + 29 skill dirs at their landing;
  the tree has grown ~12× since — `ADDED-SKILLS.md` covers the additions' provenance, not the
  whole tree.
- `PROGRESS.md` documents the Code Swing session (the payloads work); it is a session record,
  kept as history, not refreshed as current state.
- The launcher starts exactly two seats. Six report status. That is the honest state, not a
  TODO.
- The gate is 13/13 — re-verified after every doc edit in the 2026-11-14 round.

## 🤝 Contributing

1. Read `BRAND.md` first: what is decided vs not-decided. Do not invent a role or an alias.
2. Edit `arch/windows.json` only; run `sync-window-json.mjs`; run the gate.
3. Never hand-edit a derived file without re-syncing; check 7 catches the drift.
4. Payload additions carry provenance: upstream, licence, and a `ADDED-SKILLS.md` row.
5. Every fix carries command + output + file:line (D-19 strictness standard).
6. One task to 100% before the next (D-16); the gate is green before you move on.

Payload additions live in `payloads/skills/<name>/` with a `SKILL.md`; the manifest is
regenerated per addition. Attribution fixes are applied to the vendored copy and
`THIRD_PARTY_NOTICES.md` together.

## 📚 References

1. `BRAND.md` — the naming authority (decided vs not-decided).
2. `arch/windows.json` — the registry JSON (single source of truth).
3. `arch/brand.ts` — the typed mirror + `resolvePart()`.
4. `arch/layouts.json` — the in-app layout picker registry.
5. `launcher/launch.ps1` — the launcher flow (63 lines)
6. `launcher/index.html` — the launcher cards.
7. `THIRD_PARTY_NOTICES.md` — vendored components + takedown URL.
8. `payloads/skills/ADDED-SKILLS.md` — the additions' provenance table.
9. `payloads/README.md` + per-seat payloads READMEs — layout + how-to-add.
10. `PROGRESS.md` — the Code Swing session record.
11. Fusion superproject README — the cross-repo facts and D-01..D-31.
12. Plan-record grind queue — the ordered task queue (presence-checked; summarized in
    `fusion/docs/telemetry-and-planning/README.md`).

## 📜 License

The `code` workspace carries imported source trees, installers and payloads whose licences are
not automatically granted by the repository. `THIRD_PARTY_NOTICES.md` catalogs them; the
takedown URL is `https://github.com/origin-corps/code/issues`. Attribution fixes move the
copy and the notices file together. When in doubt, ask the maintainer before redistributing.

## 📝 Changelog

**2026-12-06 · Documentation refresh.** Headline notes re-verified against the live tree
(consistency gate 13/13 today); authoring-process notes removed so the document reads as
product documentation for users and contributors. Stale facts named in Honest Flags rather
than silently dropped: payloads count drift, the gone `bundled` seat, the stale junction
note. Next: the engine README refresh and the 512-page publication.

## 📒 The live fact ledger

Every row below is computed from the live tree on 2026-11-14. No claim without a number.

### A. The component registry (parsed from arch/windows.json)
| Codename | Alias | Folder | Status |
|---|---|---|---|
| Ingot | Max | `windows/ingot` | present |
| Onyx | Studio | `windows/onyx` | present |
| Codeix | Pro | `windows/codeix` | present |
| GSX-CLI | (retired #) | `windows/gsx-cli` | present |
| Zingma | Lite | `windows/zingma` | present |
| Sonar | Plus | `windows/sonar` | empty |
| Zenix | Ultra | `windows/zenix` | present |

Registry `updatedAt`: 2026-11-12; ladder: Lite, Plus, Pro, Studio, Max, Ultra; retired aliases: Core.

### B. The layouts registry (parsed from arch/layouts.json)
| Field | Value |
|---|---|
| schema | 1 |
| updatedAt | 2026-11-12 |
| ruling | The Launcher no longer lists every part. It asks one question: open the Editor window, or the Fusion window. Part choice moved inside the app as a lay |
| host | vscode-oss @ `windows/onyx/SOURCE/vscode-main` (1.147.0) |

### C. Top-level document hashes (live)
| Document | Lines | sha256-16 |
|---|---|---|
| `BRAND.md` | 68 | `accfb12bad1a8155` |
| `CONTRIBUTING.md` | 33 | `2e159a3987b65b15` |
| `PROGRESS.md` | 64 | `09c72d6e0d84186a` |
| `THIRD_PARTY_NOTICES.md` | 90 | `2a6d6d9dc8755b5e` |
| `arch/README.md` | 77 | `36d72f990af49695` |
| `arch/windows.json` | 92 | `66c37fb35931933e` |
| `arch/layouts.json` | 100 | `3961afcbe42ad07e` |
| `launcher/README.md` | 41 | `87bfaf53b4466685` |
| `launcher/launch.ps1` | 63 | `5c3b24e18577833b` |
| `launcher/index.html` | 88 | `f53383fece8ba921` |
| `payloads/README.md` | 31 | `6f89bdb6f24b716d` |
| `payloads/CONFLICT.md` | 50 | `aece69a2a28f5918` |

### D. Rebrand tooling (live sizes)
| Script | Bytes |
|---|---|
| `check-consistency.mjs` | 4,337 |
| `fix-sonar-dsh.mjs` | 994 |
| `fix-zenix.mjs` | 1,674 |
| `migrate-arch.mjs` | 2,718 |
| `rename-parts-2.mjs` | 1,535 |
| `rename-parts-3.mjs` | 1,461 |
| `rename-parts.mjs` | 1,467 |
| `sync-window-json.mjs` | 1,458 |

### E. Seat tree sizes (computed by walking each seat)
| Seat folder | Files |
|---|---|
| `windows/codeix` | 4 |
| `windows/gsx-cli` | 1,503 |
| `windows/ingot` | 160,239 |
| `windows/merger` | 1 |
| `windows/onyx` | 25,940 |
| `windows/sonar` | 39,584 |
| `windows/vs-ext` | 1 |
| `windows/zenix` | 11,879 |
| `windows/zingma` | 76 |

### F. Payloads live counts
| Fact | Value |
|---|---|
| skill directories | 954 |
| skill files (recursive) | 6,959 |
| extras zips | 7 |
| agents files | 435 |
| plugins files | 2 |

### G. Skill-category rollup (first token of each skill name)
| Category | Skills |
|---|---|
| ds | 29 |
| senior | 13 |
| agent | 9 |
| curviate | 9 |
| prompt | 9 |
| cc | 8 |
| post | 8 |
| react | 8 |
| api | 7 |
| data | 7 |
| google | 7 |
| multimodal | 7 |
| rag | 7 |
| resume | 7 |
| skill | 7 |
| create | 6 |
| database | 6 |
| distributed | 6 |
| emerging | 6 |
| optimization | 6 |
| pb | 6 |
| pdf | 6 |
| scientific | 6 |
| web | 6 |
| ai | 5 |
| claude | 5 |
| cloud | 5 |
| code | 5 |
| doordash | 5 |
| model | 5 |

### H. The launcher cards (parsed from launcher/index.html)
| Alias | Folder |
|---|---|
| always available | windows/onyx/SOURCE/vscode-main |
| layout picker inside | merge |

## 🗂️ The skills catalog (954 directories, live)

One row per skill directory under payloads/skills: its file count and the title its own
SKILL.md declares. Alphabetical; the additions' provenance lives in ADDED-SKILLS.md.

| Skill directory | Files | Declared title |
|---|---|---|
| .system | 49 | (no title line) |
| 3d-web-experience | 1 | 3d-web-experience |
| ab-test-setup | 1 | ab-test-setup |
| abc-xyz-segmentation | 1 | abc-xyz-segmentation |
| academic-cv-builder | 1 | academic-cv-builder |
| academy-guide | 2 | academy-guide |
| accessibility | 2 | accessibility |
| accessibility-auditor | 1 | accessibility-auditor |
| active-directory-attacks | 2 | Active Directory Attacks |
| adaptyv | 5 | adaptyv |
| address-github-comments | 1 | address-github-comments |
| aeon | 12 | aeon |
| agent-development | 7 | agent-development |
| agent-evaluation | 1 | agent-evaluation |
| agent-management | 1 | agent-management |
| agent-manager-skill | 1 | agent-manager-skill |
| agent-md-refactor | 2 | agent-md-refactor |
| agent-memory-mcp | 1 | agent-memory-mcp |
| agent-memory-systems | 1 | agent-memory-systems |
| agent-messaging | 1 | agent-messaging |
| agent-tool-builder | 1 | agent-tool-builder |
| agents-autogpt | 3 | agents-autogpt |
| agents-crewai | 4 | agents-crewai |
| agents-langchain | 4 | agents-langchain |
| agents-llamaindex | 4 | agents-llamaindex |
| agile-product-owner | 2 | agile-product-owner |
| agirails-agent-payments | 1 | agirails-agent-payments |
| ai-agents-architect | 1 | ai-agents-architect |
| ai-directory-submitter | 1 | ai-directory-submitter |
| ai-product | 1 | ai-product |
| ai-release-hunter | 1 | ai-release-hunter |
| ai-wrapper-product | 1 | ai-wrapper-product |
| algolia-search | 1 | algolia-search |
| algorithmic-art | 4 | algorithmic-art |
| alloydb-basics | 7 | alloydb-basics |
| alphafold-database | 2 | alphafold-database |
| amazon-location-service | 7 | amazon-location-service |
| amplify-workflow | 17 | amplify-workflow |
| analytics-tracking | 1 | analytics-tracking |
| android-cicd | 1 | android-cicd |
| angular | 3 | angular |
| anndata | 6 | anndata |
| api-design-principles | 6 | api-design-principles |
| api-documentation-generator | 1 | api-documentation-generator |
| api-fuzzing-bug-bounty | 1 | api-fuzzing-bug-bounty |
| api-integration-specialist | 1 | api-integration-specialist |
| api-patterns | 12 | api-patterns |
| api-security-best-practices | 1 | api-security-best-practices |
| api-security-testing | 1 | api-security-testing |
| app-builder | 20 | app-builder |
| app-store-optimization | 13 | app-store-optimization |
| arboreto | 5 | arboreto |
| architecture | 6 | architecture |
| architecture-decision-records | 1 | architecture-decision-records |
| architecture-patterns | 2 | architecture-patterns |
| artifacts-builder | 5 | artifacts-builder |
| astro | 1 | astro |
| astropy | 8 | astropy |
| async-python-patterns | 2 | async-python-patterns |
| attorney-assist | 1 | attorney-assist |
| automate | 1 | automate |
| autonomous-agent-patterns | 1 | autonomous-agent-patterns |
| autonomous-agents | 1 | autonomous-agents |
| avalonia-layout-zafiro | 6 | avalonia-layout-zafiro |
| avalonia-viewmodels-zafiro | 5 | avalonia-viewmodels-zafiro |
| avalonia-zafiro-development | 6 | avalonia-zafiro-development |
| avoid-ai-writing | 2 | avoid-ai-writing |
| aws-penetration-testing | 2 | AWS Penetration Testing |
| aws-serverless | 1 | aws-serverless |
| azure-functions | 1 | azure-functions |
| babysit | 1 | babysit |
| backend-architect | 1 | backend-architect |
| backend-dev-guidelines | 12 | backend-dev-guidelines |
| backend-to-frontend-handoff-docs | 2 | backend-to-frontend-handoff-docs |
| bash-linux | 1 | bash-linux |
| bash-pro | 1 | bash-pro |
| behavioral-modes | 1 | behavioral-modes |
| benchling-integration | 4 | benchling-integration |
| best-practices | 1 | best-practices |
| bigquery-basics | 7 | bigquery-basics |
| biomni | 6 | biomni |
| biopython | 8 | biopython |
| biorxiv-database | 3 | biorxiv-database |
| bioservices | 8 | bioservices |
| bleu | 9 | bleu |
| blockrun | 1 | blockrun |
| brainstorming | 1 | brainstorming |
| brand-guidelines | 2 | brand-guidelines |
| brand-guidelines-anthropic | 2 | brand-guidelines-anthropic |
| brand-guidelines-community | 2 | brand-guidelines-community |
| brenda-database | 5 | brenda-database |
| bright-data-best-practices | 5 | bright-data-best-practices |
| bright-data-mcp | 3 | bright-data-mcp |
| brightdata-local-search | 1 | brightdata-local-search |
| broken-authentication | 1 | broken-authentication |
| browser-automation | 1 | browser-automation |
| browser-extension-builder | 1 | browser-extension-builder |
| building-blog | 3 | building-blog |
| building-pydantic-ai-agents | 12 | building-pydantic-ai-agents |
| bullmq-specialist | 1 | bullmq-specialist |
| bun-development | 1 | bun-development |
| burp-suite-testing | 1 | burp-suite-testing |
| busybox-on-windows | 1 | busybox-on-windows |
| c-pro | 1 | c-pro |
| c4-architecture | 5 | c4-architecture |
| canvas | 16 | canvas |
| canvas-design | 83 | canvas-design |
| capa-officer | 4 | capa-officer |
| career-changer-translator | 1 | career-changer-translator |
| cc-skill-backend-patterns | 1 | cc-skill-backend-patterns |
| cc-skill-clickhouse-io | 1 | cc-skill-clickhouse-io |
| cc-skill-coding-standards | 1 | cc-skill-coding-standards |
| cc-skill-continuous-learning | 3 | cc-skill-continuous-learning |
| cc-skill-frontend-patterns | 1 | cc-skill-frontend-patterns |
| cc-skill-project-guidelines-example | 1 | cc-skill-project-guidelines-example |
| cc-skill-security-review | 1 | cc-skill-security-review |
| cc-skill-strategic-compact | 2 | cc-skill-strategic-compact |
| cellxgene-census | 3 | cellxgene-census |
| ceo-advisor | 6 | ceo-advisor |
| cf-crawl | 1 | cf-crawl |
| changelog-generator | 1 | changelog-generator |
| chembl-database | 3 | chembl-database |
| chrome-extension-developer | 1 | chrome-extension-developer |
| cirq | 7 | cirq |
| citation-management | 14 | citation-management |
| claude-api | 48 | claude-api |
| claude-code-guide | 1 | claude-code-guide |
| claude-code-sessions | 1 | claude-code-sessions |
| claude-d3js-skill | 7 | claude-d3js-skill |
| claude-opus-4-5-migration | 3 | claude-opus-4-5-migration |
| clean-code | 1 | clean-code |
| clerk-auth | 1 | clerk-auth |
| cline-sdk | 16 | cline-sdk |
| clinical-decision-support | 20 | clinical-decision-support |
| clinical-reports | 31 | clinical-reports |
| clinicaltrials-database | 3 | clinicaltrials-database |
| clinpgx-database | 3 | clinpgx-database |
| clinvar-database | 4 | clinvar-database |
| cloud-architect | 1 | cloud-architect |
| cloud-devops | 1 | cloud-devops |
| cloud-penetration-testing | 2 | Cloud Penetration Testing |
| cloud-run-basics | 7 | cloud-run-basics |
| cloud-sql-basics | 7 | cloud-sql-basics |
| cloudflare-deploy | 312 | cloudflare-deploy |
| cobrapy | 3 | cobrapy |
| cocoindex | 5 | cocoindex |
| code-review | 1 | code-review |
| code-review-checklist | 1 | code-review-checklist |
| code-review-excellence | 2 | code-review-excellence |
| code-reviewer | 7 | code-reviewer |
| code-simplifier | 1 | code-simplifier |
| codex | 2 | codex |
| codex-review | 1 | codex-review |
| command-creator | 5 | command-creator |
| command-development | 11 | Command Development |
| commit | 1 | commit |
| commit-smart | 1 | commit-smart |
| commit-work | 2 | commit-work |
| competitive-ads-extractor | 1 | competitive-ads-extractor |
| competitor-alternatives | 1 | competitor-alternatives |
| computer-use-agents | 1 | computer-use-agents |
| concise-planning | 1 | concise-planning |
| content-creator | 7 | content-creator |
| content-research-writer | 1 | content-research-writer |
| context-architecture | 1 | context-architecture |
| context-window-management | 1 | context-window-management |
| context7-auto-research | 1 | context7-auto-research |
| conversation-memory | 1 | conversation-memory |
| convex | 1 | convex |
| convex-design | 2 | convex-design |
| copy-editing | 1 | copy-editing |
| copywriting | 1 | copywriting |
| core-components | 1 | core-components |
| core-web-vitals | 2 | core-web-vitals |
| cosmic-database | 3 | cosmic-database |
| cosmosdb-best-practices | 76 | cosmosdb-best-practices |
| cover-letter-generator | 1 | cover-letter-generator |
| cpp-pro | 7 | cpp-pro |
| cra-vulnerability-obligations | 1 | cra-vulnerability-obligations |
| crafting-effective-readmes | 14 | crafting-effective-readmes |
| create-hook | 1 | create-hook |
| create-plan | 1 | create-plan |
| create-pr | 1 | create-pr |
| create-rule | 1 | create-rule |
| create-skill | 1 | create-skill |
| create-subagent | 1 | create-subagent |
| creative-portfolio-resume | 1 | creative-portfolio-resume |
| crewai | 1 | crewai |
| csharp-pro | 1 | csharp-pro |
| cto-advisor | 6 | cto-advisor |
| curviate | 1 | curviate |
| curviate-engage | 1 | curviate-engage |
| curviate-inbox | 1 | curviate-inbox |
| curviate-jobs | 1 | curviate-jobs |
| curviate-network | 1 | curviate-network |
| curviate-premium | 1 | curviate-premium |
| curviate-profile | 1 | curviate-profile |
| curviate-quickstart | 1 | curviate-quickstart |
| curviate-search | 1 | curviate-search |
| daily-meeting-update | 3 | daily-meeting-update |
| dask | 7 | dask |
| data-analyst | 17 | data-analyst |
| data-engineer | 1 | data-engineer |
| data-feeds | 3 | data-feeds |
| data-privacy-compliance | 1 | data-privacy-compliance |
| data-processing-nemo-curator | 3 | data-processing-nemo-curator |
| data-processing-ray-data | 3 | data-processing-ray-data |
| data-scientist | 1 | data-scientist |
| database | 1 | railway-database |
| database-architect | 1 | database-architect |
| database-design | 8 | database-design |
| database-migration | 1 | database-migration |
| database-optimizer | 1 | database-optimizer |
| database-schema-designer | 4 | database-schema-designer |
| datacommons-client | 5 | datacommons-client |
| datadog-cli | 7 | datadog-cli |
| datamol | 7 | datamol |
| dataproc-skills | 5 | dataproc-skills |
| deadline-prep | 1 | deadline-prep |
| debugger | 1 | debugger |
| debugging-strategies | 2 | debugging-strategies |
| deep-research | 1 | deep-research |
| deep-research-notebooklm | 2 | deep-research-notebooklm |
| deepchem | 6 | deepchem |
| deeptools | 8 | deeptools |
| denario | 5 | denario |
| dependabot-review | 1 | dependabot-review |
| dependency-updater | 4 | dependency-updater |
| deploy | 1 | railway-deploy |
| deployment | 1 | railway-deployment |
| deployment-procedures | 1 | deployment-procedures |
| design-mirror | 6 | design-mirror |
| design-system-starter | 6 | design-system-starter |
| design-to-code | 4 | design-to-code |
| desktop-commander-overview | 1 | desktop-commander-overview |
| deslop | 1 | deslop |
| develop-web-game | 7 | develop-web-game |
| developer-growth-analysis | 1 | developer-growth-analysis |
| devil | 3 | devil |
| devops-iac-engineer | 15 | devops-iac-engineer |
| diagrammer | 1 | diagrammer |
| diffdock | 9 | diffdock |
| difficult-workplace-conversations | 6 | difficult-workplace-conversations |
| discernment-nudge | 2 | discernment-nudge |
| discord-bot-architect | 1 | discord-bot-architect |
| dispatching-parallel-agents | 1 | dispatching-parallel-agents |
| distributed-training-accelerate | 4 | distributed-training-accelerate |
| distributed-training-deepspeed | 10 | distributed-training-deepspeed |
| distributed-training-megatron-core | 5 | distributed-training-megatron-core |
| distributed-training-pytorch-fsdp | 3 | distributed-training-pytorch-fsdp |
| distributed-training-pytorch-lightning | 4 | distributed-training-pytorch-lightning |
| distributed-training-ray-train | 2 | distributed-training-ray-train |
| django-pro | 1 | django-pro |
| dnanexus-integration | 6 | dnanexus-integration |
| doc | 6 | doc |
| doc-chaser-lite | 9 | doc-chaser-lite |
| doc-coauthoring | 1 | doc-coauthoring |
| docker-expert | 1 | docker-expert |
| docs-search | 1 | docs-search |
| documentation-templates | 1 | documentation-templates |
| docx | 112 | docx |
| docx-official | 61 | docx-official |
| domain | 1 | railway-domain |
| domain-driven-design | 2 | domain-driven-design |
| domain-name-brainstormer | 2 | domain-name-brainstormer |
| doordash-allergy-shield | 2 | doordash-allergy-shield |
| doordash-group-orders | 1 | doordash-group-orders |
| doordash-order-ledger | 1 | doordash-order-ledger |
| doordash-order-playbooks | 1 | doordash-order-playbooks |
| doordash-spend-guard | 2 | doordash-spend-guard |
| dotnet-backend | 1 | dotnet-backend |
| dr-bedrock | 1 | dr-bedrock |
| draw-io | 6 | draw-io |
| drizzle-orm-expert | 1 | drizzle-orm-expert |
| drugbank-database | 7 | drugbank-database |
| ds-adopt | 1 | ds-adopt |
| ds-best-of-n | 1 | ds-best-of-n |
| ds-blast-radius | 1 | ds-blast-radius |
| ds-blueprint | 1 | ds-blueprint |
| ds-catchup | 1 | ds-catchup |
| ds-context-reset | 1 | ds-context-reset |
| ds-design | 1 | ds-design |
| ds-design-audit | 1 | ds-design-audit |
| ds-explain | 1 | ds-explain |
| ds-help | 1 | ds-help |
| ds-jury | 1 | ds-jury |
| ds-ledger | 1 | ds-ledger |
| ds-lessons | 1 | ds-lessons |
| ds-mode | 1 | ds-mode |
| ds-plan-loop | 1 | ds-plan-loop |
| ds-pr | 1 | ds-pr |
| ds-pr-comments | 1 | ds-pr-comments |
| ds-principles | 1 | ds-principles |
| ds-ready | 1 | ds-ready |
| ds-review-loop | 1 | ds-review-loop |
| ds-revive | 1 | ds-revive |
| ds-sharpen | 1 | ds-sharpen |
| ds-ship | 1 | ds-ship |
| ds-swarm | 1 | ds-swarm |
| ds-tdd | 1 | ds-tdd |
| ds-unslop | 1 | ds-unslop |
| ds-unstick | 1 | ds-unstick |
| ds-verify-loop | 1 | ds-verify-loop |
| ds-watch-pr | 2 | ds-watch-pr |
| dsql | 48 | dsql |
| e2e-testing-patterns | 2 | e2e-testing-patterns |
| electron-development | 1 | electron-development |
| elixir-pro | 1 | elixir-pro |
| email-composer | 1 | email-composer |
| email-sequence | 1 | email-sequence |
| email-systems | 1 | email-systems |
| emerging-techniques-knowledge-distillation | 2 | emerging-techniques-knowledge-distillation |
| emerging-techniques-long-context | 4 | emerging-techniques-long-context |
| emerging-techniques-model-merging | 4 | emerging-techniques-model-merging |
| emerging-techniques-model-pruning | 2 | emerging-techniques-model-pruning |
| emerging-techniques-moe-training | 4 | emerging-techniques-moe-training |
| emerging-techniques-speculative-decoding | 3 | emerging-techniques-speculative-decoding |
| ena-database | 2 | ena-database |
| endor-setup | 1 | endor-setup |
| ensembl-database | 3 | ensembl-database |
| env-setup | 1 | env-setup |
| environment | 1 | railway-environment |
| environment-setup-guide | 1 | environment-setup-guide |
| error-resolver | 14 | Error Resolver |
| esm | 5 | esm |
| etetoolkit | 6 | etetoolkit |
| ethical-hacking-methodology | 1 | Ethical Hacking Methodology |
| eval-genius | 1 | eval-genius |
| evaluation-bigcode-evaluation-harness | 4 | evaluation-bigcode-evaluation-harness |
| evaluation-lm-evaluation-harness | 5 | evaluation-lm-evaluation-harness |
| evaluation-nemo-evaluator | 5 | evaluation-nemo-evaluator |
| event-sourcing-architect | 1 | event-sourcing-architect |
| exa-search | 12 | exa-search |
| excalidraw | 2 | excalidraw |
| excel-analysis | 1 | excel-analysis |
| executing-marketing-campaigns | 14 | executing-marketing-campaigns |
| executing-plans | 1 | executing-plans |
| executive-resume-writer | 1 | executive-resume-writer |
| exploratory-data-analysis | 9 | exploratory-data-analysis |
| expo-deployment | 1 | expo-deployment |
| fastapi-endpoint | 1 | fastapi-endpoint |
| fastapi-pro | 1 | fastapi-pro |
| fastmcp-server | 31 | fastmcp-server |
| fda-consultant-specialist | 4 | fda-consultant-specialist |
| fda-database | 9 | fda-database |
| feature-design-assistant | 1 | feature-design-assistant |
| feedback-mastery | 5 | feedback-mastery |
| figma | 8 | figma |
| figma-implement-design | 6 | figma-implement-design |
| file-organizer | 1 | file-organizer |
| file-path-traversal | 1 | File Path Traversal Testing |
| file-uploads | 1 | file-uploads |
| find-bugs | 1 | find-bugs |
| fine-tuning-axolotl | 5 | fine-tuning-axolotl |
| fine-tuning-llama-factory | 6 | fine-tuning-llama-factory |
| fine-tuning-peft | 3 | fine-tuning-peft |
| fine-tuning-unsloth | 5 | fine-tuning-unsloth |
| finishing-a-development-branch | 1 | finishing-a-development-branch |
| firebase | 1 | firebase |
| firebase-basics | 8 | firebase-basics |
| firecrawl-scraper | 1 | firecrawl-scraper |
| firestore-data | 7 | firestore-data |
| flowio | 2 | flowio |
| fluidsim | 7 | fluidsim |
| flutter-expert | 1 | flutter-expert |
| footballbin-predictions | 2 | footballbin-predictions |
| forecast-accuracy-review | 1 | forecast-accuracy-review |
| form-cro | 1 | form-cro |
| free-tool-strategy | 1 | free-tool-strategy |
| frontend-design | 1 | frontend-design |
| frontend-dev-guidelines | 11 | frontend-dev-guidelines |
| frontend-to-backend-requirements | 2 | frontend-to-backend-requirements |
| game-changing-features | 2 | game-changing-features |
| game-development | 11 | game-development |
| gcp-cloud-run | 1 | gcp-cloud-run |
| gcp-to-aws | 66 | gcp-to-aws |
| gdpr-dsgvo-expert | 4 | gdpr-dsgvo-expert |
| gemini | 2 | gemini |
| gemini-api-agent-platform | 10 | gemini-api-agent-platform |
| gene-database | 6 | gene-database |
| generate-image | 2 | generate-image |
| geniml | 6 | geniml |
| geo-database | 2 | geo-database |
| geo-fundamentals | 2 | geo-fundamentals |
| geopandas | 7 | geopandas |
| gepetto | 7 | gepetto |
| get-available-resources | 2 | get-available-resources |
| gget | 7 | gget |
| gh-address-comments | 1 | gh-address-comments |
| gh-fix-ci | 1 | gh-fix-ci |
| git-commit-helper | 1 | git-commit-helper |
| git-context-controller | 3 | git-context-controller |
| git-pushing | 2 | git-pushing |
| github-actions-creator | 2 | github-actions-creator |
| github-actions-templates | 1 | github-actions-templates |
| github-automation | 1 | github-automation |
| github-workflow-automation | 1 | github-workflow-automation |
| gitops-workflow | 3 | gitops-workflow |
| gke-basics | 27 | gke-basics |
| gmod-addon-maker | 4 | gmod-addon-maker |
| golang-pro | 1 | golang-pro |
| google-analytics | 7 | google-analytics |
| google-cloud-auth | 1 | google-cloud-auth |
| google-cloud-networking-observability | 8 | google-cloud-networking-observability |
| google-cloud-onboarding | 2 | google-cloud-onboarding |
| google-cloud-waf-cost-optimization | 1 | google-cloud-waf-cost-optimization |
| google-cloud-waf-reliability | 1 | google-cloud-waf-reliability |
| google-cloud-waf-security | 1 | google-cloud-waf-security |
| grafana-dashboards | 1 | grafana-dashboards |
| graph-query | 1 | graph-query |
| graphify | 10 | graphify |
| graphql | 1 | graphql |
| graphql-architect | 1 | graphql-architect |
| gtars | 7 | gtars |
| gwas-database | 2 | gwas-database |
| hallmark | 183 | hallmark |
| haskell-pro | 1 | haskell-pro |
| helm-chart-scaffolding | 6 | helm-chart-scaffolding |
| heygen-best-practices | 20 | heygen-best-practices |
| histolab | 6 | histolab |
| hmdb-database | 2 | hmdb-database |
| hono | 1 | hono |
| hook-development | 11 | Hook Development |
| html-injection-testing | 1 | html-injection-testing |
| hubspot-integration | 1 | hubspot-integration |
| humanizer | 2 | humanizer |
| hypogenic | 2 | hypogenic |
| hypothesis-generation | 7 | hypothesis-generation |
| i18n-localization | 2 | i18n-localization |
| idor-testing | 1 | idor-testing |
| image-enhancer | 1 | image-enhancer |
| imagegen | 11 | imagegen |
| incident-reporting-navigator | 1 | incident-reporting-navigator |
| incident-responder | 1 | incident-responder |
| inference-serving-llama-cpp | 4 | inference-serving-llama-cpp |
| inference-serving-sglang | 4 | inference-serving-sglang |
| inference-serving-tensorrt-llm | 4 | inference-serving-tensorrt-llm |
| inference-serving-vllm | 5 | inference-serving-vllm |
| information-security-manager-iso27001 | 4 | information-security-manager-iso27001 |
| infrastructure-lambda-labs | 3 | infrastructure-lambda-labs |
| infrastructure-modal | 3 | infrastructure-modal |
| infrastructure-skypilot | 3 | infrastructure-skypilot |
| inngest | 1 | inngest |
| interactive-portfolio | 1 | interactive-portfolio |
| internal-comms | 6 | internal-comms |
| internal-comms-anthropic | 6 | internal-comms-anthropic |
| internal-comms-community | 2 | internal-comms-community |
| internet-court | 1 | internet-court |
| interview-prep-generator | 1 | interview-prep-generator |
| invoice-organizer | 1 | invoice-organizer |
| isms-audit-expert | 4 | isms-audit-expert |
| it-operations | 7 | it-operations |
| iterate-pr | 1 | iterate-pr |
| java-pro | 1 | java-pro |
| javascript-mastery | 1 | javascript-mastery |
| javascript-pro | 1 | javascript-pro |
| javascript-testing-patterns | 2 | javascript-testing-patterns |
| jira | 4 | jira |
| jira-automation | 1 | jira-automation |
| job-description-analyzer | 1 | job-description-analyzer |
| json-canvas | 1 | json-canvas |
| jupyter-notebook | 12 | jupyter-notebook |
| k6-load-testing | 1 | k6-load-testing |
| kaizen | 1 | kaizen |
| kegg-database | 3 | kegg-database |
| kimi-webbridge | 2 | kimi-webbridge |
| knowledge-catalog-discovery | 5 | knowledge-catalog-discovery |
| kotlin-coroutines-expert | 1 | kotlin-coroutines-expert |
| kubernetes-architect | 1 | kubernetes-architect |
| labarchive-integration | 7 | labarchive-integration |
| lamindb | 7 | lamindb |
| langfuse | 1 | langfuse |
| langgraph | 1 | langgraph |
| laravel-expert | 1 | laravel-expert |
| latchbio-integration | 5 | latchbio-integration |
| latex-posters | 11 | latex-posters |
| launch-strategy | 1 | launch-strategy |
| lead-research-assistant | 1 | lead-research-assistant |
| learned | 0 | (no title line) |
| linear | 1 | linear |
| linear-automation | 1 | linear-automation |
| linear-sdk-scripting | 3 | linear-sdk-scripting |
| linkedin-profile-optimizer | 1 | linkedin-profile-optimizer |
| lint-and-validate | 3 | lint-and-validate |
| linux-privilege-escalation | 1 | Linux Privilege Escalation |
| linux-shell-scripting | 1 | Linux Production Shell Scripts |
| literature-review | 7 | literature-review |
| llm-app-patterns | 1 | llm-app-patterns |
| llm-evaluation | 1 | llm-evaluation |
| llm-ops | 1 | llm-ops |
| loki-mode | 1104 | loki-mode |
| loop | 1 | loop |
| luma-imagegen | 2 | luma-imagegen |
| mac-storage-cleaner | 7 | mac-storage-cleaner |
| manifest | 1 | manifest |
| manim | 5 | manim |
| market-research-reports | 8 | market-research-reports |
| marketing-demand-acquisition | 2 | marketing-demand-acquisition |
| marketing-ideas | 1 | marketing-ideas |
| marketing-psychology | 1 | marketing-psychology |
| marketing-strategy-pmm | 1 | marketing-strategy-pmm |
| markitdown | 13 | markitdown |
| marp-slide | 23 | marp-slide |
| matchms | 5 | matchms |
| matplotlib | 7 | matplotlib |
| mcp-builder | 10 | mcp-builder |
| mcp-integration | 7 | MCP Integration |
| mdr-745-specialist | 4 | mdr-745-specialist |
| mechanistic-interpretability-nnsight | 4 | mechanistic-interpretability-nnsight |
| mechanistic-interpretability-pyvene | 4 | mechanistic-interpretability-pyvene |
| mechanistic-interpretability-saelens | 4 | mechanistic-interpretability-saelens |
| mechanistic-interpretability-transformer-lens | 4 | mechanistic-interpretability-transformer-lens |
| medchem | 4 | medchem |
| meeting-insights-analyzer | 1 | meeting-insights-analyzer |
| meme-factory | 5 | meme-factory |
| memory-search | 1 | memory-search |
| mermaid-diagram-specialist | 1 | mermaid-diagram-specialist |
| mermaid-diagrams | 8 | mermaid-diagrams |
| metabolomics-workbench-database | 2 | metabolomics-workbench-database |
| metasploit-framework | 1 | Metasploit Framework |
| metrics | 1 | railway-metrics |
| micro-saas-launcher | 1 | micro-saas-launcher |
| microservices-patterns | 2 | microservices-patterns |
| migrate-to-skills | 1 | migrate-to-skills |
| ml-engineer | 1 | ml-engineer |
| ml-paper-writing | 51 | ml-paper-writing |
| mlops-mlflow | 4 | mlops-mlflow |
| mlops-tensorboard | 4 | mlops-tensorboard |
| mlops-weights-and-biases | 4 | mlops-weights-and-biases |
| mobile-design | 14 | mobile-design |
| modal | 13 | modal |
| model-architecture-litgpt | 5 | model-architecture-litgpt |
| model-architecture-mamba | 4 | model-architecture-mamba |
| model-architecture-nanogpt | 4 | model-architecture-nanogpt |
| model-architecture-rwkv | 4 | model-architecture-rwkv |
| model-architecture-torchtitan | 5 | model-architecture-torchtitan |
| molfeat | 4 | molfeat |
| monorepo-architect | 1 | monorepo-architect |
| moodle-external-api-development | 1 | moodle-external-api-development |
| motion-canvas | 4 | motion-canvas |
| move-code-quality | 1 | move-code-quality |
| mui | 6 | mui |
| multimodal-audiocraft | 3 | multimodal-audiocraft |
| multimodal-blip-2 | 3 | multimodal-blip-2 |
| multimodal-clip | 2 | multimodal-clip |
| multimodal-llava | 2 | multimodal-llava |
| multimodal-segment-anything | 3 | multimodal-segment-anything |
| multimodal-stable-diffusion | 3 | multimodal-stable-diffusion |
| multimodal-whisper | 2 | multimodal-whisper |
| n8n-workflow-patterns | 1 | n8n-workflow-patterns |
| naming-analyzer | 2 | naming-analyzer |
| neon-instagres | 1 | neon-instagres |
| neon-postgres | 1 | neon-postgres |
| nestjs-expert | 1 | nestjs-expert |
| netlify-deploy | 8 | netlify-deploy |
| network-101 | 1 | Network 101 |
| networkx | 6 | networkx |
| neurokit2 | 13 | neurokit2 |
| neuropixels-analysis | 19 | neuropixels-analysis |
| new | 5 | railway-new |
| nextjs-app-router-patterns | 2 | nextjs-app-router-patterns |
| nextjs-best-practices | 1 | nextjs-best-practices |
| nextjs-supabase-auth | 1 | nextjs-supabase-auth |
| nodejs-backend-patterns | 2 | nodejs-backend-patterns |
| nodejs-best-practices | 1 | nodejs-best-practices |
| nosql-expert | 1 | nosql-expert |
| notebooklm | 21 | notebooklm |
| notion-knowledge-capture | 1 | notion-knowledge-capture |
| notion-meeting-intelligence | 1 | notion-meeting-intelligence |
| notion-research-documentation | 1 | notion-research-documentation |
| notion-spec-to-implementation | 1 | notion-spec-to-implementation |
| notion-template-business | 1 | notion-template-business |
| nowait | 3 | nowait |
| observability-engineer | 1 | observability-engineer |
| observability-langsmith | 3 | observability-langsmith |
| observability-phoenix | 3 | observability-phoenix |
| obsidian-bases | 1 | obsidian-bases |
| obsidian-clipper-template-creator | 8 | obsidian-clipper-template-creator |
| obsidian-markdown | 1 | obsidian-markdown |
| offer-comparison-analyzer | 1 | offer-comparison-analyzer |
| omero-integration | 9 | omero-integration |
| onboard | 1 | onboard |
| onboarding-cro | 1 | onboarding-cro |
| open-banking-io | 1 | open-banking-io |
| openai-docs | 5 | openai-docs |
| openalex-database | 5 | openalex-database |
| openapi-to-typescript | 2 | openapi-to-typescript |
| opentargets-database | 5 | opentargets-database |
| opentrons-integration | 5 | opentrons-integration |
| optimization-awq | 3 | optimization-awq |
| optimization-bitsandbytes | 4 | optimization-bitsandbytes |
| optimization-flash-attention | 3 | optimization-flash-attention |
| optimization-gguf | 3 | optimization-gguf |
| optimization-gptq | 4 | optimization-gptq |
| optimization-hqq | 3 | optimization-hqq |
| otif-analysis | 1 | otif-analysis |
| page-cro | 1 | page-cro |
| paid-ads | 1 | paid-ads |
| paper-2-web | 6 | paper-2-web |
| parallel-agents | 1 | parallel-agents |
| patentfig | 2 | patentfig |
| pathml | 7 | pathml |
| paywall-upgrade-cro | 1 | paywall-upgrade-cro |
| pb-api-rules | 1 | pb-api-rules |
| pb-collections | 1 | pb-collections |
| pb-deploy | 1 | pb-deploy |
| pb-hooks | 1 | pb-hooks |
| pb-migrations | 1 | pb-migrations |
| pb-sdk | 1 | pb-sdk |
| pdb-database | 2 | pdb-database |
| pdf | 13 | pdf |
| pdf-anthropic | 13 | pdf-anthropic |
| pdf-fill-studio | 1 | pdf-fill-studio |
| pdf-official | 13 | pdf-official |
| pdf-processing | 11 | pdf-processing |
| pdf-processing-pro | 5 | pdf-processing-pro |
| peer-review | 3 | peer-review |
| pennylane | 8 | pennylane |
| pentest-checklist | 1 | pentest-checklist |
| pentest-commands | 1 | Pentest Commands |
| performance | 1 | performance |
| performance-optimizer | 2 | performance-optimizer |
| performance-profiling | 2 | performance-profiling |
| perplexity | 2 | perplexity |
| perplexity-search | 7 | perplexity-search |
| personal-tool-builder | 1 | personal-tool-builder |
| php-pro | 1 | php-pro |
| plaid-fintech | 1 | plaid-fintech |
| plan-writing | 1 | plan-writing |
| planning | 1 | planning |
| planning-with-files | 8 | planning-with-files |
| playwright | 9 | playwright |
| playwright-e2e-builder | 1 | playwright-e2e-builder |
| playwright-java | 7 | playwright-java |
| playwright-skill | 5 | playwright-skill |
| plotly | 6 | plotly |
| plugin-forge | 7 | plugin-forge |
| plugin-settings | 8 | Plugin Settings |
| plugin-structure | 7 | Plugin Structure |
| polars | 7 | polars |
| popup-cro | 1 | popup-cro |
| portfolio-case-study-writer | 1 | portfolio-case-study-writer |
| post-training-grpo-rl-training | 4 | post-training-grpo-rl-training |
| post-training-miles | 3 | post-training-miles |
| post-training-openrlhf | 5 | post-training-openrlhf |
| post-training-simpo | 4 | post-training-simpo |
| post-training-slime | 3 | post-training-slime |
| post-training-torchforge | 3 | post-training-torchforge |
| post-training-trl-fine-tuning | 5 | post-training-trl-fine-tuning |
| post-training-verl | 3 | post-training-verl |
| postgres-best-practices | 37 | postgres-best-practices |
| postgres-schema-design | 2 | postgres-schema-design |
| postgresql | 1 | postgresql |
| postgresql-optimization | 1 | postgresql-optimization |
| powershell-windows | 1 | powershell-windows |
| pptx | 112 | pptx |
| pptx-official | 59 | pptx-official |
| pptx-posters | 6 | pptx-posters |
| premium-web-design | 1 | premium-web-design |
| pricewin-travel-search | 1 | pricewin-travel-search |
| pricing-strategy | 1 | pricing-strategy |
| prisma-expert | 1 | prisma-expert |
| privilege-escalation-methods | 1 | Privilege Escalation Methods |
| product-decision-agent | 8 | product-decision-agent |
| product-manager-toolkit | 4 | product-manager-toolkit |
| product-strategist | 2 | product-strategist |
| production-code-audit | 1 | production-code-audit |
| professional-communication | 6 | professional-communication |
| programmatic-seo | 1 | programmatic-seo |
| progressive-web-app | 1 | progressive-web-app |
| projects | 1 | railway-projects |
| prometheus-configuration | 1 | prometheus-configuration |
| prompt-caching | 1 | prompt-caching |
| prompt-engineer | 1 | prompt-engineer |
| prompt-engineering | 1 | prompt-engineering |
| prompt-engineering-dspy | 4 | prompt-engineering-dspy |
| prompt-engineering-guidance | 4 | prompt-engineering-guidance |
| prompt-engineering-instructor | 4 | prompt-engineering-instructor |
| prompt-engineering-outlines | 4 | prompt-engineering-outlines |
| prompt-engineering-patterns | 9 | prompt-engineering-patterns |
| prompt-library | 1 | prompt-library |
| protocolsio-integration | 7 | protocolsio-integration |
| pubchem-database | 4 | pubchem-database |
| pubmed-database | 4 | pubmed-database |
| pudu-task-telemetry | 14 | pudu-task-telemetry |
| pufferlib | 8 | pufferlib |
| pydantic-ai | 1 | pydantic-ai |
| pydeseq2 | 4 | pydeseq2 |
| pydicom | 6 | pydicom |
| pyhealth | 7 | pyhealth |
| pylabrobot | 7 | pylabrobot |
| pymatgen | 9 | pymatgen |
| pymc | 8 | pymc |
| pymoo | 11 | pymoo |
| pyopenms | 7 | pyopenms |
| pysam | 5 | pysam |
| pytdc | 7 | pytdc |
| python-patterns | 1 | python-patterns |
| python-pro | 1 | python-pro |
| python-testing-patterns | 2 | python-testing-patterns |
| pytorch-lightning | 11 | pytorch-lightning |
| qa-test-planner | 8 | qa-test-planner |
| qiskit | 9 | qiskit |
| qms-audit-expert | 4 | qms-audit-expert |
| quality-documentation-manager | 4 | quality-documentation-manager |
| quality-manager-qmr | 4 | quality-manager-qmr |
| quality-manager-qms-iso13485 | 4 | quality-manager-qms-iso13485 |
| qutip | 6 | qutip |
| raffle-winner-picker | 1 | raffle-winner-picker |
| rag-chroma | 2 | rag-chroma |
| rag-engineer | 1 | rag-engineer |
| rag-faiss | 2 | rag-faiss |
| rag-implementation | 1 | rag-implementation |
| rag-pinecone | 2 | rag-pinecone |
| rag-qdrant | 3 | rag-qdrant |
| rag-sentence-transformers | 2 | rag-sentence-transformers |
| railway-docs | 1 | railway-docs |
| rdkit | 7 | rdkit |
| react-best-practices | 51 | react-best-practices |
| react-component-performance | 3 | react-component-performance |
| react-dev | 9 | react-dev |
| react-native-architecture | 2 | react-native-architecture |
| react-patterns | 1 | react-patterns |
| react-state-management | 1 | react-state-management |
| react-ui-patterns | 1 | react-ui-patterns |
| react-useeffect | 4 | react-useeffect |
| reactome-database | 3 | reactome-database |
| receiving-code-review | 1 | receiving-code-review |
| red-team-tactics | 1 | red-team-tactics |
| red-team-tools | 1 | red-team-tools |
| reducing-entropy | 7 | reducing-entropy |
| reference-list-builder | 1 | reference-list-builder |
| referral-program | 1 | referral-program |
| regulatory-affairs-head | 5 | regulatory-affairs-head |
| regulatory-threat-model | 1 | regulatory-threat-model |
| remotion | 32 | remotion |
| remotion-best-practices | 32 | remotion-best-practices |
| render-deploy | 21 | render-deploy |
| requesting-code-review | 2 | requesting-code-review |
| requirements-clarity | 2 | requirements-clarity |
| research-engineer | 1 | research-engineer |
| research-grants | 11 | research-grants |
| research-lookup | 6 | research-lookup |
| resume-ats-optimizer | 1 | resume-ats-optimizer |
| resume-bullet-writer | 1 | resume-bullet-writer |
| resume-formatter | 1 | resume-formatter |
| resume-quantifier | 1 | resume-quantifier |
| resume-section-builder | 1 | resume-section-builder |
| resume-tailor | 1 | resume-tailor |
| resume-version-manager | 1 | resume-version-manager |
| reverse-engineer-anything | 7 | reverse-engineer-anything |
| review | 1 | review |
| review-bugbot | 1 | review-bugbot |
| review-security | 1 | review-security |
| rex-claude | 2 | rex-claude |
| risk-management-specialist | 4 | risk-management-specialist |
| roier-seo | 4 | roier-seo |
| root-cause-pareto | 1 | root-cause-pareto |
| rote | 1 | rote |
| ruby-pro | 1 | ruby-pro |
| rust-cli-builder | 1 | rust-cli-builder |
| rust-pro | 1 | rust-pro |
| saas-multi-tenant | 1 | saas-multi-tenant |
| safety-alignment-constitutional-ai | 1 | safety-alignment-constitutional-ai |
| safety-alignment-llamaguard | 1 | safety-alignment-llamaguard |
| safety-alignment-nemo-guardrails | 1 | safety-alignment-nemo-guardrails |
| safety-stock-review | 1 | safety-stock-review |
| salary-negotiation-prep | 1 | salary-negotiation-prep |
| salesforce-development | 1 | salesforce-development |
| sast-configuration | 1 | sast-configuration |
| scala-pro | 1 | scala-pro |
| scanning-tools | 1 | Security Scanning Tools |
| scanpy | 6 | scanpy |
| schema-markup | 1 | schema-markup |
| scholar-evaluation | 3 | scholar-evaluation |
| scientific-brainstorming | 2 | scientific-brainstorming |
| scientific-critical-thinking | 7 | scientific-critical-thinking |
| scientific-schematics | 8 | scientific-schematics |
| scientific-slides | 17 | scientific-slides |
| scientific-visualization | 11 | scientific-visualization |
| scientific-writing | 6 | scientific-writing |
| scikit-bio | 2 | scikit-bio |
| scikit-learn | 9 | scikit-learn |
| scikit-survival | 7 | scikit-survival |
| scrape | 2 | scrape |
| screenshot | 11 | screenshot |
| screenshot-feature-extractor | 2 | screenshot-feature-extractor |
| scroll-experience | 1 | scroll-experience |
| scvi-tools | 9 | scvi-tools |
| sdk | 1 | sdk |
| seaborn | 4 | seaborn |
| search | 2 | search |
| secrets-management | 1 | secrets-management |
| security-audit | 1 | security-audit |
| security-best-practices | 13 | security-best-practices |
| security-compliance | 13 | security-compliance |
| security-ownership-map | 8 | security-ownership-map |
| security-threat-model | 5 | security-threat-model |
| segment-cdp | 1 | segment-cdp |
| senior-architect | 7 | senior-architect |
| senior-backend | 7 | senior-backend |
| senior-computer-vision | 7 | senior-computer-vision |
| senior-data-engineer | 7 | senior-data-engineer |
| senior-data-scientist | 7 | senior-data-scientist |
| senior-devops | 7 | senior-devops |
| senior-frontend | 7 | senior-frontend |
| senior-fullstack | 7 | senior-fullstack |
| senior-ml-engineer | 7 | senior-ml-engineer |
| senior-prompt-engineer | 7 | senior-prompt-engineer |
| senior-qa | 7 | senior-qa |
| senior-secops | 7 | senior-secops |
| senior-security | 7 | senior-security |
| seo | 1 | seo |
| seo-audit | 1 | seo-audit |
| seo-fundamentals | 2 | seo-fundamentals |
| seo-optimizer | 1 | seo-optimizer |
| seoagent | 1 | seoagent |
| server-management | 1 | server-management |
| service | 1 | railway-service |
| session-handoff | 12 | session-handoff |
| shadcn | 13 | shadcn |
| shap | 5 | shap |
| shell | 1 | shell |
| ship-learn-next | 2 | ship-learn-next |
| shodan-reconnaissance | 1 | shodan-reconnaissance |
| shopify-apps | 1 | shopify-apps |
| shopify-development | 10 | shopify-development |
| signup-flow-cro | 1 | signup-flow-cro |
| simpy | 8 | simpy |
| skill-creation-guide | 7 | skill-creation-guide |
| skill-creator | 18 | skill-creator |
| skill-developer | 7 | skill-developer |
| skill-development | 18 | skill-development |
| skill-installer | 1 | skill-installer |
| skill-judge | 2 | skill-judge |
| skill-share | 1 | skill-share |
| slack-automation | 1 | slack-automation |
| slack-bot-builder | 1 | slack-bot-builder |
| slack-gif-creator | 7 | slack-gif-creator |
| smtp-penetration-testing | 1 | smtp-penetration-testing |
| social-content | 1 | social-content |
| software-architecture | 1 | software-architecture |
| sora | 14 | sora |
| speech | 19 | speech |
| split-to-prs | 1 | split-to-prs |
| spreadsheet | 9 | spreadsheet |
| sql-injection-testing | 1 | sql-injection-testing |
| sql-pro | 1 | sql-pro |
| sqlmap-database-pentesting | 1 | sqlmap-database-pentesting |
| ssh-penetration-testing | 1 | SSH Penetration Testing |
| stable-baselines3 | 8 | stable-baselines3 |
| star-history-chart | 3 | star-history-chart |
| statistical-analysis | 7 | statistical-analysis |
| statsmodels | 6 | statsmodels |
| status | 1 | railway-status |
| statusline | 1 | statusline |
| string-database | 3 | string-database |
| stripe-integration | 1 | stripe-integration |
| subagent-driven-development | 4 | subagent-driven-development |
| supabase-postgres-best-practices | 37 | supabase-postgres-best-practices |
| supply-chain-guard | 6 | supply-chain-guard |
| sveltekit | 1 | sveltekit |
| swarmvault | 9 | swarmvault |
| swift-concurrency-expert | 5 | swift-concurrency-expert |
| sympy | 6 | sympy |
| systematic-debugging | 11 | systematic-debugging |
| tabbit | 5 | tabbit |
| tailwind-design-system | 2 | tailwind-design-system |
| tailwind-patterns | 1 | tailwind-patterns |
| tanstack-query-expert | 1 | tanstack-query-expert |
| task-execution-engine | 4 | task-execution-engine |
| tavily-web | 1 | tavily-web |
| tdd-orchestrator | 1 | tdd-orchestrator |
| tdd-workflow | 1 | tdd-workflow |
| teamcity-cli | 5 | teamcity-cli |
| tech-resume-optimizer | 1 | tech-resume-optimizer |
| telegram-bot-builder | 4 | Telegram Bot Builder |
| telegram-mini-app | 1 | telegram-mini-app |
| template-skill | 1 | template-skill |
| templates | 1 | railway-templates |
| terraform-specialist | 1 | terraform-specialist |
| test-detect | 1 | test-detect |
| test-driven-development | 2 | test-driven-development |
| test-fixing | 1 | test-fixing |
| testing-patterns | 1 | testing-patterns |
| theme-factory | 13 | theme-factory |
| think-tank | 2 | think-tank |
| threat-modeling-expert | 1 | threat-modeling-expert |
| tokenization-huggingface-tokenizers | 5 | tokenization-huggingface-tokenizers |
| tokenization-sentencepiece | 3 | tokenization-sentencepiece |
| top-web-vulnerabilities | 1 | top-web-vulnerabilities |
| torch_geometric | 7 | torch-geometric |
| torchdrug | 9 | torchdrug |
| transcribe | 7 | transcribe |
| transformers | 6 | transformers |
| treatment-plans | 21 | treatment-plans |
| trigger-dev | 1 | trigger-dev |
| twilio-communications | 1 | twilio-communications |
| typescript-expert | 5 | typescript-expert |
| typescript-pro | 1 | typescript-pro |
| ui-design-system | 2 | ui-design-system |
| ui-ux-pro-max | 27 | ui-ux-pro-max |
| umap-learn | 2 | umap-learn |
| uniprot-database | 6 | uniprot-database |
| update-cli-config | 1 | update-cli-config |
| update-cursor-settings | 1 | update-cursor-settings |
| upstash-qstash | 1 | upstash-qstash |
| using-git-worktrees | 1 | using-git-worktrees |
| using-neon | 29 | using-neon |
| using-superpowers | 1 | using-superpowers |
| uspto-database | 8 | uspto-database |
| ux-researcher-designer | 2 | ux-researcher-designer |
| vaex | 7 | vaex |
| venue-templates | 14 | venue-templates |
| vercel-deploy | 6 | vercel-deploy |
| vercel-deployment | 1 | vercel-deployment |
| verification-before-completion | 1 | verification-before-completion |
| video-downloader | 1 | video-downloader |
| viral-generator-builder | 1 | viral-generator-builder |
| voice-agents | 1 | voice-agents |
| voice-ai-development | 1 | voice-ai-development |
| vulnerability-scanner | 3 | vulnerability-scanner |
| web-artifacts-builder | 5 | web-artifacts-builder |
| web-design-guidelines | 1 | web-design-guidelines |
| web-performance-optimization | 1 | web-performance-optimization |
| web-quality-audit | 2 | web-quality-audit |
| web-security-testing | 1 | web-security-testing |
| web-to-markdown | 2 | web-to-markdown |
| webapp-testing | 6 | webapp-testing |
| weekly-ops-report | 1 | weekly-ops-report |
| windows-privilege-escalation | 1 | Windows Privilege Escalation |
| wireshark-analysis | 1 | wireshark-analysis |
| wordpress-penetration-testing | 1 | WordPress Penetration Testing |
| workctl | 16 | workctl |
| workflow-automation | 1 | workflow-automation |
| workorai | 11 | workorai |
| workspace-orchestration | 2 | workspace-orchestration |
| worktree-cleaner | 2 | worktree-cleaner |
| worktree-guide | 1 | worktree-guide |
| writing-clearly-and-concisely | 8 | writing-clearly-and-concisely |
| writing-plans | 1 | writing-plans |
| writing-rules | 1 | Writing Hookify Rules |
| writing-skills | 7 | writing-skills |
| x-twitter-scraper | 1 | x-twitter-scraper |
| xlsx | 55 | xlsx |
| xlsx-official | 55 | xlsx-official |
| xss-html-injection | 1 | Cross-Site Scripting and HTML Injection Testing |
| yeet | 5 | yeet |
| zapier-make-patterns | 1 | zapier-make-patterns |
| zapier-workflows | 4 | zapier-workflows |
| zarr-python | 2 | zarr-python |
| zinc-database | 2 | zinc-database |
| zod-validation-expert | 1 | zod-validation-expert |
| zustand-store-ts | 1 | zustand-store-ts |

### The window.json files (parsed, one per folder)

| Folder | Keys | Codename | Alias |
|---|---|---|---|
| `windows/codeix` | alias, codename, contents, folder, status, windowTitle | Codeix | Pro |
| `windows/ingot` | alias, codename, contents, folder, status, windowTitle | Ingot | Max |
| `windows/onyx` | alias, codename, contents, folder, status, windowTitle | Onyx | Studio |
| `windows/sonar` | alias, codename, contents, folder, status, windowTitle | Sonar | Plus |
| `windows/zenix` | alias, codename, contents, folder, status, windowTitle | Zenix | Ultra |
| `windows/zingma` | alias, codename, contents, folder, status, windowTitle | Zingma | Lite |

Each window.json is derived from the registry by sync-window-json.mjs; the gate's check 7
compares them against the registry and fails on drift. merger/ and vs-ext/ carry their own
window.json without registry entries — utility trees, not seats.

## Complete feature and research map (2026-12-18)

This section records the launcher-side capabilities, research
programmes touching this workspace, and honest work-in-progress
items. Detail comes from the operator reference library
(`_archive/_draft/`: master plan mechanism registry, research
index R-05 to R-08, blueprint, review tracking) re-checked
against live listings (`arch/` 4 files, `launcher/` 4 files,
`payloads/` 10 categories, `scripts/rebrand/` 12 files,
`slider/effort/` 15 entries, nine seat top levels).

### Why a launcher exists in an inference project

The workspace is the harness half of Fusion. The recorded
division of labour: the engine (Transformers-Fusion) owns models,
quantization, and generation mechanisms; the harness (CodeFusion)
owns variable-length, tool-using, open-ended interaction around
the engine. Two generation mechanisms make that boundary concrete:

- **NCM (Next-Concept Modeling, arXiv 2610.14162)** changes how
  tokens are produced inside the engine: coarse-to-fine,
  level-parallel discrete-code decoding instead of left-to-right
  token prediction. Recorded caveat repeated here: its headline
  speedups are versus diffusion baselines, published checkpoints
  are task-specific, and no general-purpose NCM assistant exists
  to download. The plan records NCM as adopted for generation
  inside the engine, explicitly not as a replacement for the
  harness agent loop.
- **DSpine (Adjacent Causal Injection, arXiv 2609.36173)** is a
  lossless speculative-decoding accelerator for the token loop.
  The plan records the engine bridge between CodeFusion and the
  engine as the deployment seam for such accelerators, with
  composition order engine, then NCM, then DSpine.

Neither mechanism is a finished launcher feature today. Both are
engine-side programmes whose harness consequences (streaming
shapes, level-wise partial output, draft acceptance surfaces)
belong to this workspace when they land, and are labeled
work-in-progress until then.

### Inference reach, launcher side

The launcher presents every registered seat through one registry:
any seat folder registered in `arch/windows.json` is reachable by
alias from the launcher window, with derived `window.json` files
regenerated by `scripts/rebrand/sync-window-json.mjs` and the
13-check gate (`check-consistency.mjs`) proving registry, layout,
card, and folder agreement on every run. Seat-specific guards
exist for the two heaviest seams (`check-ingot-contract.mjs`,
`check-onyx.mjs`, each with tests), plus fix-up scripts for sonar
and zenix. What the launcher cannot honestly claim is backend
verification for engine execution: that evidence lives in the
engine verification matrix, and this README does not upgrade it.

### The nine seats, live shapes (final-pass verified)

| Seat | Live top level | Recorded role |
|---|---|---|
| ingot | 48 entries: monorepo dirs, pnpm workspace, governance docs | ZCode source monorepo; own `AGENTS.md`/`CONTEXT.md`/`DESIGN.md` govern inside |
| onyx | Built app (`Onyx.exe`, Chromium packs) plus `SOURCE/` | VS Code OSS lineage; earlier Qoder-based build retired |
| codeix | `layout/` plus `window.json` only | Codex MSIX lineage; browser seat Chromix |
| gsx-cli | Full agent workspace tree (19 entries) | opencode/MiMoCode lineage; `#` alias retired |
| zingma | `SOURCE/` plus `window.json` | Qoder Quest/agents extracted window |
| sonar | `merger/` plus `window.json` (not empty) | Reserved DeepSeek Harness seat |
| zenix | `SOURCE/` plus `window.json` | Claude Desktop extraction; name Zenix |
| merger | Single `windows.lnk` | Merged-window utility seat shortcut |
| vs-ext | Single Anthropic Claude Code `.vsix` (win32-x64) | Extension payload seat |

Corrections carried by the `docs/` seat pages, flagged rather
than smoothed over: sonar is not empty live; codeix top level is
layout-led, not MSIX-tree-led; onyx is built-app plus source, not
source-only; vs-ext and merger are single-file utility seats.

### Payloads, mods, hooks, and skills

`payloads/` carries ten live categories matching its top level:
`agents`, `commands`, `extras`, `hooks`, `loops`, `mcps`,
`mods`, `plugins`, `settings`, and `skills`, plus `CONFLICT.md`
(conflict policy) and a library `README.md`. The `skills/`
listing runs past 120 entries (read truncated during the final
pass), so this README asserts no total. Tooling attached to the
library: `scripts/check-mods.mjs` for the `mods/` category and
`scripts/merge_cct_skills.sh` for skill merges under the conflict
policy. Each payload self-documents inside its own directory;
workspace documentation indexes the library surface only.

### Effort slider, archaeology, and parked work

`slider/effort/` (15 live entries: `docs`, `lib`, `preview`,
`test`, package/install files) hosts the adopted
`dsh-claude-effort-slider` plugin (v0.9.4 lineage, MIT). Research
items R-07 (slider reverse-engineering) and R-08 (Claude Code
effort-slider archaeology) are its provenance record. Honest
status, restated from the decision record: the plugin belongs to
the Sonar/DSH seat natively; Sonar integration and the Zenix port
are **parked by decision**, not in progress. Adoption-era test
totals are history; current test state requires a fresh recorded
run of `slider/effort/test/`.

### Research programmes touching this workspace

| Programme | Launcher-side relevance |
|---|---|
| R-05 CodeFusion per-part research (64 sections) | The product research record for seats and parts |
| R-06 Seven-seats reverse engineering | Seat extraction/provenance evidence |
| R-07/R-08 Effort-slider RE and archaeology | Slider adoption basis |
| R-09 Deleted-docs recovery | Archive discipline behind `docs/` history |
| R-10 Workspace rename + git recovery | `code-fusion/` becomes `code/`; pins and remotes follow `.gitmodules` |
| Continual-learning stacks (plan 4.8a) | Harness-facing consequence: long-session behaviour must not assume consolidation that was explicitly not performed |
| Context rot / lost-in-the-middle (engine-side) | Harness implication recorded in the plan: context compaction and retrieval are harness concerns alongside engine attention design |

### Training and generation WIP visible from the harness

The harness does not train models, but its roadmap inherits
engine work-in-progress honestly: Sunforge native low-bit
pre-training (D-62, measurement-gated), Loop Quantization Track B
(never implemented anywhere; engine-side research), NCM/DSpine
integration (engine-side, harness owns the interaction loop
around them), EAIN neuron research (engine-side unit design;
continual stacks stay unconsolidated by ruling), and MX/K-shift
ladder waves (engine-side). Items are labeled work in progress
until engine measured evidence exists; harness documentation
does not upgrade them.

### Reference library and documents

Operator snapshot `_archive/_draft/` inventory relevant here:
`BLUEPRINT.md` (project map), master plan (mechanism registry:
EAIN, NCM, DSpine, attention formula, benchmarks), research
index (R-05 to R-10 launcher items above), governance plan,
session plans, `docs/operation-clean/` decisions digest source,
`review-tracking/` master plan and defect records, and the
recovered `_archive/docs/` set. Live registry and folder
listings win over snapshot prose wherever they disagree.

### Logo assets

README logos come from the operator asset library
`D:\_archive\assets\pics\ORIGIN_REF/` (CodeFusion entries
`CF_00.png`, `CF_01.png`, `CF_C.jpg`; Fusion `F_00.png`;
Transformers `TF.png`, `TF_00.png`; ORIGIN variants). The copy
used by this README header lives at `docs/assets/logo.jpg`.

## Source-of-truth audit (2026-12-29)

Living statements in this file were re-checked against current
sources; dated sections keep era labels.

| Topic | Source of truth | Value at audit |
|---|---|---|
| Registry and aliases | `arch/windows.json` plus consistency gate | 13-check gate; every alias resolves to exactly one seat |
| Seat shapes | Live `windows/` listings | ingot 48, onyx 26, gsx-cli 19, codeix 2, zingma 2, sonar 2, zenix 2, merger 1, vs-ext 1 top-level entries |
| Payloads | Live `payloads/` listing | 10 categories; skills listing past 120 entries (no total asserted) |
| Slider | Live `slider/effort/` listing | 15 entries; Sonar integration and Zenix port parked by decision |
| Plan references | Presence-checked | The single grind-tree reference resolves via the superproject plan-record summary in `fusion/docs/telemetry-and-planning/` |
| Licence | Root `LICENSE` (MIT) | Mirrored at `licenses/LICENSE` |

Counts in dated sections of this file describe their refresh
era. Current counts are the live listings above, re-read in the
quoting change.

## 🧾 Colophon

| Fact | Value |
|---|---|
| Document | code/README.md |
| Audience | users and contributors |
| Counts verified | 2026-12-06 against the live tree |

Verify the gate yourself: `node scripts/rebrand/check-consistency.mjs` (13/13 checks). Registry
and seat facts are defined by `arch/windows.json` and the derived `window.json` files, not by
this README.

---

## Documentation programme status (2026-12-17)

The launcher documentation set under `docs/` is complete: nine
categories, with the set index (`docs/README.md`) exceeding 256
lines and every markdown page at least 128 lines. Seat pages
carry live top-level listings, which correct several older
summaries in this file where eras differ:

| Seat | Live shape (from `docs/` seat pages) |
|---|---|
| ingot | 48 top-level entries, full monorepo with own governance files |
| onyx | Built app (`Onyx.exe`, Chromium packs) plus `SOURCE/` |
| codeix | `layout/` plus `window.json` only at top level |
| gsx-cli | Full agent workspace tree (19 top-level entries) |
| zingma | `SOURCE/` plus `window.json` |
| sonar | `merger/` plus `window.json` (not empty) |
| zenix | `SOURCE/` plus `window.json` |
| merger | Single `windows.lnk` shortcut (seat); root `merger/` is the utility tree |
| vs-ext | Single `Anthropic.claude-code-2.1.322@win32-x64.vsix` payload |

Registry facts remain defined by `arch/windows.json`; derived
`window.json` files are regenerated by
`scripts/rebrand/sync-window-json.mjs`, never hand-edited. The
payload `skills/` listing runs past 120 entries, so this README
asserts no payload total. The effort slider lives at
`slider/effort/`; its Sonar integration and Zenix port remain
parked by recorded decision.

**Recent-commit audit (2026-12-18).** Already reflected in the
`docs/` set and re-verified live: the Ingot launch-contract
validator and the Onyx editor-seat smoke check (with unit tests)
were merged before this documentation pass and are the seam
guards indexed in `docs/scripts-and-rebrand/`; dependabot grouped
bumps landed before the docs commits; stale remote links were
corrected in own documentation only, with vendored payload
contents untouched. Seat top-level counts re-read at audit match
the seat pages exactly (ingot 48, onyx 26, gsx-cli 19, codeix 2,
zingma 2, sonar 2, zenix 2, merger 1, vs-ext 1), and no seat-shape
change has landed since. Remaining launcher-side work is the
parked slider integrations (Sonar and Zenix, by decision) and
engine-side programmes (VL-JEPA research recorded in the
superproject set, not implemented; training waves and backend
verification owned by the engine records).
