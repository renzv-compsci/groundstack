# Python ML CLI

Use when the CLI is the product surface and the ML pipeline is the engine.

## Start with

`templates/python`.

## Add

Copy from `templates/ml`:

- `src/ml_app/`
- `configs/baseline.yaml`
- the data and model ignore rules
- the pipeline tests

Keep `src/app/` as the CLI entry point.

## Merge

- Add the ML dependencies to `pyproject.toml`.
- Add the train and evaluate commands to `AGENTS.md`.
- Route the CLI to the pipeline.
- Keep configs and seeds explicit.
- Keep raw data, models, and outputs out of git.

## Validate

```sh
uv sync
uv run pytest
uv run ruff check .
uv run python -m app
uv run python -m ml_app.train --config configs/baseline.yaml
```

## Do not

- Do not duplicate the pipeline in the CLI.
- Do not hard-code data paths.
- Do not commit model artifacts.
