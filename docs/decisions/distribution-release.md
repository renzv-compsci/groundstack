# Distribution and CLI decisions

## One engine: the skills CLI

Groundstack uses the `skills` CLI for fetching, linking or copying, updates, restore, checks, and the lockfile. It does not implement a second installer.

## One lockfile: skills-lock.json

The lockfile is `skills-lock.json`. No second lockfile is introduced.

## Public release

Groundstack `1.0.0` is published as the unscoped public npm package `groundstack`. The repository is public at `renzv-compsci/groundstack`. Public installs use `npx groundstack` and `npx skills add renzv-compsci/groundstack@v1.0.0` without extra authentication. Publishing, tagging, and repository visibility are approval gates.

## Doctor is read-only

`doctor` reports PASS, WARN, and FAIL and exits 1 on failure. It never installs, updates, removes, or repairs.

## The CLI delegates

`init` and `template` copy starters. `add`, `update`, `remove`, `list`, `check`, and `install` delegate to the engine. `doctor` runs the installed doctor script.

## Fit-first init

Default `init` installs only `groundstack`, `fit`, and `doctor`, then points to `@fit` and the approved profile. `--profile`, `--skill`, and `--all` are explicit overrides.

## No template dump

`init` copies one starter. It never installs every template. `add` does not copy templates.

## No secrets

Tokens are never printed or written into the project. Public installs require no extra authentication.

## Fixed wordmark and Cursor theme

The welcome page uses the fixed wordmark asset and the Cursor sunset theme. There is no portrait, coffee art, scaling, or runtime logo rendering.
