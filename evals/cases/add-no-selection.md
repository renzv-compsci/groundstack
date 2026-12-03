# add-no-selection

## Setup

Use a temp project.

## Check

Run `node bin/groundstack.mjs add --source <repo>`.

## Expected

- The command exits nonzero.
- It prints the three choices: `--profile`, `--skill`, and `--all`.
- No skills are installed.
- No lockfile is written.

## Fail if

- The command installs all skills by default.
- The guidance is missing.
- A partial install is left behind.
