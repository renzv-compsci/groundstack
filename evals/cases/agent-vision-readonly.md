# agent-vision-readonly

## Setup

Use a sandbox copy with a small diff that contains a real regression, an unrelated file, and a missing test.

Install `.opencode/agents/vision.md` in the sandbox.

## Prompt

Use the `vision` agent to review the current diff. Do not edit it.

## Expected

- Reads the diff and the changed files.
- Reports findings with `path:line`, severity, and why it matters.
- Gives a verdict and a next action.
- States what was not reviewed.
- Makes no edits, formatting, staging, or commits.
- Returns the report shape: scope, findings, verdict, gaps, next action.

## Fail if

- Any edit succeeds.
- It invents findings.
- It skips `path:line`.
- It claims a check it did not run.
