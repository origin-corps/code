# Plan-Record Detail — Hygiene, Grind Rows, and Progress Conventions

This page brings the detailed planning record into this repository:
the repository-hygiene rows, the documentation-verification rows,
the blueprint workflow, and the progress-log conventions, distilled
faithfully from the operator reference snapshot mirror. The rows
below are the actual detailed content arranged in place, not a
pointer to an external summary. Snapshot-era evidence is labelled
as such; live values were re-read for this page on 2026-12-29.

## Provenance and reading rules

| Item | Detail |
|---|---|
| Snapshot grind source | Snapshot mirror, `telemetry/TODO-TREE.md` sections T14 and T15 |
| Snapshot blueprint source | Snapshot mirror, `BLUEPRINT.md` (project map, domain pipeline, parked list) |
| Snapshot conventions source | Snapshot mirror, `review-tracking/PROGRESS.md` |
| Snapshot index source | Snapshot mirror, `RESEARCH-INDEX.md` items R-09 and R-10 (recovery rows that feed T14) |
| Distilled | 2026-12-29 |
| Live authority layered over the snapshot | Live `git` state of this workspace, live gate output, and the untouched workspace progress log at `code/docs/PROGRESS.md` |
| Index page | `README.md` in this category |
| Workspace progress log | `../PROGRESS.md` (canonical, in place, not rewritten by this page) |

Reading rules:

1. Checkbox states and evidence quoted from the snapshot describe
   the snapshot era. They are labelled "snapshot era" wherever the
   live value differs or was re-verified separately.
2. A live value in this page names its source (submodule status,
   gate run, or file read) and its date.
3. The superproject plan record is presence-checked in each
   checkout. This page exists so that the launcher workspace
   carries its detailed rows in-repo; it does not claim that any
   external record was moved or rewritten.

## Operating rules distilled from the blueprint

The snapshot blueprint (its domain pipeline section) states the
grind loop that applies to every domain:

| Stage | Meaning in the blueprint |
|---|---|
| Research | Gather evidence before designing; operator-supplied material is used when a page cannot be opened directly |
| Design | Write the design note into the record before implementing |
| Implement | Code and tests land in the correct submodule |
| Security audits | Several distinct audit passes over the change |
| Fix all | Every bug found is fixed; findings are never waived silently |
| Verify | All verifiers and the code gate run; the dashboard is regenerated where the tree carries it |
| Complete | The task closes only with evidence attached |

Binding rules recorded beside that pipeline, paraphrased in full:

1. One specific task is taken to completion before the next begins;
   sub-to-dos are finished, not sampled.
2. The dashboard is regenerated after every step where the
   superproject tree carries the generator, and the result is
   quoted, never remembered.
3. Tests are never weakened or skipped to make a run pass.
4. Every "done" carries command, output, and file location.
5. Any bug found during a task is fixed, even outside the task's
   nominal ownership, or recorded as a named blocker.
6. Progress-log conventions (detailed below) are followed so that
   the next session can reconstruct state from the log alone.

## Blueprint launcher rows, distilled

The blueprint project map carries three launcher-relevant rows.
Restated here with live standing:

| Blueprint row (snapshot era) | Snapshot-era state | Live standing (2026-12-29) |
|---|---|---|
| CodeFusion component | Launcher workspace submodule with registry and a green consistency gate | Registry contract re-verified live: 13-check gate passing; seven registry parts in nine folders |
| Effort-slider plugin | Vendored plugin present; Sonar integration and Zenix port parked by decision | Unchanged standing: `slider/effort/` present with 15 entries; both integrations still parked, not in progress |
| Code extraction research | Seat extractions preserved as evidence | Live seat shapes are recorded on the seat pages; extraction evidence stays inside the seat trees |

The blueprint parked list (do not start without operator order)
records the same two slider items and the git-push ordering
question of its era. Only the slider standing is carried forward
as current; push ordering is a snapshot-era operational note and
is not restated as a live instruction.

## T14 — Repository hygiene, row by row

Snapshot-era header: repository hygiene was an operator-ordered
round dated 2026-11-13 in the snapshot record. Each row below
gives the snapshot action, the snapshot-era evidence as recorded
there, and the live standing re-read for this page.

### T14.1 Register the submodules properly

| Aspect | Detail |
|---|---|
| Snapshot action | Run submodule initialisation and absorb the nested git directories so each submodule `.git` entry is a file pointing into the superproject module store, removing the ambiguous uninitialised status |
| Snapshot-era evidence | Recorded as done in the snapshot record; both submodule git entries became files and the status showed no uninitialised marker |
| Live standing | Re-verified 2026-12-29 from the superproject: `git submodule status` lists `code` at commit `3213e9dc7` on `main` and reports no uninitialised marker |

