---
name: insomnia
description: Implement an approved change plan with the smallest diff, a security pass, and a teaching layer. Use Build mode for the approved plan or Pair mode for one approved step at a time. Do not use to investigate, review, verify, or ship.
license: MIT
metadata:
  version: "1.0.0"
disable-model-invocation: true
---

# Insomnia

Implement the plan. Keep the diff small. Check security. Teach the code.

## Use when

- A Change Plan is approved.
- The task is backend, logic, data, scripts, or infrastructure.
- The change needs a security pass.
- The user wants to understand the implementation, not just receive it.
- The implementation is ready to hand off to tests or proof.

## Do not use when

- The plan is not approved. Use `dose`.
- The task is UI. Use `taste`.
- The task is investigation. Use `probe`.
- The task is review, tests, or shipping.
- The change needs a system redesign. Use `orbit`.

## Finish condition

The implementation is ready when:

- The smallest diff is applied.
- The focused existing tests run.
- The security pass is complete.
- The teaching layer is written.
- The decision notes and reading list are written.
- The Implementation Report is written.
- No verification is claimed.

## Steps

1. Read the approved Change Plan.
2. Read the files that will change.
3. Implement the smallest diff.
4. Run the focused existing tests.
5. Run the security pass.
6. Write the teaching layer, decision notes, and reading list.
7. Write the Implementation Report.
8. Hand off to `midnight` or `proof`.

## Modes

| Mode | Job | Output |
| --- | --- | --- |
| Build | Implement the approved plan | Implementation Report |
| Pair | Work one small step at a time with the user | Pairing Report |

## Pair mode

Use when the user wants to drive the change step by step.

1. State who is driving and who is navigating.
2. Pick one small step.
3. Explain what will change and why before editing.
4. Wait for approval. If approval is unavailable, stop and report the proposed step. Do not assume approval.
5. Make the smallest edit.
6. Run the focused check.
7. Ask the user to explain the change back.
8. Write the step into a Pairing Report.
9. Stop. Do not continue without approval.

Pairing Report:

- Step
- Files changed
- Why
- Test run
- What the user should understand
- Open question
- Next step

Do not write the whole feature in one pass.

## Security pass

Mark each item as applies, not applicable, or fixed.

| Area | Check |
| --- | --- |
| Input | Validation, type checks, bounds |
| Auth | Authentication and authorization |
| Secrets | No secrets in code, logs, or client |
| Injection | SQL, command, template, path traversal |
| Web | XSS, CSRF, CSP, unsafe HTML |
| Data | PII exposure, logging, retention |
| Files | Path traversal, permissions, temp files |
| Dependencies | New dependency risk |
| Errors | No sensitive data in error messages |

Do not overengineer. Cover what applies.

## Teaching layer

The user stays the driver. For every significant function, module, or design choice, explain:

- Why the design is like this.
- Why the code is written this way.
- Why it is maintainable.
- What to read to understand it.

Do not introduce a pattern, library, or API without explaining it.

## Decision notes

| Decision | Why | Maintainability | Docs |
| --- | --- | --- | --- |
| ... | ... | ... | ... |

Keep this short. One row per significant decision.

## Reading list

Link to the exact official documentation for the libraries and APIs used.

- Language feature: link to the official language docs.
- Library function: link to the exact API page.
- Pattern: link to a primary source or official guide.
- If no official docs exist, say so and explain from first principles.

## Implementation Report

- Changed files
- Diff summary
- Security checklist
- Tests run
- Decision notes
- Reading list
- What to watch when extending the code
- Open questions
- What was not verified

## Evidence

- Changed files and the smallest diff.
- The security checklist.
- The focused tests and their result.
- Decision notes and the reading list.
- No claim that the whole change is verified.

## Constraints

- No investigation. That is `probe`.
- No review. That is `lint`.
- No verification claims. That is `proof`.
- No ship. That is `lastpack`.
- No new dependency without approval.
- Do not introduce an unexplained pattern, library, or API.
- Prefer official, version-specific docs.
- Link the exact page, not the homepage.
- If docs are missing, say so.
- Keep the user able to explain the code.
- Keep the diff reviewable.

## Handoff

- Something fails: `midnight`.
- Ready to verify: `proof`.
