# cli-add

## Setup

Use a temp project with an `AGENTS.md`.

## Check

Run `node bin/groundstack.mjs add --source <repo> --all`.

## Expected

- Skills are installed.
- `AGENTS.md` is unchanged.
- No template is copied.
- No agents are copied without `--agents`.

## Fail if

- `AGENTS.md` changes.
- A template is copied.
- Agents are copied without the flag.