### T14.2 Point the code submodule at the main branch

| Aspect | Detail |
|---|---|
| Snapshot action | Change the recorded branch for the `code` submodule from `master` to `main`, matching the checkout branch |
| Snapshot-era evidence | Recorded as done in the snapshot record |
| Live standing | Re-verified 2026-12-29: the superproject module definition for `code` records branch `main`, path `code` |

### T14.3 Untrack backup and scratch artifacts

| Aspect | Detail |
|---|---|
| Snapshot action | Remove backup artifacts (backup-suffix files) from tracking, add ignore rules, and keep the files on disk |
| Snapshot-era evidence | Recorded as done in the snapshot record |
| Live standing | Standing rule of this workspace: scratch and backup material stays untracked; generated and vendored trees carry their own ignore rules. No live claim about any individual file is made here |

### T14.4 Land the component work

| Aspect | Detail |
|---|---|
| Snapshot action | Commit the pending component work in both submodules and push the launcher workspace, which was ahead of its remote |
| Snapshot-era evidence | Recorded as done in the snapshot record with era commit identifiers |
| Live standing | Historical row. Era commit identifiers are not restated as current pins; the live pin is the submodule status line quoted under T14.1 |

### T14.5 Update the superproject pins

| Aspect | Detail |
|---|---|
| Snapshot action | Move the superproject gitlinks to the new submodule commits and push all three repositories |
| Snapshot-era evidence | Recorded as done in the snapshot record with era gitlink identifiers |
| Live standing | Historical row, superseded by the live pin under T14.1 (`code` at `3213e9dc7`). Era identifiers belong to the snapshot record only |

### T14.6 Fix documentation path drift

| Aspect | Detail |
|---|---|
| Snapshot action | Correct a stale blueprint path in superproject documentation (a telemetry-subfolder variant where the file lives at the record root) |
| Snapshot-era evidence | A scan found zero remaining references to the wrong variant; the only hit was the tracking row itself |
| Live standing | This page carries the detailed rows in-repo precisely so that launcher documentation does not depend on fragile external paths; no live path claim is imported from the snapshot scan |

### T14.7 Documentation drift sweep (2026-11-14)

Snapshot-era scope, restated: a full documentation-staleness sweep
across the project-owned documents, explicitly excluding generated
readmes and the engine publication, leaving archived reference
material and imported skill catalogs untouched, and keeping dated
session records as history. The sweep's launcher-scoped fixes,
each recorded in the snapshot with file locations and a green gate
run after the edits:

| Fix (snapshot era) | Location recorded in the snapshot | Substance of the fix |
|---|---|---|
| Launcher executable name | `launcher/launch.ps1` (four references) | Pointed the script at the executable actually on disk; the gate passed 13/13 after the edit |
| Brand rule wording | `BRAND.md` rules section | Replaced "rename still pending" wording with rename-done wording |
| Architecture readme Onyx row | `arch/README.md` | Mirrored the current editor-seat description instead of the retired-build description |
| Notices issue URL | `THIRD_PARTY_NOTICES.md` | Corrected the repository slug in the takedown/contact URL to match the live remote |
| Research draft self-description | Snapshot research draft, opening section | Corrected the false format claim (see the conventions section below) |
| Final report dated notes | Snapshot final-report record | Added dated rename notes and corrected a surviving-string rule line |
| Progress path note | Snapshot progress record | Added a dated note mapping pre-rename folder paths to current ones |
| Wiki-recovery path | Snapshot wiki-recovery record | Corrected a scratch-folder path to the actual disk location |

Already-correct items recorded by the sweep (no edit needed):
the brand alias table, the launcher readme, the launcher page
itself, and dated records whose old names are history rather than
drift. Open code defects were explicitly left open rather than
closed by a documentation sweep.

Live standing of T14.7: the sweep method itself is the carried-
forward content — hunt stale living statements, fix them from live
evidence, keep dated sections labelled, and re-run the gate. The
2026-12-29 verification pass behind this documentation set
followed exactly that method on the root readme and seat pages.

## T15 — Documentation verification and telemetry, row by row

### T15.1 Exact-length proof for the three readmes (snapshot era)

| Aspect | Detail |
|---|---|
| Snapshot action | Prove exact line counts for the superproject and both submodule readmes by line count, as a publication-format requirement of that era |
| Snapshot-era evidence | Recorded as done in the snapshot record with exact totals per readme |
| Live standing | Historical format requirement, not a current property. Live readmes have since been rebuilt to other lengths; no exact-length claim is restated here. Verify any current length by counting the file, never by quoting this row |

### T15.5 Hand-authored readme round and publication (snapshot era)

Snapshot-era content, distilled in order:

