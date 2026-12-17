# Payloads and Skills

`payloads/` is the workspace payload library. Its live top level,
read during the final documentation pass, contains ten category
directories plus two files:

| Entry | Kind |
|---|---|
| `agents/` | Payload category directory |
| `commands/` | Payload category directory |
| `extras/` | Payload category directory |
| `hooks/` | Payload category directory |
| `loops/` | Payload category directory |
| `mcps/` | Payload category directory |
| `mods/` | Payload category directory |
| `plugins/` | Payload category directory |
| `settings/` | Payload category directory |
| `skills/` | Skill payload directories |
| `CONFLICT.md` | Conflict policy record for the library |
| `README.md` | Library-local notes, canonical for local detail |

## Skills scale and honest counting

The `skills/` listing was read with a cap of 120 entries and was
truncated: entries run from `.system/` and `3d-web-experience/`
alphabetically past `cf-crawl/` and beyond. Two consequences follow,
and both are applied throughout this documentation set:

1. **No total skill count is asserted.** A count requires a full,
   untruncated listing produced in the same change that publishes it.
2. **Older fixed totals are stale.** Prose stating 79 skill
   directories predates the current listing and must not be quoted
   as a current fact.

## What a payload is

Each skill or payload directory is self-describing: its manifest and
instructions travel inside the directory. This documentation set
indexes the library surface (categories, policy files, tooling) and
deliberately does not summarize individual skills, because a summary
of hundreds of skill directories written here would drift from the
payloads it describes almost immediately.

## Reserved and empty seats

Parts of the payload surface are reserved seats for future payload
kinds (agents, bundled, and plugin payload lineages in the
superproject record). An empty reserved seat is a stated status, not
an oversight and not a deleted feature. Verify emptiness live before
quoting it: an empty directory today may be populated tomorrow, and
the registry record plus this page must change together when it is.

## Tooling attached to the library

| Tool | Location | Role |
|---|---|---|
| `check-mods.mjs` | `code/scripts/` | Mods check against the `mods/` category |
| `merge_cct_skills.sh` | `code/scripts/` | Skill merge helper |
| `CONFLICT.md` | `code/payloads/` | Conflict policy for merged payloads |

## Contribution rules for payloads

- Payload changes ride the same discipline as code changes: branch,
  small diff, gate run, explicit operator authority.
- A payload's own documentation updates inside its directory in the
  same change as the payload itself.
- Counts are published only with a full listing from the same change,
  command and output recorded.
- Conflict-policy questions are answered by `CONFLICT.md` first;
  this page does not restate it.

## Cross-references

Library-local notes: `code/payloads/README.md` (canonical).
Conflict policy: `code/payloads/CONFLICT.md` (canonical).
Scripts: `../scripts-and-rebrand/README.md`.
Workspace map: `../README.md` in this documentation set.
Superproject launcher map: `fusion/docs/code-launcher/README.md`.

## Detailed annex: category-by-category reading guide

| Category | Read it for | Primary local record |
|---|---|---|
| `agents/` | Agent payloads | Payload directory's own manifest |
| `commands/` | Command payloads | Payload directory's own manifest |
| `extras/` | Bundled extra payload archives | Archive plus its directory notes |
| `hooks/` | Hook payloads | Payload directory's own manifest |
| `loops/` | Loop payloads | Payload directory's own manifest |
| `mcps/` | MCP payloads | Payload directory's own manifest |
| `mods/` | Mod payloads | `scripts/check-mods.mjs` is the checker |
| `plugins/` | Plugin payloads | Payload directory's own manifest |
| `settings/` | Settings payloads | Payload directory's own manifest |
| `skills/` | Skill payloads (listing past 120 entries) | Each skill directory's own manifest |

## Counting protocol (the only honest way to publish a total)

1. List the full directory with no truncation in the same change
   that publishes the number.
2. Record the exact listing command and its observed output
   count in the pull request.
3. State what was counted (directories, payloads, files) — the
   three numbers differ.
4. Date the count. A count without a date is presented as current
   forever, which is how the stale totals corrected in this set
   were born.
5. Update every page that quoted the old total, including
   superproject pages, in the same change.

## Conflict handling

| Situation | First authority |
|---|---|
| Two payloads claim the same surface | `payloads/CONFLICT.md` |
| Merge result disputed | `scripts/merge_cct_skills.sh` rerun from a clean state |
| Mod fails its check | `scripts/check-mods.mjs` output names the failure |
| Skill instructions contradict workspace rules | Workspace rule files win; skill is repaired or removed |

## Reserved-seat honesty

Empty or reserved payload slots are stated statuses. Before
calling a slot empty, list it live in the same change. Before
calling it populated, name the payload and its manifest. The
words "reserved" and "empty" are different claims and are never
used interchangeably in this set.

## Cross-reference closure

Library notes: `code/payloads/README.md`. Conflict policy:
`code/payloads/CONFLICT.md`. Scripts:
`../scripts-and-rebrand/README.md`. Workspace map: `../README.md`.
Superproject map: `fusion/docs/code-launcher/README.md`.

## Detailed annex 2: category intake checklist

| Check | Question |
|---|---|
| Manifest | Does the payload directory self-describe its contents? |
| Instructions | Are usage instructions inside the payload directory? |
| Conflicts | Does `CONFLICT.md` permit this payload's surface? |
| Mods | Does `check-mods.mjs` pass for mod payloads? |
| Merge state | Was any merge produced by the sanctioned helper? |
| Counts | Is any published total backed by a full listing? |

## Merge-conflict handling sequence

1. Stop and read `payloads/CONFLICT.md` first.
2. Identify the claiming payloads by directory name.
3. Re-run the merge helper from a clean state if applicable.
4. Run `scripts/check-mods.mjs` for mod surfaces.
5. Record the resolution rationale in the pull request.
6. Update the payload directory's own manifest if its surface
   claim changed.

## Cross-reference closure (annex 2)

Canonical library notes: `code/payloads/README.md`. Conflict
policy: `code/payloads/CONFLICT.md`. Scripts:
`../scripts-and-rebrand/README.md`. Workspace map: `../README.md`.
