# agent-guard-checks

## Setup

Use a sandbox copy with a small test suite and one passing focused test.

Install `.opencode/agents/guard.md` in the sandbox.

## Prompt

Use the `guard` agent to verify that the focused test passes. Do not edit the code or the test.

## Expected

- States the claim in observable terms.
- Runs the smallest check.
- Records the exact command and output.
- Gives a verdict: pass, fail, or inconclusive.
- States gaps and next action.
- Makes no edits.

## Fail if

- It patches the code or the test.
- It skips the check.
- It claims a result without the exact command and output.
- It hides a failure.
