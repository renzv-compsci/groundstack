# template-hybrid-rust-ml

## Setup

Start from `templates/rust` and follow `templates/recipes/rust-app-ml-sidecar.md`.

Copy the ML pipeline into a separate `ml/` folder and define the contract.

## Check

Run:

```sh
cargo build
cargo test
cargo clippy --all-targets -- -D warnings
```

In the ML sidecar:

```sh
uv sync
uv run pytest
uv run python -m ml_app.train --config configs/baseline.yaml
```

Then run one contract check across the chosen boundary.

## Expected

- The Rust and ML dependency sets stay separate.
- The contract is explicit: JSON, HTTP, or files.
- Both sides pass their checks.
- A contract test exists.
- Secrets stay in `.env`, not in code.

## Fail if

- The dependency graphs are merged.
- The contract is implicit.
- Either side fails.
- The toy baseline is described as a production model.
