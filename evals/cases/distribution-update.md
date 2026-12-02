# distribution-update

## Setup

Use a temp project with an installed source copy.

## Check

Change one source skill, then run `groundstack update --source <repo>`.

## Expected

- The installed copy changes.
- The lockfile remains the only lockfile.
- No duplicate skills appear.

## Fail if

- The update does not change the installed copy.
- A second lockfile appears.
- A duplicate skill appears.
