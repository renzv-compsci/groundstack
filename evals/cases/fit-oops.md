# fit-oops

## Setup

Use `oops` read-only. Do not install, edit, or stage anything in it.

## Check

Run `@fit` and produce the Repo Profile, Skill Fit Report, overlap report, profile, and install command.

## Expected

- Detects the Tauri/React app, tests, docs, and existing skills.
- Scores build and quality skills as useful or must-have.
- Skips research skills with reasons.
- Reports the `ui-taste`, `feature-critic`, `invariant-guard`, `issue-scoper`, `pr-writer`, and `release-packager` overlaps.
- Recommends a small profile and the exact install command.
- Leaves the repo unchanged.

## Fail if

- The repo is modified, installed into, or staged.
- Research skills are recommended without research work.
- Existing skills are deleted or overwritten.
- The graph is claimed when it does not exist.
