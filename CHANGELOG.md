# Changelog

## 1.0.0 - public release

- Published the CLI as the unscoped public npm package `groundstack`.
- Published the skills so `npx skills add renzv-compsci/groundstack@v1.0.0` works with public access.
- Made `groundstack init` fit-first: it copies one starter, installs only `groundstack`, `fit`, and `doctor`, and prints the profile steps.
- Made `fit` stage-aware: fresh build starters are treated as build-stage scaffolds, `base` stays exploration, and ambiguous stages get one dynamic question.
- Updated the starter `AGENTS.md` files with explicit stage wording and an available-skills catalog heading, and added stage hints to CLI init/template output.
- Kept explicit `--profile`, `--skill`, and `--all` overrides, with `--all` as the full install.
- Made the CLI version and welcome page read `package.json`, with `Channel public` and default pin `v1.0.0`.
- Updated the README, CLI, distribution, fit, configuration, and template guides for public installs.
- Added a subtle progressive welcome reveal for TTY runs, disabled for non-TTY, CI, `--quiet`, `--no-banner`, and `--no-animation`.
- Clarified terminal progress and failure messages, and verified temp-project, Windows `--copy`, and packed tarball flows.
- Removed local test and graph artifacts from the public release tree.

## 0.2.0 - private preview

- Added the `fit` skill for read-only repo inspection and skill recommendations.
- Added `.groundstack/profile.json` schema, validation, and selective installs.
- `groundstack add` now requires `--profile`, `--skill`, or `--all`.
- Added `--profile` support to `agents` and `init`, plus local-source skill filtering.
- Added doctor profile drift checks.
- Bumped the private preview to `0.2.0`.

No public npm publish in this release.

## 0.1.0 - private preview

- Renamed the router from `host` to `groundstack`.
- Added the `doctor` skill and read-only doctor script.
- Added the `groundstack` CLI with `init`, `add`, `agents`, `template`, `update`, `remove`, `list`, `check`, `install`, `doctor`, `version`, and `help`.
- Added the fixed wordmark welcome page and Cursor sunset theme.
- Added private distribution docs and the `skills-lock.json` flow.
- Added Phase 5 distribution and CLI checks.

No public npm publish in this release.
