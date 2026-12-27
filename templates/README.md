# Starters

Starters are starting points, not categories. Pick the one that covers the riskiest part of the project, then add what is missing with a recipe.

## Three questions

1. **What stage is the project in?**
   - Exploration: `base`
   - Prototype or product: a stack starter
   - Research: `ml` or `base`

2. **What is the riskiest part?**
   - Data or experiments: `ml`
   - UI or product surface: `fullstack`
   - Systems or performance: `rust`
   - Automation or glue: `python`
   - Unknown: `base`

3. **What is missing?**
   - Add it with a recipe instead of creating another template.

## Starters

| Starter | Use when | Stack |
| --- | --- | --- |
| `base` | The idea or stack is still unclear | Docs only, no code |
| `python` | Scripts, automation, libraries, APIs | Python 3.12, uv, pytest, ruff |
| `rust` | CLIs, services, performance-sensitive work | Stable Rust, cargo, clippy, rustfmt |
| `fullstack` | A real UI and API boundary | TypeScript, React + Vite, Fastify, SQLite |
| `ml` | Reproducible experiments and data work | Python 3.12, uv, pandas, scikit-learn |

## Copy a starter

Prefer the public CLI. It copies one starter and installs the fit bootstrap (`groundstack`, `fit`, and `doctor`):

```sh
npx groundstack init python ../my-project
cd ../my-project
```

Then open your agent, run `@fit`, approve `.groundstack/profile.json`, and install the approved profile:

```sh
npx groundstack add --profile .groundstack/profile.json
npx groundstack agents --profile .groundstack/profile.json
npx groundstack doctor
```

Manual copy still works.

PowerShell:

```powershell
Copy-Item -Recurse templates/python ../my-project
Set-Location ../my-project
```

POSIX:

```sh
cp -R templates/python ../my-project
cd ../my-project
```

Then follow the starter README and the rename checklist below.

## Rename checklist

1. Rename the folder or project title.
2. Change the package name in `pyproject.toml`, `Cargo.toml`, or `package.json`.
3. Update imports that use the package name.
4. Update `README.md` and `AGENTS.md`.
5. Remove the starter README once your own exists.
6. Run the starter validation commands.

## Five-minute checklist

| Minute | Action |
| --- | --- |
| 0–1 | Copy the starter and rename the project |
| 1–3 | Install dependencies |
| 3–4 | Run tests, lint, and build |
| 4–5 | Run `@fit`, approve the profile, install it, and start with `@groundstack` |

This assumes a warm package cache, no CI, no deployment, and no external database. Hybrid recipes are measured separately.

## Validation commands

| Starter | Setup | Test | Lint | Build or run |
| --- | --- | --- | --- | --- |
| `base` | none | none | none | read the docs |
| `python` | `uv sync` | `uv run pytest` | `uv run ruff check .` | `uv run python -m app` |
| `rust` | `cargo build` | `cargo test` | `cargo clippy --all-targets -- -D warnings` | `cargo run` |
| `fullstack` | `npm install` | `npm test` | `npm run lint` | `npm run build` |
| `ml` | `uv sync` | `uv run pytest` | `uv run ruff check .` | `uv run python -m ml_app.train --config configs/baseline.yaml` |

## Recipes

| Recipe | Start with | Add |
| --- | --- | --- |
| [python-api-react-ui](recipes/python-api-react-ui.md) | `python` | React frontend from `fullstack` |
| [ml-api-react-ui](recipes/ml-api-react-ui.md) | `ml` | API and React frontend from `fullstack` |
| [rust-app-ml-sidecar](recipes/rust-app-ml-sidecar.md) | `rust` | Python ML sidecar from `ml` |
| [python-ml-cli](recipes/python-ml-cli.md) | `python` | ML pipeline from `ml` |
| [exploration-to-starter](recipes/exploration-to-starter.md) | `base` | Promote to a stack starter |

## CI

No starter includes a CI workflow. Add CI only with explicit approval.

## Agent files

Stack starters bundle the project-local agents:

- `python`, `rust`, and `ml`: `vision`, `guard`, `custodian`
- `fullstack`: `vision`, `guard`, `style`, `custodian`
- `base`: none

`style` appears only in `fullstack` because it needs frontend paths.
