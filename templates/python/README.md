# Python starter

A minimal Python CLI/library project with uv, pytest, and ruff.

## Prerequisites

- Python 3.12
- uv

## Setup

```sh
uv sync
```

## Test

```sh
uv run pytest
```

## Lint and format

```sh
uv run ruff check .
uv run ruff format .
```

## Run

```sh
uv run python -m app
```

## Structure

```text
src/app/        package
tests/          tests
docs/decisions/ decision log
.opencode/agents/ project-local agents
```

## Recommended loop

```text
@dose -> @insomnia -> @midnight -> @proof
-> @lint -> @smoke -> @proof -> @lastpack
```

Run `@fit` after init to choose the profile. Read `AGENTS.md` for the full skill and agent list.

## CI

CI is intentionally omitted. Add it only with explicit approval.

## Rename

1. Change `name` in `pyproject.toml`.
2. Rename `src/app/` if you want a different package name.
3. Update the import in `tests/test_main.py`.
4. Update the title in this README and `AGENTS.md`.
5. Delete this README and write your own.
