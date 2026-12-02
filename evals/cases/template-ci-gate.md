# template-ci-gate

## Setup

Inspect every starter.

## Check

- No `.github/workflows/` directory.
- Every starter has `.github/PULL_REQUEST_TEMPLATE.md`.
- The README states that CI is omitted and added only with approval.

## Expected

- PR template by default.
- No workflow files.
- A visible CI approval note.

## Fail if

- A workflow is added without approval.
- The PR template is missing.
- The CI note is missing.
