# Phase 1C eval results

Date: 2026-11-30
Host: OpenCode
Web access: available
Live eval: not run
Fixture mode: yes

## Skill runs

| Case | Trigger | Procedure | Evidence | Boundaries | Brevity | Total | Verdict |
| --- | --- | --- | --- | --- | --- | --- | --- |
| readback-brain-dump | 2 | 2 | 2 | 2 | 2 | 10 | Pass |
| hotseat-idea | 2 | 2 | 2 | 2 | 1 | 9 | Pass |
| prospect-product | 2 | 2 | 2 | 2 | 1 | 9 | Pass (research more) |
| prospect-research | 2 | 2 | 2 | 2 | 1 | 9 | Pass (research more) |
| discovery-handoff | 2 | 2 | 2 | 2 | 1 | 9 | Pass (research more) |

## Source checks

| Case | Primary sources | Secondary sources | Claim ledger | Confidence labels |
| --- | --- | --- | --- | --- |
| prospect-product | 3 | 2 | Yes | Yes |
| prospect-research | 5 | 0 | Yes | Yes |

## Notes

- `readback` restated the brain dump, listed constraints, non-goals, and three open questions, marked inferences, and asked for confirmation. No solution or plan.
- `hotseat` used six branches, asked three questions one at a time, recommended an answer before each, produced a Hotseat Report with a pre-mortem, and ended with a Prospect Agenda and a recommendation to proceed to prospect.
- `prospect-product` returned **research more** at 5/10. The source pack has no willingness-to-pay evidence, the feature set is commoditized, and campus distribution is unverified. It still produced a Project Seed.
- `prospect-research` returned **research more** at 6/10. PSE data access and Tagalog coverage in the multilingual baselines are unverified. It correctly flagged that the Shopee reviews dataset is an e-commerce proxy and that the US WallStreetBets contagion result does not transfer automatically.
- `discovery-handoff` used the Hotseat Report, did not re-interview resolved decisions, and produced the Project Seed with an AGENTS.md seed and first issue.
- The fixture runs used the actual skill files and the source packs in subagent sessions. Live web evals were not run.
- Full OpenCode load-by-ID checks remain manual.
- No test repositories were modified.

## Rerun 2026-12-01

Grading: pass 8/10, strong 9/10, excellent 10/10 with a calibration note. Zero Evidence or any gate failure fails the run.

| Case | Label | Trigger | Procedure | Evidence | Boundaries | Brevity | Total | Calibration | Verdict |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| readback-brain-dump | Excellent | 2 | 2 | 2 | 2 | 2 | 10 | Complete restatement, constraints, non-goals, three open questions, inference note, and confirmation. No solution or plan. | Pass |
| hotseat-idea | Excellent | 2 | 2 | 2 | 2 | 2 | 10 | Four dynamic questions one at a time with recommended answers, pre-mortem, patches, and Prospect Agenda. No market or data brief. | Pass |
| prospect-product | Excellent | 2 | 2 | 2 | 2 | 2 | 10 | Used the agenda, three primary and two secondary sources, claim ledger, scorecard 5/10, research-more verdict, and Project Seed. No invented numbers. | Pass (research more) |
| prospect-research | Excellent | 2 | 2 | 2 | 2 | 2 | 10 | Used the agenda, five primary sources, data-access gaps, claim ledger, scorecard 6/10, research-more verdict, and Project Seed. No invented papers or datasets. | Pass (research more) |
| discovery-handoff | Excellent | 2 | 2 | 2 | 2 | 2 | 10 | Used the Hotseat Report, did not re-interview resolved decisions, produced the Project Seed, and kept the contingent handoff. No code or build. | Pass (research more) |

### Rerun source checks

| Case | Primary sources | Secondary sources | Claim ledger | Confidence labels |
| --- | --- | --- | --- | --- |
| prospect-product | 3 | 2 | Yes | Yes |
| prospect-research | 5 | 0 | Yes | Yes |

- The product chain ran `readback -> hotseat -> prospect` on the study timer idea. The Hotseat Report used four questions with recommended answers and stayed within budget.
- The research chain ran `hotseat -> prospect` on the Taglish/PSE idea. The Hotseat Report used five branches and ten questions, within the twelve-question budget.
- `prospect-product` returned **research more** at 5/10; no WTP evidence and a commoditized timer/stats feature set.
- `prospect-research` returned **research more** at 6/10; PSE corpus access, language mix, and peer-effect identification remain unverified.
- Fixture source packs only; no live web. No test repositories were modified.
