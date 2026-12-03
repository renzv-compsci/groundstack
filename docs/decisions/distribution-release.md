# Distribution and CLI decisions

## One engine: the skills CLI

Groundstack uses the `skills` CLI for fetching, private authentication, linking or copying, updates, restore, checks, and the lockfile. It does not implement a second installer.

## One lockfile: skills-lock.json

The lockfile is `skills-lock.json`. No second lockfile is introduced.

## Private first

The package is private. Phase 5 started at `0.1.0`; Phase 6 is `0.2.0`. `npm link` and a packed tarball are the test paths. Public npm publish is deferred until explicit approval.

## Doctor is read-only

`doctor` reports PASS, WARN, and FAIL and exits 1 on failure. It never installs, updates, removes, or repairs.

## The CLI delegates

`init` and `template` copy starters. `add`, `update`, `remove`, `list`, `check`, and `install` delegate to the engine. `doctor` runs the installed doctor script.

## No template dump

`init` copies one starter. It never installs every template. `add` does not copy templates.

## No secrets

Private authentication uses the existing environment. Tokens are never printed or written into the project.

## Fixed wordmark and Cursor theme

The welcome page uses the fixed wordmark asset and the Cursor sunset theme. There is no portrait, coffee art, scaling, or runtime logo rendering.
