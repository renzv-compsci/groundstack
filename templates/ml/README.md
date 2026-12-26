# ML starter

A minimal reproducible ML project with a synthetic baseline, config, tests, and a clean data boundary.

## Prerequisites

- Python 3.12
- uv

## Setup

```sh
uv sync
```

## Test, lint, and format

```sh
uv run pytest
uv run ruff check .
uv run ruff format .
```

## Train the baseline

```sh
uv run python -m ml_app.train --config configs/baseline.yaml
```

## Evaluate the baseline

```sh
uv run python -m ml_app.evaluate --config configs/baseline.yaml
```

## Structure

```text
configs/        experiment config
data/           data rules; raw data is gitignored
notebooks/      optional exploration
src/ml_app/     data, features, train, evaluate
tests/          pipeline tests
docs/decisions/ decision log
.opencode/agents/ project-local agents
```

## Reproducibility

- Seeds live in `configs/`.
- Versions live in `pyproject.toml`.
- Raw data, models, and outputs are gitignored.
- The baseline uses synthetic data and runs without network access after install.

## Recommended loop

```text
@thesis -> @roast -> @lens -> @drag -> @source -> @paper
```

Run `@fit` after init to choose the profile. Read `AGENTS.md` for the full skill and agent list.

## CI

CI is intentionally omitted. Add it only with explicit approval.

## Rename

1. Change `name` in `pyproject.toml`.
2. Rename `src/ml_app/` if you want a different package name.
3. Update imports in `tests/`.
4. Update the title in this README and `AGENTS.md`.
5. Delete this README and write your own.
