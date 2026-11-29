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
