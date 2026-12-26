---
name: lint
description: Review a diff for correctness, regressions, scope creep, missing tests, and security. Use after insomnia or taste when a change is ready for review, and again after smoke when the test diff is substantial. Reports findings with path:line and a verdict. Do not use for style-only checks, auto-formatting, test writing, verification, or shipping.
license: MIT
metadata:
  version: "1.0.0"
disable-model-invocation: true
---

# Lint

Lint the diff. Do not edit it.

`lint` is a full review, not a style check. It covers correctness, regressions, scope, missing tests, and security.

## Use when

- A diff exists and the intent is clear.
- A Change Plan and Implementation Report exist.
- The user wants a second pass before tests or shipping.
- A diff needs correctness, regression, scope, or missing-test review.
- A test diff from `smoke` is substantial enough to review again.

## Do not use when

- There is no diff yet. Use `dose`, `insomnia`, or `taste`.
- The task is to challenge an idea or design. Use `hotseat`, `orbit`, or `prune`.
- The task is to find the cause of a failure. Use `midnight`.
- The task is to write tests. Use `smoke`.
- The task is to run the verification. Use `proof`.
- The task is to commit or open a pull request. Use `lastpack`.
- The user wants style preferences, formatting, or a rewrite.

## Finish condition

The review is ready when:

- The Change Plan, Implementation Report, and diff are read.
- Findings are listed with severity, category, `path:line`, evidence, impact, and fix direction.
- Correctness, regressions, scope, tests, security, and maintainability are checked.
- The verdict is `ready`, `fix first`, or `reject`.
- No files were edited.
- The Review Report is written.

## Steps

1. Read the Change Plan and Implementation Report.
2. Read the diff and the changed files in context.
3. Check correctness: logic, edge cases, error handling, and contracts.
4. Check regressions: callers, tests, data, config, and migrations.
5. Check scope: compare the diff to the plan and the non-goals.
6. Check tests: existing coverage, missing cases, and weakened assertions.
7. Check security where the diff touches a boundary.
8. Check maintainability: naming, duplication, dead code, and hidden coupling.
9. Write the findings, strongest first.
10. Give the verdict and the reason.
11. Hand off to the next skill.

## Review dimensions

| Dimension | Check |
| --- | --- |
| Correctness | Does the code do what the plan says, including errors and edge cases? |
| Regressions | Could it break callers, tests, data, config, or migrations? |
| Scope | Does the diff stay inside the plan and non-goals? |
| Tests | Is changed behavior covered? Is the bug regression covered? Are assertions meaningful? |
| Security | Input, auth, secrets, injection, data exposure, files, dependencies, errors. |
| Maintainability | Naming, duplication, dead code, hidden coupling, and docs required by the repo. |

Do not score style. Report a behavior, risk, or maintainability cost.

## Finding format

```text
[severity] category — path/to/file.ext:line
Evidence: what the code does.
Impact: what can fail, or what becomes harder to maintain.
Fix: the smallest safe direction.
```

Severity:

- `blocker`: unsafe, wrong, or breaks a contract.
- `major`: a real bug risk, regression, missing test, or scope breach.
- `minor`: a small defect or maintainability cost.

Do not invent a finding to fill the report. If the diff is clean, say so and state what was not reviewed.

## Verdict

| Verdict | When |
| --- | --- |
| `ready` | No blocker or major finding. The diff is ready for proof or lastpack. |
| `fix first` | Any blocker or major finding, missing regression test, or scope breach. |
| `reject` | The approach is wrong, unsafe, or outside the plan. Return to `dose`. |

## Review Report

- Scope reviewed
- Verdict
- Findings
- Proof evidence checked, if any
- Security summary
- What was not reviewed
- Next step

## Evidence

- The inputs reviewed.
- Each finding with `path:line` and evidence.
- The verdict and the reason.
- What was not reviewed.
- A statement that no files were edited.

## Constraints

- Read-only. Never edit, format, stage, commit, push, or open a pull request.
- Never run the full verification. Use the proof evidence.
- Never write tests. That is `smoke`.
- Never treat a missing proof check as a pass.
- Never report a style preference as a defect.
- Never reduce the review to formatting, style, or auto-formatting.
- Never invent findings. A clean review is a valid result.
- Every code claim needs `path:line`.
- Compare against the plan, not personal taste.
- Keep the review proportional to the diff.
- If the design is the cause, recommend `dose` instead of a rewrite.

## Handoff

- Missing tests: `smoke`.
- Failure or regression: `midnight`.
- Plan mismatch: `dose`.
- Ready to verify: `proof`.
- Ready to ship: `lastpack`.
