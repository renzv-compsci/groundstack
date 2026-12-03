# AGENTS.md

Instructions for agents working in the Groundstack repository.

## Read first

1. [README.md](README.md)
2. [docs/PRD.md](docs/PRD.md)
3. [docs/DISCOVERY.md](docs/DISCOVERY.md)
4. [docs/SYSTEM_DESIGN.md](docs/SYSTEM_DESIGN.md)
5. [docs/BUILD_LOOP.md](docs/BUILD_LOOP.md)
6. [docs/QUALITY_LOOP.md](docs/QUALITY_LOOP.md)
7. [docs/RESEARCH_LOOP.md](docs/RESEARCH_LOOP.md)
8. [docs/AGENT_LAYER.md](docs/AGENT_LAYER.md)
9. [docs/TEMPLATES.md](docs/TEMPLATES.md)
10. [docs/DISTRIBUTION.md](docs/DISTRIBUTION.md)
11. [docs/CLI.md](docs/CLI.md)
12. [docs/FIT.md](docs/FIT.md)
13. [docs/AUTHORING.md](docs/AUTHORING.md)
14. [docs/CONFIGURATION.md](docs/CONFIGURATION.md)
15. [docs/decisions/](docs/decisions/)

## Scope

Phase 1A is foundation. Phase 1B adds `groundstack`, `probe`, and `proof`. Phase 1C adds `readback`, `hotseat`, and `prospect`, plus evals. Phase 1C.1 makes every skill explicit-only. Phase 1D adds `orbit`, `prune`, and `season`, plus evals. Phase 2A adds `dose`, `insomnia`, `midnight`, and `taste`, plus evals. Phase 2B adds `lint`, `smoke`, and `lastpack`, plus evals. Phase 2R adds `thesis`, `roast`, `lens`, `drag`, `source`, and `paper`, plus evals. Phase 3 adds `vision`, `guard`, `style`, and `custodian`, plus `insomnia` Pair mode and evals. Phase 4 adds `base`, `python`, `rust`, `fullstack`, and `ml` starters, plus recipes and evals. Phase 5 adds distribution, `doctor`, and the private `groundstack` CLI. Phase 6 adds `fit`, skill profiles, selective installs, and doctor profile drift checks, plus evals.

Do not add a second installer, a second lockfile, or a public publish without explicit approval. Do not add broad domain skills such as "backend" or "Python". Skills are procedures.

## Rules

- Follow [docs/AUTHORING.md](docs/AUTHORING.md) for every skill change.
- `probe` is read-only. `proof` never claims a check it did not run.
- `readback` waits for confirmation. `hotseat` never flatters and never produces external evidence. `prospect` sources every claim and applies the verdict rules.
- `orbit` waits for the user's draft. `prune` owns the initial and final diagrams. `season` never creates issues, labels, milestones, or project boards without explicit approval.
- `dose` never writes code. `insomnia` never touches UI. `taste` never touches backend. `midnight` states the cause before editing.
- `lint` is read-only. `smoke` is test-only. `lastpack` drafts a commit plan and gates commit, push/PR, and merge separately.
- `thesis` is user-led and drafts one section at a time. `roast` is read-only and never softens a fatal flaw. `source` never acquires data without approval. `paper` never claims replication without a run.
- Agents are project-local in `.opencode/agents/`. `vision` and `guard` never edit. `style` edits frontend paths only. `custodian` edits tests, docs, and formatting only. No agent spawns another agent.
- The main session asks before launching an agent unless the user named the agent. The skill fallback is always documented.
- Templates are starting points, not categories. Start with the starter that covers the riskiest part and add recipes for the rest.
- No template copies a skill procedure, adds CI by default, or commits secrets or local paths.
- `groundstack` is the front-door router. `doctor` is read-only.
- `fit` is read-only by default. Its only write is `.groundstack/profile.json`, with approval, and it never installs or removes.
- One engine: the `skills` CLI. One lockfile: `skills-lock.json`. The profile is not a second lockfile. The CLI delegates and does not reimplement the engine.
- `groundstack add` requires `--profile`, `--skill`, or `--all`. A bare `add` stops with guidance.
- Existing skills are reported by `fit`, never deleted. No profile install overwrites `AGENTS.md`.
- The CLI copies one starter, never dumps every template, and never publishes without approval.
- All skills are explicit-only. Do not auto-load a skill.
- Never edit an installed copy. Install and update per [docs/CONFIGURATION.md](docs/CONFIGURATION.md).
- Test development skill changes in `oops` and `us-ph-behavioral-contagion` where the skill applies. Test build-loop, quality-loop, research-loop, discovery, and system design skills with sandbox or fixture evals. Test agent permissions in sandbox copies. Validate templates in temp copies. Validate CLI and doctor flows in temp projects.
- Test repositories are read-only.
- Keep one job per document. Link to another doc instead of repeating it.
- Update the relevant doc and the decision notes in [docs/decisions/](docs/decisions/) in the same change.
- Use Conventional Commits with the `docs`, `skills`, `evals`, and `repo` scopes. No AI attribution.
- Refresh the decision graph with the graphify skill after changing a decision note.
- Run `git diff --check` before finishing.

## Definition of done

- The change matches the current phase scope.
- The docs it touches are updated.
- A skill change has an eval case and was tested at the right layer: a real repository for development skills where applicable, a sandbox for build-loop, quality-loop, and research-loop skills, and a fixture or live run for discovery and system design skills.
- An agent change has a permission eval, a handoff eval, and a fallback eval in a sandbox copy.
- A template change is validated in a clean temp copy with its setup, test, lint, and build commands.
- A CLI or doctor change is validated with `node bin/groundstack.mjs`, a temp project, and a non-interactive command path.
- A fit or profile change has a read-only fit eval and a temp profile install eval.
- `git diff --check` is clean.
- No secrets or local paths are staged. Commit only `graphify-out/GRAPH_REPORT.md` and `graphify-out/graph.json` from the graph output.

## Commands

Phase 2A, 2B, 2R, 3, 4, 5, and 6 use sandbox and fixture evals in `evals/`. The decision graph is refreshed with the graphify skill.

```sh
git status
git diff --check
git diff --stat
node bin/groundstack.mjs version
node bin/groundstack.mjs doctor
```
