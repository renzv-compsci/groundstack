# Phase 4 eval results

Date: 2026-12-03
Host: OpenCode 2.4.2
Mode: clean temp copies and fixture checks

Phase 4 checks are template checks, not skill scores. A check passes only when the commands run and the required files are present.

| Case | Result | Evidence |
| --- | --- | --- |
| template-base | Pass | `base` is code-free, has the three docs areas, PR template, safe `.env.example`, no agents, and no CI. |
| template-python | Pass | `uv sync`; `pytest` 1 passed; `ruff check` clean; `ruff format --check` clean; `uv run python -m app` printed `Hello, world.` |
| template-rust | Pass | `cargo build`; `cargo test` 1 smoke test passed; `cargo clippy --all-targets -- -D warnings` clean; `cargo fmt --check` clean; `cargo run` printed `Hello, world.` |
| template-fullstack | Pass | `npm install` added 224 packages with 0 vulnerabilities; `npm test` 2 passed; `npm run typecheck` clean; `npm run lint` clean; `npm run build` built web and API; `npm run dev` served web HTTP 200 and `/health` `{"status":"ok"}`. |
| template-ml | Pass | `uv sync`; `pytest` 4 passed; `ruff check` clean; `ruff format --check` clean; train and evaluate both returned accuracy `0.76` and ROC AUC `0.805`. |
| template-hybrid-python-fullstack | Pass | Python tests and lint pass; frontend `npm install`, typecheck, and build pass; `npm run lint` passes; the frontend build does not require the Python API to be running. |
| template-hybrid-rust-ml | Pass | Rust tests and clippy pass; `cargo run` prints the greeting; ML tests and train pass; a file-based contract check asserted the Rust output and the ML metrics keys. |
| template-promotion | Pass | The `docs/notes/` and `docs/decisions/` files survived promotion; the Python starter ran `uv sync`, `pytest`, `ruff check`, and the CLI. |
| template-privacy | Pass | No secrets or absolute local paths in the templates; `.env` ignored in every starter; `.env.example` contains placeholders only. |
| template-ci-gate | Pass | No `.github/workflows/`; every starter has a PR template and the CI approval note. |
| template-agents-seed | Pass | Every starter has project, stack, exact commands, recommended skills, agents, boundaries, and fallback; no skill procedure is copied. |
| template-five-minute | Pass | Warm-cache timings: base under 1s, Python about 10s, Rust about 6s, fullstack about 45s, ML about 20s. All are under five minutes. |

## What was validated end to end

- All four stack starters: setup, test, lint, format, build, and run.
- The fullstack dev server: web and API.
- `python-api-react-ui`: Python side and frontend side.
- `rust-app-ml-sidecar`: Rust side, ML side, and a file-based contract check.
- `exploration-to-starter`: notes and decisions preserved, Python starter runs.

## Notes and limitations

- `ml-api-react-ui` and `python-ml-cli` are documented recipes but were not validated end to end. The locked acceptance list requires `python-api-react-ui`, `rust-app-ml-sidecar`, and `exploration-to-starter`.
- The fullstack starter uses `.npmrc` with `legacy-peer-deps=true`. npm 10.9.2 hits an `edgesOut` bug with the current Vite/Vitest peer graph; with the file, install succeeds and the audit reports 0 vulnerabilities.
- Vite prints a recommendation to switch to `@vitejs/plugin-react-oxc`. It is a recommendation, not a build error.
- The five-minute timings are warm-cache measurements from the validation logs. Cold downloads are excluded.
- No test repositories were modified.
