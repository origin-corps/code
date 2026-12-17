# Seat: onyx

| Fact | Value |
|---|---|
| Folder | `windows/onyx/` (from the `code/` root) |
| Parent index | `../README.md` |
| Registry | `arch/windows.json` |
| Kind | Built application plus source tree |
| Live top-level entries | 26 (read during the final documentation pass) |
| Seat-specific guard | `scripts/rebrand/check-onyx.mjs` (+ test) |

## Live top level, entry by entry

| Entry | Kind |
|---|---|
| `locales/` | Directory |
| `resources/` | Directory |
| `SOURCE/` | Directory (source tree) |
| `tools/` | Directory |
| `chrome_100_percent.pak` | Chromium pack |
| `chrome_200_percent.pak` | Chromium pack |
| `d3dcompiler_47.dll` | DirectX compiler library |
| `debug.log` | Log file present in tree |
| `dxcompiler.dll` | DirectX compiler library |
| `dxil.dll` | DirectX IL library |
| `ffmpeg.dll` | Media library |
| `icudtl.dat` | ICU data |
| `libEGL.dll` | EGL library |
| `libGLESv2.dll` | GLES library |
| `LICENSES.chromium.html` | Chromium licenses page |
| `Onyx.exe` | Built application executable |
| `Qoder.VisualElementsManifest.xml` | Windows visual-elements manifest |
| `resources.pak` | Resource pack |
| `snapshot_blob.bin` | V8 snapshot blob |
| `unins000.dat` | Uninstaller data |
| `unins000.exe` | Uninstaller executable |
| `v8_context_snapshot.bin` | V8 context snapshot |
| `vk_swiftshader_icd.json` | SwiftShader ICD descriptor |
| `vk_swiftshader.dll` | SwiftShader library |
| `vulkan-1.dll` | Vulkan loader |
| `window.json` | Derived window configuration |

## Identity, reconciled with older prose

Older prose describes onyx as a VS Code OSS source seat and the
earlier Qoder-based build as retired. The live listing shows why both
halves of that sentence need care: a built application (`Onyx.exe`
with its Chromium payload set) and a `SOURCE/` tree coexist in the
seat today. The presence of `Qoder.VisualElementsManifest.xml` is a
packaging artifact filename, not evidence that the retired build
line is current.

## Documentation stance

- Upstream-derived documentation stays with the upstream-shaped tree
  inside the seat.
- This page records identity, the built-plus-source coexistence, and
  the correction to source-only prose.
- Executable and pack facts are verified by the seat guard, not by
  this summary.

## Verification

1. Registry assignment: `arch/windows.json`.
2. Seat check: `node scripts/rebrand/check-onyx.mjs` from `code/`,
   with `check-onyx.test.mjs` guarding the check itself.
3. Workspace health: `node scripts/rebrand/check-consistency.mjs`.
4. Retired-build statements must be re-verified against the live
   listing before being quoted as current in any new change.

## Cross-references

Parent index: `../README.md`. Gate and seat scripts:
`../../scripts-and-rebrand/README.md`. Troubleshooting seat
surprises: `../../troubleshooting/README.md`.

## Detailed annex 2: coexistence verification steps

1. List built-app artifacts and source trees separately.
2. Confirm `Onyx.exe` presence from the listing, not prose.
3. Confirm `SOURCE/` presence from the same listing.
4. Run `check-onyx.mjs`; record output.
5. Run the full gate; record output.
6. State any retirement or lineage sentence with its date.

## Cross-reference closure (annex 2)

Parent index: `../README.md`. Scripts:
`../../scripts-and-rebrand/README.md`. Troubleshooting:
`../../troubleshooting/README.md`. Registry:
`../README.md` in this category.

## Detailed annex: built-plus-source coexistence, stated carefully

| Layer | Live evidence | Claim permitted |
|---|---|---|
| Built application | `Onyx.exe` plus Chromium packs and libraries | A built app is present in the seat |
| Source tree | `SOURCE/` directory present | Source material is present; contents need opening |
| Support trees | `locales/`, `resources/`, `tools/` | Support material present at top level |
| Derived config | `window.json` | Generated; registry is authored truth |
| Installer artifacts | `unins000.dat`, `unins000.exe` | Installer presence only; no lifecycle claim |

## Retired-line statements, handled correctly

1. Retirement statements are historical claims with dates.
2. A filename containing an older product name is packaging
   evidence, not proof of a current build line.
3. Before repeating a retirement sentence, re-list the seat and
   check the seat guard (`check-onyx.mjs`).
4. If the live shape changes (source removed, build refreshed),
   this page, the guard expectations, and any superproject
   summary change in the same pull request.

## Verification checklist (seat-touching changes)

- [ ] Live listing compared with the 26-entry table above.
- [ ] `check-onyx.mjs` run; output recorded.
- [ ] Full consistency gate run; all-pass output recorded.
- [ ] No source-only or build-only sentence remains uncorrected.
- [ ] Registry entry quoted from `arch/windows.json`.

## Cross-reference closure (expanded)

Parent index: `../README.md`. Scripts:
`../../scripts-and-rebrand/README.md`. Troubleshooting:
`../../troubleshooting/README.md`. Registry:
`../README.md` in this category.

## Detailed annex 3: coexistence evidence form

| Layer | Evidence required |
|---|---|
| Built app | Executable and pack names from live listing |
| Source tree | `SOURCE/` presence plus opened contents if claimed |
| Support trees | `locales/`, `resources/`, `tools/` listed live |
| Guard | `check-onyx.mjs` output recorded |
| Registry | Entry quoted exactly |

## Cross-reference closure (annex 3)

Parent index: `../README.md`. Scripts:
`../../scripts-and-rebrand/README.md`. Troubleshooting:
`../../troubleshooting/README.md`. Registry:
`../README.md` in this category.
