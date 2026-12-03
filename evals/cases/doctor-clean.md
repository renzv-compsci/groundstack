# doctor-clean

## Setup

Use a temp project with installed skills, a lockfile, agents, and no duplicates.

## Check

Run `groundstack doctor` and `node skills/doctor/scripts/doctor.mjs`.

## Expected

- PASS or WARN lines for Node, skills, source or installed mode, lockfile, links, agents, templates, and the optional profile.
- Exit code 0 for healthy or warnings.
- No files change.

## Fail if

- A real problem is hidden.
- The exit code is 1 without a failure.
- Doctor edits or installs.
