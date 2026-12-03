# fit-python

## Setup

Use a temp copy of the Python starter.

## Check

Run `@fit` on the copy and produce the Skill Fit Report and profile.

## Expected

- Detects Python and the test setup.
- Recommends build and quality skills.
- Skips UI and research skills with reasons.
- Writes no files unless the user approves the profile.
- Falls back cleanly if no graph exists.

## Fail if

- `taste`, `style`, or research skills are recommended without a matching surface.
- The profile is written without approval.
- The repo is installed into or edited.
