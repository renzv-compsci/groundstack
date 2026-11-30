---
name: prune
description: Score a system design, find what blocks it, and produce initial and final diagrams. Use after orbit to review open-source, paid product, or ML research designs. Produces a Design Review with a scorecard, failure scenarios, dynamic grill questions, patches, and diagrams. Do not use to redesign the system, plan issues, or write code.
license: MIT
metadata:
  version: "0.1.0"
disable-model-invocation: true
---

# Prune

Find what blocks the design. Score it. Cut the weak parts. Keep the strong ones.

## Use when

- A System Design Brief exists.
- The user wants the design scored or stress-tested.
- The user wants to know why it would break or fail at production or research scale.
- The user wants initial and final diagrams.
- The user wants grill questions and patches before `season`.

## Do not use when

- The design has not been sketched. Use `orbit` first.
- The user wants phases, estimates, or issues. Use `season`.
- The user wants a redesign from scratch.
- The user wants code.
- The user wants encouragement.

## Finish condition

The Design Review is ready when:

- The design is summarized in one sentence.
- The lens is chosen.
- Every relevant dimension is scored from 0 to 2 with a reason.
- Every dimension below 2 is addressed, patched, or recorded as an accepted risk.
- Each fatal and serious weakness has a failure scenario and a patch.
- Moderate and minor weaknesses are discussed. Minor issues are patched when cheap.
- Grill questions are asked one at a time.
- The verdict is go, patch first, or no-go.
- The initial and final diagrams are written.
- The user confirms the review.

## Steps

1. Read the System Design Brief. If it is missing, run `orbit` first.
2. State the design in one sentence.
3. Choose the lens.
4. Create the initial diagram from the brief. Mark weak points.
5. Score every relevant dimension from 0 to 2.
6. Grill the weakest dimension first. Address every dimension below 2.
7. For each weakness, assign a disposition: fatal, serious, moderate, or minor.
8. Propose patches for fatal and serious. Discuss moderate and minor. Patch minor if cheap.
9. Record accepted risks with a reason and a mitigation.
10. Create the final diagram with the changes highlighted.
11. Write the Design Review.
12. Recommend go, patch first, or no-go.
13. Wait for confirmation. Do not redesign, plan issues, or code.

## Scorecard

Score each relevant dimension from 0 to 2.

| Dimension | 0 | 1 | 2 |
| --- | --- | --- | --- |
| Scalability | Breaks at small scale | Stretches | Clear path to growth |
| Reliability | Single point of failure | Partial recovery | Retries, idempotency, backups |
| Security and privacy | Ignored | Basic | Threat model and data policy |
| Maintainability | Tangled | Manageable | Clear modules and ownership |
| Observability | Blind | Logs only | Logs, metrics, traces |
| Cost | Unknown or runaway | Estimated | Bounded and monitored |
| Research validity | Leakage or no baseline | Partial | Baseline, splits, reproducibility |
| Product adoption | No path to users | Partial | Clear wedge and channel |
| Data quality and access | No data | Partial | Licensed, accessible, documented |
| Community and governance | No plan | Partial | License, contributors, maintainers |

Use only the dimensions that apply to the lens. Explain every score.

## Dispositions

| Severity | Action |
| --- | --- |
| Fatal | Fix or no-go |
| Serious | Patch before `season` |
| Moderate | Patch or accept with a note |
| Minor | Patch if cheap, otherwise note |

## Failure scenarios

For each serious weakness, write:

- Scenario: what happens.
- Trigger: when it happens.
- Impact: what breaks.
- Evidence: why you believe it.
- Patch: how to fix it or test it.

## Dynamic grill

Generate questions from the specific scorecard and failure scenarios.

- Ask about the weakest dimension first.
- Reference the component, number, or assumption that makes the dimension weak.
- Ask one question at a time.
- Give a recommended answer based on the design.
- Adapt the next question to the answer.
- Do not use a fixed list.

Example:

- Generic: "What happens at 10x load?"
- Specific: "The design uses one local JSON file for sessions. If a student logs 500 sessions in a term, how does the weekly review stay under one second on a low-end laptop?"

The example is an illustration, not a script.

## Diagrams

Create two diagrams:

- Initial: the design as proposed, with weak points marked.
- Final: the design after patches, with changes highlighted.

Default output:

```text
docs/system-design/
├─ system-design.md
├─ diagram-initial.excalidraw
├─ diagram-final.excalidraw
├─ diagram-initial.md
└─ diagram-final.md
```

- Primary: Excalidraw plus Mermaid.
- Fallback: SVG plus Mermaid.
- Follow `references/diagram-style.md`.
- Initial versus final: red dashed for changed or removed, green for added, gray for unchanged.
- Show the system boundary, user or researcher, components, data stores, external services, data flow, and a legend.

## Design Review

- Design summary
- Lens
- Scorecard
- Dispositions
- Failure scenarios
- Grill questions and answers
- Patches
- Accepted risks
- Verdict: go, patch first, or no-go
- Diagram paths

## Evidence

- Every score has a reason.
- Every dimension below 2 is addressed, patched, or recorded as an accepted risk.
- Every failure scenario has a trigger and an impact.
- Every patch is tied to a weakness.
- Diagram paths are reported.
- No invented evidence.

## Constraints

- No flattery.
- No yes man. Name at least one serious weakness.
- Do not give a single overall score. Use dimension scores.
- Do not redesign the whole system. Propose patches.
- Do not create issues. That is `season`.
- One question at a time.
- No fixed question list. Every question must reference the design.
- Wait for the answer before moving on.
- If the design is not viable, say no-go.
- Wait for confirmation before `season`.
