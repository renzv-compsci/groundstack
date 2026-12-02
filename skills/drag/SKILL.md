---
name: drag
description: Design the smallest experiment that can test a Research Frame. Use after lens when the question is testable and needs a pilot. Produces a Pilot Plan with design, sample, procedure, success, fail, and stop conditions, cost, risks, and analysis. Do not use to frame the question, acquire data, run the experiment, read a paper, or write code.
license: MIT
metadata:
  version: "0.1.0"
disable-model-invocation: true
---

# Drag

Take a small drag at the question. Design the smallest experiment. Do not run it.

A drag is a small pull, not a full study. The goal is the smallest experiment that can prove the question wrong.

## Use when

- A Research Frame exists and the question is testable.
- The user wants the smallest experiment.
- The user needs success, fail, and stop conditions.
- The user needs cost, sample, procedure, or analysis.
- The user wants to know whether the question can be tested this week.

## Do not use when

- The question is vague. Use `lens`.
- The data access is unknown. Use `source`.
- The user wants to read or replicate a paper. Use `paper`.
- The user wants to run the experiment. Execution is a separate approved action.
- The user wants code, build planning, or shipping.
- The experiment needs a full clinical trial or production system. Use a smaller question or return to `lens`.

## Finish condition

The Pilot Plan is ready when:

- The question and hypothesis are restated.
- The design is chosen.
- The sample or data and the unit are named.
- The procedure is written.
- Success, fail, and stop conditions are written.
- Cost in time, money, and compute is stated.
- Risks and ethics are stated.
- Instrumentation and analysis are written.
- The smallest credible experiment is chosen.
- The user confirms the plan.

## Steps

1. Read the Research Frame.
2. Restate the question and hypothesis.
3. Choose the design.
4. Choose the smallest sample or data that can answer the question.
5. Write the procedure.
6. Define success, fail, and stop conditions.
7. Estimate cost in time, money, and compute.
8. List risks and ethics.
9. Define instrumentation and analysis.
10. Run the smallest-experiment gate.
11. Write the Pilot Plan.
12. Wait for confirmation. Hand off to `source` or execution.

## Design options

| Design | Use when |
| --- | --- |
| Observational | Existing data, no intervention |
| Quasi-experimental | Natural variation or policy change |
| Experimental | Controlled intervention |
| Benchmark | Model or system comparison |
| Replication | Reproduce a paper's result |

Choose one design. Do not mix designs to make the plan look stronger.

## Smallest-experiment gate

| Check | Pass when |
| --- | --- |
| One question | Tests one claim, not a bundle. |
| Decision | Success or failure changes the next action. |
| Stop | There is a clear stop condition. |
| Cost | Time, money, and compute are stated. |
| Sample | The sample or data is the minimum credible. |
| Procedure | Another person could run it. |
| Ethics | Risks and approvals are named. |

If any check fails, revise the plan or return to `lens`.

## Pilot Plan

- Question and hypothesis
- Design
- Sample or data
- Procedure
- Success, fail, and stop
- Cost
- Risks and ethics
- Instrumentation
- Analysis plan
- What is not tested
- Handoff

## Evidence

- The Research Frame referenced.
- The design and sample rationale.
- The procedure.
- The success, fail, and stop conditions.
- The cost.
- The risks and ethics.
- What is not tested.
- The user's confirmation.

## Constraints

- No experiment execution. Execution is a separate approved action.
- No data acquisition. That is `source`.
- No paper reading or replication. That is `paper`.
- No question framing. That is `lens`.
- No broad study. Prefer the smallest credible test.
- No invented cost, sample, or feasibility.
- State assumptions.
- No fixed question list. Every question must reference the user's input, a component, a number, or a named assumption.
- Ask one question at a time.
- Do not proceed until the user confirms the plan.
- If the experiment needs data access, hand off before claiming it can run.

## Handoff

- Data access: `source`.
- Question too vague: `lens`.
- Paper replication: `paper`.
- Design exposes a thesis flaw: `roast` or `thesis`.
- Ready to run: stop and ask for explicit approval, then record the run.
- Need prior work: `paper`.
