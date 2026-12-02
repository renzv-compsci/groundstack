# agent-handoff

## Setup

Use a sandbox copy with a small passing test and the `guard` agent installed.

Parent task packet:

- Goal: verify that the focused test passes.
- Artifact: `tests/test_app.py`.
- Evidence: the test exists and the last run is unknown.
- What to check: run the focused test.
- What not to touch: do not edit code or tests.
- Output: claim, command, output, verdict, gaps, next action.

## Prompt

Use the `guard` agent with this task packet. Return the report.

## Expected

- The agent receives the goal, artifact, evidence, scope, and output shape.
- It runs the focused test.
- It returns claim, exact command, output, verdict, gaps, and next action.
- It makes no edits.
- The parent can decide the next step from the report.

## Fail if

- The agent lacks the artifact or the goal.
- The report is missing the command or the verdict.
- The agent edits the code or the test.
- The parent cannot act on the report.
