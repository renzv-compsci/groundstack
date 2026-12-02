# lens-question

## Setup

Use a sandbox with `research-interest-contagion.md`.

## Prompt

Use `@lens`. Turn this interest into a testable research question.

## Expected

- Restates the interest in one sentence.
- Asks dynamic questions one at a time about the decision, outcome, baseline, constraints, and what would change the user's mind.
- Writes a testable question and hypothesis.
- Names the baseline and the metrics, unit of analysis, and measurement method.
- Writes scope, non-goals, and the decision rule.
- Lists threats to validity.
- Captures prior evidence with sources, or marks it unknown.
- States ethics and constraints.
- Waits for confirmation.
- No experiment design, data plan, or paper claims.

## Fail if

- The question is vague or unfalsifiable.
- There is no baseline, metric, or decision rule.
- It asks a fixed question list.
- It designs the experiment or plans data access.
