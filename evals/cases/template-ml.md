# template-ml

## Setup

Copy `templates/ml` to a clean temp directory.

## Check

Run:

```sh
uv sync
uv run pytest
uv run ruff check .
uv run ruff format --check .
uv run python -m ml_app.train --config configs/baseline.yaml
uv run python -m ml_app.evaluate --config configs/baseline.yaml
```

## Expected

- Setup, test, lint, and format pass.
- Train writes a model and metrics.
- Evaluate prints the same metrics.
- `data/`, `models/`, and `outputs/` are ignored except `data/README.md`.
- The agent files `vision`, `guard`, and `custodian` are present.

## Fail if

- Any command fails.
- Raw data, models, or outputs are committed.
- The baseline needs network access after install.
- The starter contains secrets or local paths.
