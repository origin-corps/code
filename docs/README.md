# CodeFusion Documentation

CodeFusion is the Windows launcher workspace of the Fusion superproject.
Documentation in this folder is English-only.

| Document | Purpose |
|---|---|
| `README.md` (this file) | Workspace map and seat inventory |
| `LAUNCHER_GUIDE.md` | Launch commands, alias resolution, consistency gate |
| `PROGRESS.md` | Short append-only progress log (newest on top) |
| `../THIRD_PARTY_NOTICES.md` | Authoritative inventory of vendored third-party components and licenses |

## Seats

| Codename | Alias | Folder | Status |
|---|---|---|---|
| Zingma | Lite | `windows/zingma` | present |
| Sonar | Plus | `windows/sonar` | empty folder; effort-slider plugin payload |
| Codeix | Pro | `windows/codeix` | present |
| Onyx | Studio | `windows/onyx` | present |
| Ingot | Max | `windows/ingot` | present |
| Zenix | Ultra | `windows/zenix` | present |
| GSX-CLI | retired | `windows/gsx-cli` | present |
| merger | utility | `windows/merger/` | present |
| vs-ext | utility | `windows/vs-ext/` | present |

Registry source of truth: `arch/windows.json`.
Consistency gate: `node scripts/rebrand/check-consistency.mjs` (13/13).

## Canonical links

- Launcher: https://github.com/origin-corps/code
- Engine: https://github.com/origin-corps/transformers
- Superproject: https://github.com/origin-corps/fusion

Legacy `origin-labs-ai` URLs redirect to `origin-corps`. Vendored payload
contents keep their upstream links and licenses unchanged.
