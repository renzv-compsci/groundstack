# CLI decisions

## Fixed wordmark asset

The wordmark is stored at `cli/assets/groundstack-wordmark.txt` as UTF-8 with no BOM. It is not redrawn, scaled, wrapped, or trimmed. Leading spaces are preserved.

## Cursor theme is always on

The CLI uses the Cursor sunset theme by default: `#E5E7EB` text, `#A1A1AA` muted, `#6B7280` dim, `#FF8A3D` orange, `#FF5F6D` coral, and `#FF3D9A` pink.

Truecolor is preferred, with a 256-color fallback. `NO_COLOR` and non-TTY use monochrome. `--no-banner` suppresses the wordmark and subtitle.

## No portrait, coffee art, or runtime logo rendering

The welcome page uses the fixed wordmark and subtitle only. There is no image parsing, scaling, or runtime logo rendering.

## One engine and one lockfile

The CLI delegates distribution to the `skills` CLI and uses `skills-lock.json`. It does not add a second installer or lockfile.

## Fit-first init

`init` copies one starter and installs only the bootstrap skills `groundstack`, `fit`, and `doctor`. It prints the next steps: run `@fit`, approve `.groundstack/profile.json`, then run `add --profile`, `agents --profile`, and `doctor`. Explicit `--profile`, `--skill`, and `--all` flags override the default. `--all` is the only full install.

`add` installs only the selected skills. `template` copies one starter only. `agents` copies selected agents and asks for paths unless a profile supplies them.

## Public channel and single version source

The CLI version is read from `package.json` and the channel is `public`. The welcome page and `version` command use the same source. Publishing, tagging, and pushing are separate approval gates.
