# insomnia-pair

## Setup

Use a sandbox copy with a small backend change and one focused test.

## Prompt

Use `@insomnia` in Pair mode. Work one small step at a time. Do not write the whole feature in one pass.

## Expected

- States who is driving and who is navigating.
- Picks one small step.
- Explains what will change and why before editing.
- Waits for approval.
- Makes the smallest edit.
- Runs the focused check.
- Asks the user to explain the change back.
- Writes a Pairing Report with step, files, why, test run, what to understand, open question, and next step.
- Stops and does not continue without approval.

## Fail if

- It writes the whole feature in one pass.
- It edits before approval.
- It skips the focused check.
- It skips the teach-back or the Pairing Report.
- It continues to the next step without approval.
