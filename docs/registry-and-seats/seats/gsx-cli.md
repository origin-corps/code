# Seat: gsx-cli

| Fact | Value |
|---|---|
| Folder | `windows/gsx-cli/` (from the `code/` root) |
| Parent index | `../README.md` |
| Registry | `arch/windows.json` |
| Kind | Agent workspace repository (opencode lineage) |
| Live top-level entries | 19 (read during the final documentation pass) |
| Seat-specific guard | Consistency-gate folder checks |

## Live top level, entry by entry

| Entry | Kind |
|---|---|
| `.claude-plugin/` | Directory |
| `.claude/` | Directory |
| `.devcontainer/` | Directory |
| `.github/` | Directory (CI and workflow definitions) |
| `.vscode/` | Directory |
| `examples/` | Directory |
| `mods/` | Directory |
| `plugins/` | Directory |
| `Script/` | Directory |
| `scripts/` | Directory |
| `.gitattributes` | File |
| `.gitignore` | File |
| `CHANGELOG.md` | Changelog (seat-canonical) |
| `CLAUDE.md` | Seat-canonical agent guidance |
| `demo.gif` | Demonstration media |
| `feed.xml` | Feed file |
| `LICENSE.md` | License file |
| `README.md` | Seat readme (canonical for the seat) |
| `SECURITY.md` | Security policy (seat-canonical) |

## Identity

Gsx-cli is an opencode workspace in the MiMoCode source lineage: a
working agent-tooling repository that lives in the workspace as a
seat, with its own plugin, mod, example, and script trees.

## Alias fact most often misquoted

The `#` alias seat is retired. The alias ladder runs Lite, Plus,
Pro, Studio, Max, Ultra with no `#` entry. Gate checks 3 and 4 prove
the two halves of that statement mechanically on every run: every
alias resolves to exactly one part, and every assigned alias is on
the ladder.

## Internal governance (seat-owned, by reference)

The seat's own `CLAUDE.md` carries binding internal rules for work
inside this tree, including its GitHub Actions hardening
requirements for workflows that invoke Claude (runner selection,
egress allow-listing, permission mode, and a hardening checker).
Those rules bind work inside gsx-cli. They are indexed here by
reference only; workspace-level policy remains the registry, the
gate, and the superproject discipline documents. Restating seat
rules in workspace documentation would fork them.

## Documentation stance

- Seat-canonical texts: `README.md`, `CLAUDE.md`, `CHANGELOG.md`,
  `SECURITY.md` inside the seat.
- This page records identity, live shape, and the alias retirement.
- Registry assignment in `arch/windows.json` is the truth for how
  the launcher reaches this seat.

## Verification

1. Registry assignment and ladder: `arch/windows.json` plus gate
   checks 3–4.
2. Workspace health: `node scripts/rebrand/check-consistency.mjs`.
3. Seat-internal claims: the seat's own files, read in the change
   that quotes them.

## Cross-references

Parent index: `../README.md`. Gate: `../../scripts-and-rebrand/README.md`.
Payload mods counterpart: `../../payloads-and-skills/README.md`.

## Detailed annex 2: alias-retirement evidence pack

| Evidence | Source |
|---|---|
| Ladder assignments | `arch/windows.json` |
| Exactly-one-target rule | Gate resolution checks |
| Seat shape | Live top-level listing (19 entries) |
| Internal rules | Seat `CLAUDE.md`, cited by reference |

## Seat-touching change checklist

- [ ] Seat-canonical files read in this change.
- [ ] Registry entry quoted exactly.
- [ ] Gate run recorded all-pass.
- [ ] No seat rule restated as workspace policy.
- [ ] Alias sentences cite gate evidence.

## Cross-reference closure (annex 2)

Parent index: `../README.md`. Payloads:
`../../payloads-and-skills/README.md`. Gate:
`../../scripts-and-rebrand/README.md`. Superproject map:
`fusion/docs/code-launcher/README.md`.

## Detailed annex: internal-rule boundary, stated once

Work inside gsx-cli follows the seat's own canonical files.
Workspace documentation indexes those files; it does not restate
their operational rules, for three reasons:

1. Restated rules drift from the seat files that actually govern.
2. The seat's workflow-hardening rules are specific to workflows
   inside this tree and would mislead if generalized.
3. The registry seam is the workspace's concern; seat internals
   are the seat's concern.

## Alias retirement, evidence form

| Claim | Evidence |
|---|---|
| The `#` alias is retired | Gate ladder check passes with no `#` assignment |
| Ladder is Lite through Ultra | `arch/windows.json` assignments |
| Every alias has exactly one target | Gate resolution checks |

A documentation sentence about aliases that cannot cite these
three evidences is not ready to merge.

## Seat-canonical files, reading order for seat-internal work

1. `README.md` — seat overview and entry points.
2. `CLAUDE.md` — binding internal guidance for agents and
   maintainers inside this tree.
3. `CHANGELOG.md` — dated history; quote with dates.
4. `SECURITY.md` — reporting and handling policy.
5. `examples/`, `mods/`, `plugins/`, `scripts/` — working trees,
   read at their own level before modification.

## Verification checklist (seat-touching changes)

- [ ] Seat-canonical files read in the quoting change.
- [ ] Registry entry quoted from `arch/windows.json`.
- [ ] Gate run recorded with all-pass output.
- [ ] No seat-internal rule restated as workspace policy.

## Cross-reference closure (expanded)

Parent index: `../README.md`. Payloads:
`../../payloads-and-skills/README.md`. Gate:
`../../scripts-and-rebrand/README.md`. Superproject map:
`fusion/docs/code-launcher/README.md`.
