# cli-update-remove

## Setup

Use a temp project with installed skills.

## Check

Run `groundstack update --source <repo>`, then `groundstack remove --source <repo>`.

## Expected

- Update refreshes the source copy.
- Remove deletes the installed skills and lockfile.
- The CLI delegates to the engine in normal mode.

## Fail if

- The CLI reimplements the engine.
- Project files are removed.
- A second lockfile appears.
