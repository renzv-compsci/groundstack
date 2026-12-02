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

## Commands keep their behavior

`init` copies one starter, installs skills, keeps starter agents, runs doctor, and prints the next step. `add` installs skills only. `template` copies one starter only. `agents` copies selected agents and asks for paths.

## Private preview

The channel is private until explicit approval. The CLI does not publish, tag, or push on its own.
