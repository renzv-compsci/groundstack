# distribution-restore

## Setup

Use a temp project with a lockfile but no installed skills.

## Check

Run `groundstack install --source <repo>` or the engine restore command.

## Expected

- The locked skills are restored.
- The lockfile is unchanged.
- No duplicate skills appear.

## Fail if

- A locked skill is missing.
- The lockfile is rewritten incorrectly.
- A second lockfile appears.
