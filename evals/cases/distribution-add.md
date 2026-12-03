# distribution-add

## Setup

Use a temp project and a disposable skills engine install.

## Check

Run `groundstack add --source <repo> --all` in the temp project.

## Expected

- All skills are installed.
- `skills-lock.json` is written with version 1.
- Installed skill names match the lockfile.
- No templates or `AGENTS.md` are copied.

## Fail if

- Skills are missing.
- A second lockfile appears.
- Templates are copied.
- A token is printed.
