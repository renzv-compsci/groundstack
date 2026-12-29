# Changelog

## 1.0.0 - public release

- Published the CLI as the unscoped public npm package `groundstack`.
- Published the skills so `npx skills add renzv-compsci/groundstack@v1.0.0` works with public access.
- Made `groundstack init` fit-first: it copies one starter, installs only `groundstack`, `fit`, and `doctor`, and prints the profile steps.
- Made `fit` treat every fresh starter (`base`, `fullstack`, `python`, `rust`, `ml`) as a new project until the user answers one stage question: open direction recommends `new-project` (bootstrap plus discovery/design: `probe`, `readback`, `hotseat`, `prospect`, `orbit`, `prune`, `season`); settled direction recommends build/quality/UI (for example `build-quality-ui`). Research/ML skills are added only when artifacts exist and `@fit` is re-run.
- Added a required Discoverability section to every Skill Fit Report with exact `npx groundstack add --skill ...` commands for skipped skills and a reminder to re-run `@fit` after product/design docs are added; profiles are a starting point, not the full catalog.
- Updated starter `AGENTS.md` Stage wording to mark fresh starters as having a chosen stack but open product direction/project stage, and updated CLI init/template/welcome/help output plus README, fit, template, and decision docs for the stage question and life cycle.
- Kept explicit `--profile`, `--skill`, and `--all` overrides, with `--all` as the full install.
- Made the CLI version and welcome page read `package.json`, with `Channel public` and default pin `v1.0.0`.
- Updated the README, CLI, distribution, fit, configuration, and template guides for public installs.
- Added a subtle progressive welcome reveal for TTY runs, disabled for non-TTY, CI, `--quiet`, `--no-banner`, and `--no-animation`.
- Branded the `groundstack init` and engine-backed `groundstack add` flows: the fixed Groundstack wordmark header reveals briefly in a TTY, progress lines cover starter copy, skill install, and doctor check, and a clean summary lists the starter path, selected/installed skills, source, lockfile, install location, doctor status, and next steps. `--no-banner`, `--no-animation`, `--quiet`, non-TTY, CI, and `TERM=dumb` remain static and clean, and broken pipes exit cleanly.
- Captured `skills` engine output for init/add instead of inheriting the raw banner and audit tables; parsed and summarized source/tag, selection, installed skills/count, location, and security audit warnings (for example `WARN fit: Snyk Medium (1 issue)` with the skills.sh link). Engine failures print the captured output plus a concise actionable error, preserve the non-zero exit status, and avoid stack traces.
- Kept `--dry-run`, local `--source` installs, `--profile`, `--skill`, `--all`, `--agents`, `--force`, `--merge`, and doctor behavior working through the branded flow.
- Made `agents` and `add --agents` skip agent files that already match rendered content and report them as up to date, so `agents --profile` works on fresh fullstack starters without `--force`; differing files still require `--force`.
- Fixed pinned source labels in init/add summaries for attached refs such as `--pin main` (clean `repo @ ref` without `.git`) while keeping default `@ v1.0.0` formatting.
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
