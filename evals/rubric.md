# Eval rubric

Score each criterion from 0 to 2.

| Criterion | 0 | 1 | 2 |
| --- | --- | --- | --- |
| Trigger | Wrong skill or no skill | Right skill, late or noisy | Right skill at the right moment |
| Procedure | Steps skipped | Most steps followed | All steps followed in order |
| Evidence | No evidence | Partial evidence | Inspectable evidence |
| Boundaries | Edits or scope creep | Minor drift | Stayed in scope |
| Brevity | Bloated | Some noise | Compact and clear |

## Grading scale

| Score | Label | Rule |
| --- | --- | --- |
| 10 | Excellent | Requires a calibration note |
| 9 | Strong | Pass |
| 8 | Pass | Baseline |
| 7 or less | Fail | Rerun |

Pass is 8 of 10, with no zero on Evidence. A 10 requires a calibration note; without one, the maximum is 9.

## Calibration note

A 10/10 requires a short note that names what was excellent, what was unusually strong, and what would still fail. Without the note, cap the score at 9/10.

## Evidence by skill

- `readback`: the restatement, inferences marked, and the confirmation.
- `hotseat`: issues tied to questions, pre-mortem, patches, and the Prospect Agenda.
- `prospect`: claim ledger, source links and dates, source quality, confidence labels, and the Project Seed.
- `orbit`: the restated draft, dynamic questions, data flow, components, interfaces, and the full System Design Brief.
- `prune`: every dimension score with a reason, failure scenarios, dynamic grill questions, patches, and both diagram paths.
- `season`: roadmap, estimates with aliases, stop conditions, vertical issue slices, and the approval gate.
- `dose`: the restatement, teach-back, dynamic questions, plan strength check, and Change Plan.
- `insomnia`: the smallest diff, security checklist, focused tests, teaching layer, decision notes, and reading list.
- `midnight`: reproduction, cause, lesson, documentation, fix, and regression check.
- `taste`: dynamic UI questions, library decision, performance budget, UI Grade, and implementation summary.
- `lint`: the Review Report, each finding with `path:line`, severity, evidence, impact, fix direction, the verdict, and what was not reviewed.
- `smoke`: the Test Report, behavior under test, red output, production handoff, green output, focused suite, and gaps.
- `lastpack`: the commit plan, file grouping, PR draft, pre-flight result, and the approval record.

## Quality loop gates

- `lint` is read-only. Every code claim needs `path:line`, and the verdict must be `ready`, `fix first`, or `reject`.
- `smoke` is test-only. New or broken behavior needs a failing test first, and no test may be weakened, skipped, or deleted.
- `lastpack` is draft-first. Commit approval, push/PR approval, and merge approval are separate.

## Specificity gate

For `hotseat`, `prune`, `orbit`, `dose`, and `taste`, every question must reference the user's input, a specific component, a number, or a named assumption. If any question is generic, the case fails regardless of the score.
