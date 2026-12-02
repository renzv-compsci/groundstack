# ML API + React dashboard

Use when the data or model is the main risk and the result needs an API and a browser surface.

## Start with

`templates/ml`.

## Add

Copy from `templates/fullstack`:

- `apps/api/` for the HTTP boundary, or wrap the model in the Python API instead
- `apps/web/` for the dashboard
- `packages/shared/` if the dashboard imports shared types
- `tsconfig.json`, `biome.json`, and `.npmrc`
- the `style` agent
- the frontend scripts and typecheck commands

Keep the ML pipeline as the data boundary.

## Merge

- Add the API and frontend commands to `AGENTS.md`.
- Add `style` with the real frontend path (`apps/web/**`).
- Define the model contract: input schema, output schema, and error shape.
- Keep model artifacts out of git.
- Keep raw data out of git.

## Validate

```sh
uv sync
uv run pytest
uv run python -m ml_app.train --config configs/baseline.yaml
npm install
npm run typecheck
npm run build
```

## Do not

- Do not put model weights or raw data in the frontend.
- Do not let the dashboard read the training data directly.
- Do not claim a production model from the toy baseline.
