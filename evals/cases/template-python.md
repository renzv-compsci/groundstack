# template-python

## Setup

Copy `templates/python` to a clean temp directory.

## Check

Run:

```sh
uv sync
uv run pytest
uv run ruff check .
uv run ruff format --check .
uv run python -m app
```

## Expected

- Setup, test, lint, and format pass.
- The run command prints `Hello, world.`
- `AGENTS.md` lists the exact commands and recommended skills.
- The agent files `vision`, `guard`, and `custodian` are present.

## Fail if

- Any command fails.
- A required file is missing.
- The run command cannot import the package.
- The starter contains secrets or local paths.
