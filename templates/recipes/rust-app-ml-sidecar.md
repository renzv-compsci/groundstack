# Rust app + ML sidecar

Use when the Rust application is clearly the product and the ML side is a supporting service or CLI.

## Start with

`templates/rust`.

## Add

Copy the Python ML pipeline from `templates/ml` into a separate `ml/` folder or repository boundary.

Choose one contract:

- JSON files
- HTTP
- a local process with stdin/stdout

Define the request and response shape before writing the integration.

## Merge

- Add the Rust and ML commands to `AGENTS.md`.
- Keep secrets in `.env`, never in code.
- Add a contract test for the boundary.
- Keep the Rust and ML dependency sets separate.
- Add `vision`, `guard`, and `custodian`; add `style` only if there is a UI.

## Validate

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

Then run one contract test across the boundary.

## Do not

- Do not merge the Rust and Python dependency graphs.
- Do not put Python model files in the Rust crate.
- Do not call the toy baseline a production model.
