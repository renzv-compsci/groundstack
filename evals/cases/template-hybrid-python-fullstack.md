# template-hybrid-python-fullstack

## Setup

Start from `templates/python` and follow `templates/recipes/python-api-react-ui.md`.

Copy the frontend from `templates/fullstack` and merge the commands.

## Check

Run the Python checks and the frontend checks:

```sh
uv sync
uv run pytest
uv run ruff check .
npm install
npm run typecheck
npm run build
```

## Expected

- The Python package remains the backend or domain layer.
- The frontend builds without the Python API running.
- `AGENTS.md` lists both command sets.
- `style` is added with the real frontend path.
- No duplicate backend is copied from the fullstack starter.

## Fail if

- The recipe creates a new mega-template.
- The frontend build requires a running API.
- `style` can edit Python files.
- The merged commands are missing or wrong.
