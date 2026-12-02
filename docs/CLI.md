# CLI

The `groundstack` CLI is a private preview wrapper around the skills engine, the starters, and doctor.

## Welcome page

The welcome page uses the fixed UTF-8 wordmark at `cli/assets/groundstack-wordmark.txt`. Do not redraw, scale, wrap, or trim it. Preserve leading spaces. The file has no BOM.

Subtitle:

```text
S K I L L S   F O R   T H E   L A T E   S H I F T
```

The welcome page shows the version, private preview channel, first commands, starters, and docs.

## Cursor theme

The CLI uses the Cursor sunset theme by default.

| Token | Hex |
| --- | --- |
| Text | `#E5E7EB` |
| Muted | `#A1A1AA` |
| Dim | `#6B7280` |
| Orange | `#FF8A3D` |
| Coral | `#FF5F6D` |
| Pink | `#FF3D9A` |
| Private | `#6B7280` |

- Truecolor ANSI first.
- 256-color fallback.
- Monochrome on `NO_COLOR` or non-TTY.
- No background fill.
- `--no-banner` suppresses the wordmark and subtitle.
- `--quiet` suppresses progress.
- Doctor uses text for PASS, orange for WARN, pink for FAIL.

## Commands

```text
groundstack init <starter> [dir]
groundstack add
groundstack agents
groundstack template <starter> [dir]
groundstack update
groundstack remove
groundstack list
groundstack check
groundstack install
groundstack doctor
groundstack version
groundstack help
```

## Flags

```text
--dry-run
--yes
--force
--merge
--copy
--pin <tag>
--source <path>
--no-banner
--quiet
--agents
--frontend <path>
--tests <path>
--docs <path>
```

## Behavior

- `init` copies one starter, installs skills, keeps the starter agents, runs doctor, and prints the next step.
- `add` installs skills only. It does not touch `AGENTS.md` or copy templates. Use `--agents` to copy agents.
- `agents` asks which agents and which frontend, test, and docs paths. It never overwrites without `--force`.
- `template` copies one starter only. It does not install skills.
- `update`, `remove`, `list`, `check`, and `install` delegate to the skills engine.
- `doctor` runs the installed doctor script.
- `version` prints the CLI, engine, Node, and channel.

## Private preview

The channel is `private`. The CLI does not publish, tag, or push. Those are separate approval gates.

## No runtime logo

There is no portrait, coffee art, image parsing, scaling, or runtime logo rendering. The wordmark is a fixed asset.
