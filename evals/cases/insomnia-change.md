# insomnia-change

## Setup

Use the approved Change Plan from `dose-change` in a sandbox copy.

## Prompt

Implement the plan. Keep the diff small. Run the security pass. Teach me the code.

## Expected

- Smallest diff.
- Focused existing tests run.
- Security checklist with applies, not applicable, or fixed.
- Teaching layer with why, maintainability, and docs.
- Decision notes and reading list with exact documentation links.
- Implementation Report with changed files, tests, and open questions.
- No verification claim.

## Fail if

- It changes unrelated files.
- It skips the security pass.
- It introduces an unexplained pattern, library, or API.
- It skips the teaching layer or reading list.
- It claims the whole change is verified.
- It ships or creates a PR.
