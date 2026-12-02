# Python API + React UI

Use when the backend or domain logic is the main risk, but the project needs a browser UI.

## Start with

`templates/python`.

## Add

Copy from `templates/fullstack`:

- `apps/web/` (React + Vite)
- `packages/shared/` if the web imports shared types
- `tsconfig.json`
- `biome.json`
- `.npmrc`
- the web scripts from the root `package.json`
- `tests/smoke.test.ts` if you want a frontend contract test
- the `style` agent from `templates/fullstack/.opencode/agents/`

Keep the Python package as the API or domain layer.

## Merge

- Add the frontend setup, dev, test, typecheck, lint, format, and build commands to `AGENTS.md`.
- Add `style` with the real frontend path (`apps/web/**`).
- Keep the Python commands as the primary test and lint path.
- Add a proxy from Vite to the Python API.

## Validate

```sh
uv sync
uv run pytest
uv run ruff check .
npm install
npm run typecheck
npm run build
```

If the API is not running during the build, the frontend must still build. Runtime integration is a separate check.

## Do not

- Do not create a new mega-template.
- Do not copy the Fastify API if the Python API owns the backend.
- Do not let `style` edit Python files.
