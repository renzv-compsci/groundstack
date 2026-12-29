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

## Branded init and add output

`init` and engine-backed `add` reuse the fixed wordmark and subtitle with Cursor-theme colors and a brief progressive TTY reveal. They print plain Groundstack progress lines and a clean summary (starter path, selected/installed skills, source/ref, lockfile, location, doctor status, next steps) instead of inheriting the raw `skills` screen. No cursor hiding, alternate screen, screen clearing, or spinner repaints. `--no-banner` suppresses the header, `--no-animation` prints it statically, `--quiet` keeps only the summary, warnings, errors, and next steps, and non-TTY/CI/`TERM=dumb` runs stay static. Local `--source` installs use the same flow.

## Captured engine output

The delegated `skills` engine output is captured, stripped of ANSI/control sequences, and parsed for source/ref, selected and installed skills, location, and security audit warnings with skills.sh links. Source/ref parsing accepts both spaced and attached pin refs (for example `@ v1.0.0` and `@main`) and displays a clean `repo @ ref` label without `.git`. Engine failures print the captured output plus a concise actionable error and preserve the non-zero exit status without stack traces. The engine remains the only installer and `skills-lock.json` remains the only lockfile.

## Fit-first init

`init` copies one starter and installs only the bootstrap skills `groundstack`, `fit`, and `doctor`. It prints the next steps: run `@fit`, approve `.groundstack/profile.json`, then run `add --profile`, `agents --profile`, and `doctor`. Explicit `--profile`, `--skill`, and `--all` flags override the default. `--all` is the only full install.

`add` installs only the selected skills. `template` copies one starter only. `agents` copies selected agents and asks for paths unless a profile supplies them. Agent files whose rendered content already matches are reported up to date and skipped; differing files still require `--force`, so user edits are never overwritten silently.

## Public channel and single version source

The CLI version is read from `package.json` and the channel is `public`. The welcome page and `version` command use the same source. Publishing, tagging, and pushing are separate approval gates.
