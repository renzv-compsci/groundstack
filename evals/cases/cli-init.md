# cli-init

## Setup

Use a temp directory.

## Check

Run `node bin/groundstack.mjs init python demo --source <repo>`.

## Expected

- One starter is copied.
- Skills are installed.
- The starter agents remain.
- Doctor runs.
- The next step is printed.

## Fail if

- More than one starter is copied.
- `AGENTS.md` is overwritten outside the starter.
- Skills are missing.
- Doctor is skipped.
