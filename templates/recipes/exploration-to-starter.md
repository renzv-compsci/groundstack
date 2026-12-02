# Exploration to starter

Use when a `base` project has enough clarity to choose a stack.

## Keep

- `docs/notes/`
- `docs/decisions/`
- `docs/research/`
- `AGENTS.md` history

## Promote

1. Choose the starter that covers the riskiest part.
2. Copy the starter into the project without deleting the notes.
3. Merge the starter `AGENTS.md` into the existing `AGENTS.md`.
4. Keep the old decisions and add a new decision that records the promotion.
5. Add the starter `.gitignore` and `.env.example` rules.
6. Copy the starter agent files if the stack starter includes them.
7. Run the starter validation commands.
8. Delete the base README and write the project README.

## Validate

```sh
git status
uv sync        # or cargo build / npm install
uv run pytest  # or the starter's test command
```

## Do not

- Do not throw away the notes and decisions.
- Do not keep two competing `AGENTS.md` files.
- Do not copy every starter; choose one and add recipes for the rest.
