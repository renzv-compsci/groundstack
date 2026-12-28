# AGENTS.md

## Project

A minimal Python project. Replace this with your project.

## Stack

Python 3.12, uv, pytest, ruff.

## Stage

Fresh Groundstack starter. The stack scaffold is chosen, but product direction and project stage are still open. Replace this with your project stage.

## Commands

| Action | Command |
| --- | --- |
| Setup | `uv sync` |
| Test | `uv run pytest` |
| Lint | `uv run ruff check .` |
| Format | `uv run ruff format .` |
| Run | `uv run python -m app` |

## Rules

- Use Conventional Commits.
- Do not add AI attribution.
- Never commit secrets or local paths.
- Ask before adding CI or changing workflows.
- Run the tests and `git diff --check` before finishing.
- Use the repository PR template.
- Keep decisions in `docs/decisions/`.

## Groundstack

Run `@fit` to choose the profile, then start with `@groundstack`.

Available skills (run @fit to select the profile):
- Discovery: `readback`, `hotseat`, `prospect`
- Design: `orbit`, `prune`, `season`
- Build: `dose`, `insomnia`, `taste`, `midnight`, `proof`
- Quality: `lint`, `smoke`, `lastpack`
- Research: `thesis`, `roast`, `lens`, `drag`, `source`, `paper`

Recommended agents: `vision`, `guard`, `custodian`.

All skills and agents are explicit-only. If one is unavailable, use the closest procedure and say what was skipped.
