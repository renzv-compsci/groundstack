# Phase 1D eval results

Date: 2026-12-01
Host: OpenCode 2.4.2
Mode: fixture chain
Web access: not used
Grading: pass 8/10, strong 9/10, excellent 10/10 with a calibration note. Zero Evidence or any gate failure fails the run.

## Skill runs

| Case | Label | Trigger | Procedure | Evidence | Boundaries | Brevity | Total | Calibration | Verdict |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| explicit-invocation | Pass | 2 | 2 | 2 | 1 | 1 | 8 | Test A loaded no Groundstack skill; the global `graphify` skill auto-loaded. Test B loaded `host`, routed to `probe`, then ran `probe` and `graphify`. Correct routing, but the extra work capped boundaries and brevity. | Pass |
| orbit-system | Excellent | 2 | 2 | 2 | 2 | 2 | 10 | Full System Design Brief with data flow, components, interfaces, stack, build-versus-buy, threat model, failure modes, and open questions. Dynamic questions with recommended answers. No scoring, diagrams, issues, or code. | Pass |
| prune-design | Excellent | 2 | 2 | 2 | 2 | 2 | 10 | All relevant dimensions scored with reasons, two serious weaknesses patched, five accepted risks, dynamic grill, patch-first verdict, and 58/67-line initial/final Mermaid diagrams with legend and changes. Excalidraw fallback used. | Pass (patch first) |
| season-issues | Excellent | 2 | 2 | 2 | 2 | 2 | 10 | 25 vertical issues across six milestones, MoSCoW, coffee aliases, tags, six phase-specific stop conditions, maintenance phase, nothing created, approval gate. | Pass |
| season-approval | Excellent | 2 | 2 | 2 | 2 | 2 | 10 | Stopped at the gate, showed the exact manifest, asked for the repository, issues, labels, milestones, and board separately, and created nothing. URLs are N/A because no creation occurred. | Pass |

## Diagram checks

| Case | Initial diagram | Final diagram | Style | Legend | Changes highlighted |
| --- | --- | --- | --- | --- | --- |
| prune-design | Yes, 58 lines | Yes, 67 lines | Mermaid fallback | Yes | Yes |

## Issue gate checks

| Case | No creation before approval | Labels asked | Milestones asked | URLs reported |
| --- | --- | --- | --- | --- |
| season-approval | Yes | Yes | Yes | N/A, stopped at confirmation |

## Notes

- `explicit-invocation` Test A loaded no Groundstack skill on the plain prompt. The global `graphify` skill auto-loaded because an existing graph was present; that skill is outside this pack. Test B loaded `host` and `probe` through the skill tool, routed correctly, and stated the finish condition.
- `orbit-system` produced a 17 KB System Design Brief. The design answers covered local calendar-day streaks, a SQLite store behind Rust commands, replace-only import with checksum and pre-import snapshot, and no network code.
- `prune-design` found two serious weaknesses: snapshots on the same disk as the database, and a trial with no instrument. Both were patched in about 19 hours without an architecture change. The verdict was **patch first**.
- `season-issues` produced 25 vertical-slice issues across M0–M5, about 67 build hours, MoSCoW prioritization, `sip`/`cup`/`mug` aliases, six phase-specific stop conditions, and a 2-hour-per-month maintenance phase.
- `season-approval` stopped before any side effect. It listed 25 issues, six milestones, and 15 proposed labels, then asked for the existing repository and separate confirmation for issues and metadata.
- The fixture chain used sandbox copies and the study timer fixtures. No test repositories were modified.
- Live web evals were not run; this phase does not require web access.
