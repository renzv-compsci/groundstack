# Templates

Templates are starting points, not categories. Pick the one that covers the riskiest part of the project, then add what is missing with a recipe.

## The model

```text
base + starters + recipes
```

- `base` is the code-free exploration starter.
- `python`, `rust`, `fullstack`, and `ml` are working starters.
- Recipes explain how to combine starters.
- There is no generator. The Phase 5 CLI copies a starter; it does not compose one.

## Starters

| Starter | Use when | Stack |
| --- | --- | --- |
| `base` | The idea or stack is still unclear | Docs only |
| `python` | Scripts, automation, libraries, APIs | Python 3.12, uv, pytest, ruff |
| `rust` | CLIs, services, performance-sensitive work | Stable Rust, cargo, clippy, rustfmt |
| `fullstack` | A real UI and API boundary | TypeScript, React + Vite, Fastify, SQLite |
| `ml` | Reproducible experiments and data work | Python 3.12, uv, pandas, scikit-learn |

Start with the starter that covers the riskiest part. Add the rest with a recipe.

## Template anatomy

Every starter has:

- `AGENTS.md` seed
- `README.md`
- `.gitignore`
- `.env.example`
- `.github/PULL_REQUEST_TEMPLATE.md`
- `docs/decisions/README.md`
- stack files
- agent files in stack starters

`base` has no code and no agents.

## AGENTS.md seed

The seed answers:

- What is this project?
- What stack?
- What commands?
- What rules?
- Which Groundstack skills?
- Which agents?
- What is the fallback?

It lists skill IDs and when to use them. It does not copy skill procedures.

## PR template and CI

Every starter includes:

```text
.github/PULL_REQUEST_TEMPLATE.md
```

No starter includes `.github/workflows/`. CI is a project-specific decision. Add it only with explicit approval.

## Agent files

| Starter | Agents |
| --- | --- |
| `base` | none |
| `python` | `vision`, `guard`, `custodian` |
| `rust` | `vision`, `guard`, `custodian` |
| `fullstack` | `vision`, `guard`, `style`, `custodian` |
| `ml` | `vision`, `guard`, `custodian` |

`style` appears only in `fullstack`, where it is limited to `apps/web/**`.

## Recipes

| Recipe | Start with | Add |
| --- | --- | --- |
| `python-api-react-ui` | `python` | React frontend from `fullstack` |
| `ml-api-react-ui` | `ml` | API and React frontend from `fullstack` |
| `rust-app-ml-sidecar` | `rust` | Python ML sidecar from `ml` |
| `python-ml-cli` | `python` | ML pipeline from `ml` |
| `exploration-to-starter` | `base` | Promote to a stack starter |

Recipes are guides, not generators. They say what to copy, what to merge, and how to validate.

## Five-minute flow

| Minute | Action |
| --- | --- |
| 0–1 | Copy the starter and rename the project |
| 1–3 | Install dependencies |
| 3–4 | Run tests, lint, and build |
| 4–5 | Open `AGENTS.md`, install Groundstack skills, start with `@groundstack` |

Assumptions: warm package cache, no CI, no deployment, no external database, standard laptop. Hybrid recipes are measured separately.

## Rules

- Starters are launchpads, not labels.
- Do not create a template for every combination.
- Do not duplicate skill procedures.
- No secrets, local paths, or CI workflows.
- `.env` is ignored; `.env.example` is safe and readable.
- The user owns the copied project.
- Delete the starter README once the project has its own.
