# AGENTS.md

Instructions for agents working in the Groundstack repository.

## Read first

1. [README.md](README.md)
2. [docs/PRD.md](docs/PRD.md)
3. [docs/AUTHORING.md](docs/AUTHORING.md)
4. [docs/CONFIGURATION.md](docs/CONFIGURATION.md)
5. [docs/decisions/](docs/decisions/)

## Scope

Phase 1A is foundation work. Phase 1B adds exactly three skills: `host`, `probe`, and `proof`, plus evals.

Do not add agents, templates, a CLI, or an npm package without explicit approval. Do not add broad domain skills such as "backend" or "Python". Skills are procedures.

## Rules

- Follow [docs/AUTHORING.md](docs/AUTHORING.md) for every skill change.
- `probe` is read-only. `proof` never claims a check it did not run.
- Never edit an installed copy. Install and update per [docs/CONFIGURATION.md](docs/CONFIGURATION.md).
- Test skill changes in `oops` and `us-ph-behavioral-contagion` before calling them done.
- Test repositories are read-only.
- Keep one job per document. Link to another doc instead of repeating it.
- Update the relevant doc and the decision notes in [docs/decisions/](docs/decisions/) in the same change.
- Use Conventional Commits with the `docs`, `skills`, `evals`, and `repo` scopes. No AI attribution.
- Refresh the decision graph with the graphify skill after changing a decision note.
- Run `git diff --check` before finishing.

## Definition of done

- The change matches the current phase scope.
- The docs it touches are updated.
- A skill change has an eval case and was tested in a real repository.
- `git diff --check` is clean.
- No secrets or local paths are staged. Commit only `graphify-out/GRAPH_REPORT.md` and `graphify-out/graph.json` from the graph output.

## Commands

Phase 1A has no suite. Phase 1B uses manual evals in `evals/`. The decision graph is refreshed with the graphify skill.

```sh
git status
git diff --check
git diff --stat
```
