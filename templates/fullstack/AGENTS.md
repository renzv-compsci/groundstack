# AGENTS.md

## Project

A minimal TypeScript fullstack starter. Replace this with your project.

## Stack

TypeScript, React + Vite, Fastify, SQLite, npm workspaces, Vitest, Biome.

## Stage

Fresh Groundstack starter. The stack scaffold is chosen, but product direction and project stage are still open. Replace this with your project stage.

## Commands

| Action | Command |
| --- | --- |
| Setup | `npm install` |
| Dev | `npm run dev` |
| Test | `npm test` |
| Typecheck | `npm run typecheck` |
| Lint | `npm run lint` |
| Format | `npm run format` |
| Build | `npm run build` |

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

Recommended agents: `vision`, `guard`, `style`, `custodian`.

`style` edits only `apps/web/**`. It does not touch `apps/api/**`, `packages/**`, infrastructure, secrets, or CI.

All skills and agents are explicit-only. If one is unavailable, use the closest procedure and say what was skipped.
