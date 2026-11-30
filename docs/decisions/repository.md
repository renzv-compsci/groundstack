# Repository decisions

## Root AGENTS.md now

Agents load instructions from the workspace root. A docs/ copy would not be discovered automatically.

## One job per document

Docs live under `docs/`. Each file owns one job and links instead of repeating another. README.md and AGENTS.md stay at the root because GitHub and the host expect them there.

## Graph-backed decision notes

Replace the static `docs/DECISIONS.md` and `docs/CONTRIBUTING.md` with short notes under `docs/decisions/` and a graphify index in `graphify-out/`. The graph gives future sessions more context as the repository grows.

## Conventional Commits, no AI attribution

Use `type: summary`, with common scopes `docs`, `skills`, `evals`, and `repo`. No AI attribution trailers.

## All skills are explicit-only

Every skill sets `disable-model-invocation: true`. The user invokes each step by ID. This keeps the mental model clear and prevents surprise activation. The trade-off is that `host` no longer auto-routes, so routing is user-invoked.

## Phase 1A structure

Root: `.gitignore`, `LICENSE`, `README.md`, `AGENTS.md`. Docs: `docs/PRD.md`, `docs/AUTHORING.md`, `docs/COMPATIBILITY.md`, `docs/CONFIGURATION.md`, and `docs/decisions/`. Graph output: `graphify-out/GRAPH_REPORT.md` and `graphify-out/graph.json`.
