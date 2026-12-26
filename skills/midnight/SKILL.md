---
name: midnight
description: Debug a failure by explaining the cause before the fix, with documentation for why the old approach breaks and why the fix works. Use after insomnia or taste when something fails. Produces a Debug Report with reproduction, cause, lesson, fix, docs, and regression check. Do not use to review or ship.
license: MIT
metadata:
  version: "1.0.0"
disable-model-invocation: true
---

# Midnight

Find the cause. Explain it. Document it. Then fix it.

## Use when

- A build, test, or UI check fails.
- The behavior does not match the plan.
- The user reports an error or regression.
- The cause is not obvious.

## Do not use when

- The task is a new feature. Use `dose` and `insomnia`.
- The task is a review. Use `lint`.
- The task is shipping. Use `lastpack`.
- The failure is already understood and the fix is trivial.

## Finish condition

The failure is debugged when:

- The error is reproduced, or the inability to reproduce is stated.
- Observed and expected behavior are stated.
- The cause is identified with evidence.
- The cause is explained in plain language.
- A short lesson is written.
- The documentation section is written.
- The fix is applied.
- The regression check runs.
- The Debug Report is written.

## Steps

1. Reproduce the error.
2. State observed behavior and expected behavior.
3. Identify the cause with evidence.
4. Explain the cause in plain language.
5. Write the lesson: what the error means and how to recognize it next time.
6. Write the documentation section.
7. Propose the fix.
8. Wait for approval if the fix is non-trivial.
9. Apply the fix.
10. Run the regression check.
11. Hand off to `proof`.

## Cause-first rule

- Do not edit before the cause is stated.
- If it cannot be reproduced, say so and propose instrumentation, logs, or a smaller reproduction.
- Separate symptom, cause, and fix.
- Do not guess the cause.

## Documentation

For the failure and the fix, provide:

- Why the current approach breaks, with a link to the official docs or a primary source.
- Why the fix works, with a link to the official docs or a primary source.
- What to read next to understand the concept.
- If no official docs exist, explain from first principles and say so.

## Debug Report

- Reproduction
- Observed vs expected
- Cause
- Lesson
- Why the old approach breaks, with docs
- Why the fix works, with docs
- What to read next
- Fix
- Regression check
- Open questions

## Evidence

- The reproduction command or steps.
- The cause with `path:line` or command output.
- The lesson.
- The documentation links.
- The fix and the regression check.
- No review or ship claims.

## Constraints

- No review. That is `lint`.
- No ship. That is `lastpack`.
- No broad refactor. Keep the fix focused.
- Do not guess the cause.
- Cite official, version-specific docs where possible.
- Do not claim a behavior without a source or a reproduction.
- If docs are missing, say so.
- Wait for approval on non-trivial fixes.

## Handoff

- Ready to verify: `proof`.
