# distribution-remove

## Setup

Use a temp project with an installed source copy.

## Check

Run `groundstack remove --source <repo>`.

## Expected

- `.agents/skills` is removed.
- `skills-lock.json` is removed.
- Other project files remain.

## Fail if

- Project files are removed.
- A second lockfile remains.
- A secret is printed.