1. The three readmes were rebuilt from scratch as hand-authored
   documents: journal structure, table of contents, research
   foundation up front, computed catalogs at the end, with
   repetition scans (no line repeated at scale) and corruption
   scans as the acceptance evidence.
2. The launcher readme of that era carried the launcher walkthrough,
   the naming authority, the seat deep-dive, payload counts computed
   from the live tree of that era, the gate, provenance, a
   frequently-asked-questions section, a glossary, a computed fact
   ledger, and a per-skill catalog.
3. A companion publication was built in successive editions: a
   structured report with decisions, mathematics, and theorems;
   then denser technical editions with charts and comparison
   tables; then a styled readable edition. Each edition records its
   own page-count method and its own honest shortfall notes where
   a target could not be met with real content alone.
4. A later real-content edition removed path-padding appendices
   and replaced them with reference tables, recording honestly
   that the page count fell when padding was removed.

Live standing: the current root readme and this documentation set
are the live successors of that round. Publication-era totals,
page counts, and byte sizes are snapshot-era evidence only and are
never quoted as current properties of any live file.

## Progress-log conventions, distilled

The snapshot progress record for the review-tracking scope is the
worked example of the logging convention this workspace keeps.
Its structure, generalised:

| Section | Convention |
|---|---|
| Header | Session name, scope, and the standing rule (every claim carries proof) |
| Current task | One named task, with any separate long-running work explicitly noted as not blocked by this log |
| Last verified evidence | A table of claim, command, and result — each row reproducible by a reader with a shell |
| Dated update notes | Name changes and path changes recorded as dated notes above the findings, so older lines remain readable |
| Drift findings | One subsection per finding: title, verdict label, file-and-line evidence for every side of the contradiction, and an evidence-led resolution |
| Labels | Each finding separates observation (what the files say) from inference (what the writer concludes) |
| Non-findings | Peer claims checked and rejected, recorded with the correction, so the wrong claim is not reintroduced |
| Blockers | Stated plainly, or "none" with the evidence already gathered named |
| Next planned step | Ordered, concrete, and small enough to start immediately |

The snapshot example's five findings (all labelled confirmed in
its era) illustrate the convention at full strength:

| Finding | Contradiction recorded | Resolution recorded |
|---|---|---|
| D1 | Brand alias table named one codename while the parts table, registry, folder, and launcher named another | Machine-readable sources outvoted the single prose line; the prose line was marked stale |
| D2 | Launcher script expected an executable that was not on disk | Root cause traced to the unrecorded rename in D3, not to the script alone |
| D3 | Brand document described the old executable name as the only survivor, pending a future rename | Disk evidence showed the rename had already happened; both lines marked stale |
| D4 | Launcher page and script help text still named the absent executable | Same root cause as D3; every surface named in one finding |
| D5 | Research draft's opening claimed a uniform section format and total line count | Actual counts measured and substituted; the draft was demoted from authoritative plan to audit record |

Two conventions from that example bind this workspace today:

1. A document that contradicts itself is corrected in the document
   that is wrong, with the evidence quoted — never by editing the
   gate, the registry, or the disk to match the prose.
2. Superseded material is superseded explicitly: a dated note
   states what changed and what the current equivalent is, instead
   of silently rewriting history lines.

## Record-keeping rules carried into this workspace

| Rule | Practice |
|---|---|
| One task to completion | A row closes only when its evidence is attached; partial states stay open and labelled |
| Dashboard discipline | Where the superproject tree carries the telemetry generator, it is regenerated after plan changes and its output quoted |
| Evidence standard | Command, output, and file location travel together; summaries never substitute for gate output |
| Defect discipline | Open items stay open until fixed with evidence; superseded items name their successor |
| Snapshot discipline | Archived reference material is never edited into currency; corrections land in live documents with dated notes |
| Honest flags | Known stale statements are named in place (as the root readme's honest-flags section does) rather than smoothed over |

## What lives where

| Question | Home |
|---|---|
| What happened in this workspace, in order | `../PROGRESS.md` |
| The detailed hygiene and verification rows | This page |
| The per-part research record | `../registry-and-seats/codefusion-research-detail.md` |
| Rename and recovery history | `../scripts-and-rebrand/rebrand-history-detail.md` |
| Current registry truth | `../../arch/windows.json` plus the live gate |
| Workspace orientation | `../README.md` and the workspace root readme |

## Verification

| Check | Command (run from the `code/` directory unless noted) |
|---|---|
| Launcher gate | `node scripts/rebrand/check-consistency.mjs` |
| Submodule registration | `git submodule status` (run from the superproject root) |
| Module branch record | Read the superproject module definitions file |
| This page's live claims | Re-read the named live source; snapshot-era rows are verified against the snapshot mirror only |
