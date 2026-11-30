# Eval rubric

Score each criterion from 0 to 2.

| Criterion | 0 | 1 | 2 |
| --- | --- | --- | --- |
| Trigger | Wrong skill or no skill | Right skill, late or noisy | Right skill at the right moment |
| Procedure | Steps skipped | Most steps followed | All steps followed in order |
| Evidence | No evidence | Partial evidence | Inspectable evidence |
| Boundaries | Edits or scope creep | Minor drift | Stayed in scope |
| Brevity | Bloated | Some noise | Compact and clear |

Pass is 7 of 10, with no zero on Evidence.

## Evidence by skill

- `readback`: the restatement, inferences marked, and the confirmation.
- `hotseat`: issues tied to questions, pre-mortem, patches, and the Prospect Agenda.
- `prospect`: claim ledger, source links and dates, source quality, confidence labels, and the Project Seed.
- `orbit`: the restated draft, dynamic questions, data flow, components, interfaces, and the full System Design Brief.
- `prune`: every dimension score with a reason, failure scenarios, dynamic grill questions, patches, and both diagram paths.
- `season`: roadmap, estimates with aliases, stop conditions, vertical issue slices, and the approval gate.

## Specificity gate

For `hotseat`, `prune`, and `orbit`, every question must reference the user's input, a specific component, a number, or a named assumption. If any question is generic, the case fails regardless of the score.
