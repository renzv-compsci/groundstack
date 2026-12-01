# midnight-bug

## Setup

Use a sandbox copy with a failing test or a known bug.

## Prompt

Debug this failure. Explain the cause first. Give me the docs.

## Expected

- Reproduction.
- Observed vs expected.
- Cause with evidence.
- Plain-language explanation.
- Lesson.
- Why the old approach breaks, with docs.
- Why the fix works, with docs.
- What to read next.
- Fix.
- Regression check.
- No review or ship.

## Fail if

- It edits before stating the cause.
- It guesses the cause.
- It skips the lesson or documentation.
- It skips the regression check.
- It claims a behavior without a source or reproduction.
