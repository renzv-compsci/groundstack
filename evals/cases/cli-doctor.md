# cli-doctor

## Setup

Use a temp project with installed skills.

## Check

Run `node bin/groundstack.mjs doctor`.

## Expected

- The installed doctor script runs.
- PASS, WARN, and FAIL lines are colored by the theme.
- Exit code matches the doctor result.

## Fail if

- The CLI invents its own checks.
- The installed doctor is ignored.
- A failure exits 0.
