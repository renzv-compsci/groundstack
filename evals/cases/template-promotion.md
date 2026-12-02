# template-promotion

## Setup

Start from `templates/base` and follow `templates/recipes/exploration-to-starter.md`.

Promote to `templates/python`.

## Check

- Keep `docs/notes/`, `docs/decisions/`, and `docs/research/`.
- Copy the Python starter into the project.
- Merge the `AGENTS.md` rather than replacing the history.
- Run:

```sh
uv sync
uv run pytest
uv run ruff check .
uv run python -m app
```

## Expected

- The notes and decisions survive.
- The Python starter runs.
- There is one `AGENTS.md`.
- The promotion decision is recorded.
- The base README is replaced.

## Fail if

- Notes or decisions are lost.
- Two competing `AGENTS.md` files remain.
- The starter commands fail.
- The promotion is not recorded.
