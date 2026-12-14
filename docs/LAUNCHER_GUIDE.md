# Launcher Guide

## Launch

```powershell
.\launch.ps1 studio
.\launch.ps1 max
```

- No argument: list all seven parts with status.
- Codename or alias resolves through `arch/windows.json`
  (for example `studio` -> Onyx, `max` -> Ingot).
- Only Ingot (`pnpm dev:desktop`) and Onyx (`Onyx.exe`) start processes;
  other seats report contents and status. Unknown names print the known
  list and exit with code 1 (fail loud).

## Consistency gate

```powershell
node scripts/rebrand/check-consistency.mjs
```

Thirteen checks: registry parses, folders exist or are intentionally empty,
aliases unique, alias ladder order, layouts, cards 1:1, derived
`window.json` files not hand-edited, folder facts.

Regenerate derived window files after registry changes:

```powershell
python scripts/rebrand/sync-window-json.mjs
```

## Progress entries

Append short dated entries to `PROGRESS.md` after each landing:
summary, commit hash, tests run, remaining blocker in one line.
