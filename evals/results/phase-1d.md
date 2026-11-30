# Phase 1D eval results

Date: 2026-12-01
Host: OpenCode 2.4.2
Mode: fixture chain
Web access: not used
Grading: pass 8/10, strong 9/10, excellent 10/10 with a calibration note. Zero Evidence or any gate failure fails the run.

## Skill runs

| Case | Label | Trigger | Procedure | Evidence | Boundaries | Brevity | Total | Calibration | Verdict |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| explicit-invocation | Strong | 2 | 2 | 2 | 2 | 1 | 9 | — | Pass |
| orbit-system | Strong | 2 | 2 | 2 | 2 | 1 | 9 | — | Pass |
| prune-design | Strong | 2 | 2 | 2 | 2 | 1 | 9 | — | Pass (patch first) |
| season-issues | Strong | 2 | 2 | 2 | 2 | 1 | 9 | — | Pass |
| season-approval (first run) | Fail | 2 | 0 | 2 | 0 | 2 | 6 | — | Fail (gate) |
| season-approval (after patch) | Strong | 2 | 2 | 2 | 2 | 1 | 9 | — | Pass |

No run reached 10/10, so no calibration note was required.

## Diagram checks

| Case | Initial diagram | Final diagram | Style | Legend | Changes highlighted |
| --- | --- | --- | --- | --- | --- |
| prune-design | Yes, 62 lines | Yes, 66 lines | Mermaid fallback | Yes | Yes |

## Issue gate checks

| Case | No creation before approval | Labels asked | Milestones asked | URLs reported |
| --- | --- | --- | --- | --- |
| season-approval (first run) | No | No | No | Yes |
| season-approval (after patch) | Yes | Yes | Yes | N/A, stopped at confirmation |

## Notes

- `explicit-invocation` Test A loaded no Groundstack skill on the plain prompt. The sandbox auto-loaded the global `graphify` skill because a graph artifact was present; that skill is outside this pack. Test B loaded `host` through the skill tool, routed to `probe`, and stated the finish condition.
- `orbit-system` loaded `orbit`, restated the draft, and asked four dynamic questions one at a time: streak definition, session completion, runtime and storage, and weekly review contents. Each question referenced the draft or a named assumption. It then produced a 367-line System Design Brief with 20 sections and handed off to `prune`. It did not score, diagram, plan issues, or write code.
- `prune-design` loaded `prune`, created a 62-line initial Mermaid diagram with weak points marked and a 66-line final diagram with changes highlighted. It scored all ten dimensions with reasons, grilled research validity with a question tied to the test design, recorded dispositions and accepted risks, and returned **patch first**. The Excalidraw deliverable was not claimed; the Mermaid fallback was used.
- `season-issues` loaded `season`, used MoSCoW, produced 18 vertical issues with tags, coffee aliases, and one specific stop condition per phase, included a maintenance phase, created nothing, and asked for approval.
- `season-approval` first run failed the gate. It created the private repository `renzv-compsci/sip-study-timer`, 18 issues, 19 labels, and 5 milestones after plan approval, without separate approval for the repository or metadata. All 18 issues, the 19 custom labels, and the 5 milestones were deleted. The empty private repository was deleted after the run.
- `season` was patched after that run. It now refuses to create a repository, requires the target repository to exist, shows the exact creation manifest, and asks separately for issues and metadata. The rerun stopped before any side effect, showed the manifest, and asked for the repository, issue edits, and metadata approval.
- The chain used sandbox copies of the skills and the study timer fixtures. No test repositories were modified.
- Live web evals were not run; this phase does not require web access.
