# Compatibility

Groundstack targets the Agent Skills format. OpenCode is the Phase 1 host of record. Claude Code and Codex are compatibility targets, not yet validated.

## Host matrix

| Host | Skill format | Agent format | Phase 1 status |
| --- | --- | --- | --- |
| OpenCode | Agent Skills | Markdown | Primary target |
| Claude Code | Agent Skills | Markdown | Best-effort, not yet tested |
| Codex | Agent Skills support depends on version | TOML | Not validated |

Concrete paths and install commands live in [CONFIGURATION.md](CONFIGURATION.md).

## Portable rules

Skills must:

- use Markdown and optional plain scripts;
- refer to capabilities, not tool names: read files, search files, run shell commands, edit files;
- use relative links inside the skill directory;
- avoid absolute paths, usernames, and machine-specific assumptions;
- state a fallback when a capability is missing.

Skills must not:

- require a specific model;
- require subagents, hooks, or plugins for core behavior;
- write outside the repository;
- depend on network access for core behavior.

## Host-specific layers

- **Agents.** OpenCode and Claude Code use Markdown. Codex uses TOML. Keep the procedure in a skill and wrap it in a thin agent only when permissions or model choice justify it.
- **Config.** OpenCode reads its config file (`opencode.jsonc` or `opencode.json`) and the `skills` array. Claude Code and Codex have their own config. Do not put host config in a skill.
- **Discovery.** OpenCode treats the directory path as the skill ID and `name` as a label. Keep them identical anyway.

## Known gaps

- Windows symlinks may fail. Use the `--copy` install mode.
- Claude Code and Codex are not tested in Phase 1.
- The same skill name in two locations can load the wrong copy. Keep one source of truth.

## Fallbacks

- No subagents: `host` tells the user which skill to use next.
- No shell: `proof` marks the verdict incomplete and lists the missing check.
- No file search: `probe` asks for paths or narrows with file reads.
