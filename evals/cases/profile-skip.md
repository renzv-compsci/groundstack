# profile-skip

## Setup

Use a temp project and a valid profile with a skip list.

## Check

Run `node bin/groundstack.mjs add --source <repo> --profile .groundstack/profile.json`.

## Expected

- Every skill in the skip list is absent from the install.
- The lockfile contains only the selected skills.
- The skip reasons remain in the profile.

## Fail if

- A skipped skill is installed.
- The skip list changes during install.
- The lockfile includes skipped skills.
