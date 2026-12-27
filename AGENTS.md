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

Phase 1A is foundation. Phase 1B adds `groundstack`, `probe`, and `proof`. Phase 1C adds `readback`, `hotseat`, and `prospect`. Phase 1C.1 makes every skill explicit-only. Phase 1D adds `orbit`, `prune`, and `season`. Phase 2A adds `dose`, `insomnia`, `midnight`, and `taste`. Phase 2B adds `lint`, `smoke`, and `lastpack`. Phase 2R adds `thesis`, `roast`, `lens`, `drag`, `source`, and `paper`. Phase 3 adds `vision`, `guard`, `style`, and `custodian`, plus `insomnia` Pair mode. Phase 4 adds `base`, `python`, `rust`, `fullstack`, and `ml` starters, plus recipes. Phase 5 adds distribution, `doctor`, and the `groundstack` CLI. Phase 6 adds `fit`, skill profiles, selective installs, and doctor profile drift checks. Release `1.0.0` makes the CLI and skills public and makes fit-first init the default.

Do not add a second installer, a second lockfile, or publish without explicit approval. Do not add broad domain skills such as "backend" or "Python". Skills are procedures.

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
- Default `groundstack init` installs only `groundstack`, `fit`, and `doctor`. `--profile`, `--skill`, and `--all` are explicit overrides. A bare `add` stops with guidance.
- One engine: the `skills` CLI. One lockfile: `skills-lock.json`. The profile is not a second lockfile. The CLI delegates and does not reimplement the engine.
- Existing skills are reported by `fit`, never deleted. No profile install overwrites `AGENTS.md`.
- The CLI copies one starter, never dumps every template, and never publishes without approval.
- All skills are explicit-only. Do not auto-load a skill.
- Never edit an installed copy. Install and update per [docs/CONFIGURATION.md](docs/CONFIGURATION.md).
- Test development skill changes in disposable temp projects, fixtures, or sandbox copies. Test agents in sandbox copies. Validate templates in temp copies. Validate CLI and doctor flows in temp projects.
- Test repositories are read-only.
- Keep one job per document. Link to another doc instead of repeating it.
- Update the relevant doc and the decision notes in [docs/decisions/](docs/decisions/) in the same change.
- Use Conventional Commits with the `docs`, `skills`, and `repo` scopes. No AI attribution.
- Public release steps are approval gates: do not push, open a PR, tag, publish, change visibility, or create a release without explicit approval.
- Run `git diff --check` before finishing.

## Definition of done

- The change matches the current phase scope.
- The docs it touches are updated.
- A skill change is validated in a disposable temp project or fixture.
- An agent change is validated in a sandbox copy for permissions, handoff, and fallback.
- A template change is validated in a clean temp copy with its setup, test, lint, and build commands.
- A CLI or doctor change is validated with `node bin/groundstack.mjs`, a temp project, and a non-interactive command path.
- A fit or profile change is validated in a temp project.
- `git diff --check` is clean.
- No secrets or local paths are staged.

## Commands

Use disposable temp projects and fixtures for validation. Keep test repositories read-only.

```sh
git status
git diff --check
git diff --stat
node bin/groundstack.mjs version
node bin/groundstack.mjs doctor
```
