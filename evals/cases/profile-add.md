# profile-add

## Setup

Use a temp project and a valid `.groundstack/profile.json` with a subset of skills.

## Check

Run `node bin/groundstack.mjs add --source <repo> --profile .groundstack/profile.json`.

## Expected

- Only the profile skills are installed.
- `skills-lock.json` lists only those skills.
- No template is copied.
- `AGENTS.md` is unchanged.
- The profile is validated before install.

## Fail if

- Any skill outside the profile is installed.
- The lockfile contains extra skills.
- Templates or `AGENTS.md` change.
- The profile is ignored.
