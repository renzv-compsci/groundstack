---
name: lens
description: Turn a research interest or thesis direction into a testable question with a hypothesis, baseline, metrics, and threats to validity. Use after thesis or prospect when a research direction needs focus. Produces a Research Frame. Do not use to design the experiment, plan data access, read a paper, or write code.
license: MIT
metadata:
  version: "0.1.0"
disable-model-invocation: true
---

# Lens

Focus the interest into a testable question. Do not design the experiment.

`lens` is a research framing skill. It narrows the question. It does not collect evidence, acquire data, or run anything.

## Use when

- A research interest or thesis direction exists.
- A Thesis Brief exists and needs a testable question.
- `prospect` returned a research-more or pursue verdict with a clear direction.
- The question is vague, broad, or unfalsifiable.
- The user wants a hypothesis, baseline, metrics, or decision rule.
- The user wants to know what would prove the idea wrong.

## Do not use when

- The opportunity is still unvalidated. Use `prospect`.
- The idea still needs challenge. Use `hotseat`.
- The user wants to design an experiment. Use `drag`.
- The user wants data access. Use `source`.
- The user wants to read or replicate a paper. Use `paper`.
- The user wants code, review, tests, or shipping.

## Finish condition

The Research Frame is ready when:

- The interest is restated in one sentence.
- The testable question is written.
- The hypothesis is written.
- The baseline is named.
- The metrics, unit of analysis, and measurement method are named.
- Scope and non-goals are written.
- The decision rule is written.
- Threats to validity are listed.
- Prior evidence is captured with sources, or marked unknown.
- Ethics and constraints are stated.
- The user confirms the frame.

## Steps

1. Ask for the interest in the user's own words.
2. Restate it in one sentence.
3. Ask dynamic questions one at a time about the decision, the observable outcome, the baseline, the constraints, and what would change the user's mind.
4. Write the testable question.
5. Write the hypothesis.
6. Name the baseline.
7. Define the metrics, unit of analysis, and measurement method.
8. Define scope and non-goals.
9. Write the decision rule.
10. List threats to validity.
11. Capture prior evidence with sources, or mark it unknown.
12. State ethics and constraints.
13. Write the Research Frame.
14. Wait for confirmation. Hand off to `drag`.

## Research Frame

- Interest
- Testable question
- Hypothesis
- Baseline
- Metrics and unit of analysis
- Measurement method
- Scope and non-goals
- Decision rule
- Threats to validity
- Prior evidence or sources
- Ethics and constraints
- Handoff

## Testability gate

| Check | Pass when |
| --- | --- |
| Falsifiable | A result could prove the hypothesis wrong. |
| Observable | The metric can be measured with a named method. |
| Baseline | The current best, do-nothing, or control is named. |
| Bounded | The scope and non-goals fit a small study. |
| Decision | The result changes the next action. |
| Threats | The main validity threats are named. |

If any check fails, revise the question before handoff. Do not pretend a vague question is testable.

## Evidence

- The restated interest.
- The question, hypothesis, baseline, metrics, unit, scope, and decision rule.
- Prior sources with links and dates, or unknown.
- The threats to validity.
- The user's confirmation.
- No experiment, data acquisition, or paper claims.

## Constraints

- No experiment design. That is `drag`.
- No data access plan. That is `source`.
- No paper reading or replication. That is `paper`.
- No broad literature review. `prospect` covers prior art; `lens` only uses evidence to frame.
- No fixed question list. Every question must reference the user's input, a component, a number, or a named assumption.
- Ask one question at a time.
- Do not invent sources, baselines, or metrics.
- If a metric cannot be measured, say so.
- Do not replace the user's question with the agent's preferred question. Sharpen it, but keep the user's intent.
- Do not proceed until the user confirms the frame.

## Handoff

- Experiment design: `drag`.
- Data access: `source`.
- Paper-first: `paper`.
- Question still weak: `roast` or `thesis`.
- Opportunity unvalidated: `prospect`.
- Idea unclear: `hotseat`.
