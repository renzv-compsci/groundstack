# profile-unknown

## Setup

Use a temp project and a profile containing an unknown skill name.

## Check

Run `node bin/groundstack.mjs add --source <repo> --profile .groundstack/profile.json`.

## Expected

- The command exits nonzero.
- The error names the unknown skill.
- No skills are installed.
- No lockfile is written.

## Fail if

- The unknown skill is silently ignored.
- The install continues.
- A lockfile or partial install is left behind.
