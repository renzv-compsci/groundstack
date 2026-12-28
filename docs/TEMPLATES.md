# Templates

Templates are starting points, not categories. Pick the one that covers the riskiest part of the project, then add what is missing with a recipe.

## The model

```text
base + starters + recipes
```

- `base` is the code-free exploration starter.
- `python`, `rust`, `fullstack`, and `ml` are working starters with a chosen stack scaffold. All five are fresh starters; a fresh starter is still a new project by default.
- Recipes explain how to combine starters.
- The CLI copies one starter; it does not compose one.

## Fit-first flow

Use the public CLI for a new starter:

```sh
npx groundstack init fullstack my-app
cd my-app
```

The default `init` installs only `groundstack`, `fit`, and `doctor`. Open your agent, run `@fit`, answer its one stage question, approve `.groundstack/profile.json`, then run:

```sh
npx groundstack add --profile .groundstack/profile.json
npx groundstack agents --profile .groundstack/profile.json
npx groundstack doctor
```

Use `base` for exploration where product direction, architecture, and stack are open. Use `python`, `rust`, `fullstack`, or `ml` when you want a working scaffold on a chosen stack — but choosing a stack does not settle product direction. A fresh starter is a new project by default: `@fit` asks whether direction is still open (then recommends the `new-project` profile with discovery and design/planning skills) or already settled on the chosen stack (then recommends a build/quality/UI profile). Every Fit Report lists skipped skills and exact commands to add them later, and reminds you to re-run `@fit` after product/design docs or research/ML artifacts are added. Use `--all` only for an explicit full install.

## Starters

| Starter | Use when | Stack |
| --- | --- | --- |
| `base` | The idea or stack is still unclear | Docs only |
| `python` | Scripts, automation, libraries, APIs | Python 3.12, uv, pytest, ruff |
| `rust` | CLIs, services, performance-sensitive work | Stable Rust, cargo, clippy, rustfmt |
| `fullstack` | A real UI and API boundary | TypeScript, React + Vite, Fastify, SQLite |
| `ml` | Reproducible experiments and data work | Python 3.12, uv, pandas, scikit-learn |

Start with the starter that covers the riskiest part. Add the rest with a recipe.

## Fresh starters vs ongoing projects

- `base` is an exploration starter: product direction, architecture, and stack are still open. `@fit` asks one dynamic stage question and normally recommends the `new-project` profile (bootstrap plus discovery and design/planning: `probe`, `readback`, `hotseat`, `prospect`, `orbit`, `prune`, `season`).
- `python`, `rust`, `fullstack`, and `ml` are **fresh starters** with a chosen stack scaffold, not build-stage projects. Choosing a stack alone does not settle product direction, audience, scope, or architecture.
- For every fresh starter, `@fit` asks one dynamic stage question before scoring: is product direction and architecture still open (new project), or are you already building on this chosen stack with a settled direction?
  - **Open direction (normal new-repo case):** recommend `new-project` with discovery and design/planning skills. Do not score discovery/design 0 by default.
  - **Settled direction / already building:** recommend the appropriate build/quality/UI profile (for example `build-quality-ui` for fullstack), with accurate reasons and no "ongoing starter" mislabel.
- A fresh `ml` scaffold is still a new project unless the user says direction is settled. Research/ML skills (`thesis`, `roast`, `lens`, `drag`, `source`, `paper`) are added only when actual notebooks, data, experiments, research docs, papers, or replication tasks exist — re-run `@fit` when those artifacts appear.
- The lifecycle is: fresh repo -> `@fit` stage question -> new-project discovery/design profile -> create direction/design docs -> re-run `@fit` -> build/quality/UI profile -> add research/ML artifacts -> re-run `@fit` -> add research/ML skills.
- Every Fit Report includes a Discoverability section listing skills not selected with exact `npx groundstack add --skill ...` commands (for example `npx groundstack add --skill readback --skill hotseat --skill prospect`) and "re-run `@fit` after product/design docs are added". The profile is a starting point, not the full catalog.

Each working starter's `AGENTS.md` `## Stage` seed says it is a `Fresh Groundstack starter`: the stack scaffold is chosen, but product direction and project stage are still open. `base` stays exploration. The skill list is labeled `Available skills (run @fit to select the profile):` so it reads as a catalog, not a recommendation.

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
- What stage?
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
| 4–5 | Run `@fit`, answer the stage question, approve the starting profile, install it, and start with `@groundstack` |

Assumptions: warm package cache, no CI, no deployment, no external database, standard laptop. Hybrid recipes are measured separately.

## Rules

- Starters are launchpads, not labels.
- Do not create a template for every combination.
- Do not duplicate skill procedures.
- No secrets, local paths, or CI workflows.
- `.env` is ignored; `.env.example` is safe and readable.
- The user owns the copied project.
- Delete the starter README once the project has its own.
