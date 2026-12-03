# Compatibility

Groundstack targets the Agent Skills format. OpenCode is the host of record for the agent layer. Claude Code and Codex are compatibility targets, not yet validated.

## Host matrix

| Host | Skill format | Agent format | Status |
| --- | --- | --- | --- |
| OpenCode | Agent Skills | Markdown | Primary target; four project-local agents |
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

- **Agents.** OpenCode and Claude Code use Markdown. Codex uses TOML. Keep the procedure in a skill and wrap it in a thin agent only when permissions or model choice justify it. Phase 3 ships four project-local OpenCode agents in `.opencode/agents/`: `vision`, `guard`, `style`, and `custodian`.
- **Config.** OpenCode reads its config file (`opencode.jsonc` or `opencode.json`) and the `skills` array. Claude Code and Codex have their own config. Do not put host config in a skill.
- **Templates.** Starters are plain project folders. The code, README, PR template, and AGENTS.md seed are host-agnostic. The bundled agent files are OpenCode-native; if another host does not support them, keep the files and use the skill fallback.
- **Router.** The front-door router is `groundstack`. Historical docs and eval results may say `host`; current docs use `@groundstack`.
- **CLI and doctor.** The CLI and doctor are Node tools, not host-specific skills. They use `skills-lock.json` and the `skills` engine. If the CLI is unavailable, use `npx skills` directly.
- **Skill fit.** `fit` is read-only and host-agnostic. It writes `.groundstack/profile.json` only after approval. The profile is not a second lockfile.
- **Discovery.** OpenCode treats the directory path as the skill ID and `name` as a label. Keep them identical anyway.

## Known gaps

- Windows symlinks may fail. Use the `--copy` install mode.
- Claude Code and Codex are not tested for the agent layer.
- The same skill name in two locations can load the wrong copy. Keep one source of truth.
- Frontend path globs are project-specific. Adjust `style` per project.
- Shell permissions are not a perfect sandbox. Deny broad shell or require approval.

## Fallbacks

- No subagents: the main session uses `@lint`, `@proof`, `@taste`, or `@smoke` directly.
- No agent installed: the main session uses the matching skill.
- No bundled agents: keep the starter files and use the skill fallback.
- No CLI: use `npx skills --skill ...` and `node skills/doctor/scripts/doctor.mjs` directly. The profile is optional JSON and can be maintained by hand.
- No shell: `proof` marks the verdict incomplete and lists the missing check.
- No file search: `probe` asks for paths or narrows with file reads.
