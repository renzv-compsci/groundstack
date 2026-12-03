# add-all

## Setup

Use a temp project.

## Check

Run `node bin/groundstack.mjs add --source <repo> --all`.

## Expected

- All current skills are installed.
- `skills-lock.json` lists every installed skill.
- No template is copied.
- `AGENTS.md` is unchanged.

## Fail if

- The install is partial.
- A second lockfile appears.
- Templates or `AGENTS.md` change.
