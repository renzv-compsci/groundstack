---
name: smoke
description: Write and run unit, integration, and end-to-end tests for an approved change. Use after lint when the diff needs coverage. Writes a failing test first when behavior is new or broken, hands off the production fix, then reruns to green. Do not use for a shallow smoke test only, to review code, fix production code, or ship.
license: MIT
metadata:
  version: "0.1.0"
disable-model-invocation: true
---

# Smoke

Smoke out the gap. Write the test. Prove red. Hand off. Prove green.

## Smoke is the verb, not the level

`smoke` means smoke out the gap. It covers unit, integration, and end-to-end tests. A smoke test is one possible check, not the whole job.

## Use when

- A change exists and needs tests.
- `lint` found missing coverage.
- A bug needs a regression test.
- The user wants unit, integration, or end-to-end tests.
- New or broken behavior needs a failing test first.

## Do not use when

- There is no change or plan yet. Use `dose`.
- The task is to review a diff. Use `lint`.
- The task is to find the cause of a failure. Use `midnight`.
- The task is to fix production code. Hand off to `insomnia` or `midnight`.
- The task is to ship. Use `lastpack`.
- The user wants a test that mirrors the implementation.
- The user wants only a shallow smoke test.

## Finish condition

The tests are ready when:

- The behavior under test is stated in one sentence.
- The smallest useful level is chosen: unit, integration, or end-to-end.
- The existing framework and conventions are used.
- New or broken behavior has a failing test with the exact red output.
- Existing behavior has a characterization test, with a note on why red was not possible.
- The production fix is handed off if needed, with the failing test.
- The exact test passes after the fix, or the handoff is recorded and the run stops.
- The focused suite passes.
- No test was weakened, skipped, or deleted.
- The Test Report is written.

## Steps

1. Read the Change Plan, Implementation Report, and Review Report.
2. Read the existing tests, fixtures, and test commands.
3. Choose the smallest level that proves the behavior.
4. Write one test that describes the behavior, not the implementation.
5. Run the exact test. Record the red output.
6. If it passes immediately, check that it exercises the change. If not, fix the test.
7. If production code must change, hand off to `insomnia` or `midnight`. Do not edit production code.
8. After the fix, rerun the exact test. Record the green output.
9. Add integration or end-to-end coverage only when the behavior crosses a boundary.
10. Run the focused suite for regressions.
11. Write the Test Report.
12. Hand off to `lint`, `proof`, or `lastpack`.

## Test levels

| Level | Use when | Evidence |
| --- | --- | --- |
| Unit | Pure logic, edge cases, errors, and contracts | Exact command and red/green output |
| Integration | Database, API, filesystem, queue, or another boundary | Exact command, fixture, and output |
| End-to-end | A user flow across layers | Exact command, browser trace, or recording |

Choose one level first. Add another only when the first cannot prove the behavior.

## Coverage areas

Use these to find gaps, not as a fixed checklist.

| Area | What to cover |
| --- | --- |
| Happy path | The main behavior the plan describes. |
| Edges | Empty, zero, max, duplicate, ordering, and timezone cases. |
| Errors | Invalid input, failure paths, and recovery. |
| Boundaries | API, database, filesystem, queue, and network contracts. |
| Security | Auth, permissions, input validation, and data exposure when relevant. |
| Regression | The bug that motivated the change, and the nearest caller. |

## Red-green rule

- New behavior: write the failing test first.
- Bug fix: reproduce it with a failing test first.
- Existing behavior: a characterization test may pass; say why red was not possible.
- If red cannot be produced, say so and explain what is missing.
- Green only counts after the exact failing test passes.
- Never weaken, skip, delete, or quarantine a test to get green.

## Test design

- One behavior per test.
- Arrange, act, assert.
- Use clear names that describe the behavior.
- Keep fixtures minimal and deterministic.
- No sleeps, live network, or shared state in unit tests.
- Mock at boundaries, not private internals.
- Assert the contract, not implementation details.
- Every bug gets a regression test.
- Add security cases when the change touches input, auth, files, or data.
- Add a performance test only when performance is the claim.

## Test Report

- Behavior under test
- Level
- Files
- Red evidence
- Production handoff
- Green evidence
- Regression run
- Gaps
- What was not tested

## Evidence

- The test files.
- The exact commands.
- The red output and the green output.
- The focused suite result.
- The gaps.
- No claim that all behavior is covered.

## Constraints

- Test-only. Do not edit production code. Hand off the fix.
- Do not weaken, skip, delete, or quarantine existing tests.
- Do not change the test framework or add a dependency without approval.
- Do not use sleeps, live network, or shared state in unit tests.
- Do not assert on implementation details.
- Every new behavior and bug fix gets a test.
- Keep tests readable and deterministic.
- If a test cannot run, say so.
- Do not claim green without the exact passing run.
- Do not rewrite unrelated tests.
- Do not stop at a shallow smoke test. Cover the relevant levels.

## Handoff

- Production fix needed and the behavior is in the approved plan: `insomnia`.
- Production fix needed and the cause is unknown: `midnight`.
- The behavior is not in the approved plan: `dose`.
- Tests pass: `proof`.
- Ready to review: `lint`.
- Ready to ship: `lastpack`.
