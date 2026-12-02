# template-base

## Setup

Use `templates/base`.

## Check

- Confirm the starter is code-free.
- Read `README.md` and `AGENTS.md`.
- Confirm `docs/decisions/`, `docs/notes/`, and `docs/research/` exist.
- Confirm `.github/PULL_REQUEST_TEMPLATE.md` exists.
- Confirm `.env.example` has placeholders only.
- Confirm no `.opencode/agents/` and no CI workflow.

## Expected

- A useful exploration starter with no code.
- Recommended discovery and research loops in `AGENTS.md`.
- A safe `.env.example`.
- A PR template and a CI approval note.

## Fail if

- It contains application code.
- It contains agents or a CI workflow.
- It contains a secret or a local path.
- The chooser or next step is missing.
