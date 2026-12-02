# Agent layer decisions

## Phase 3 names: vision, guard, style, custodian

Review, verify, UI, maintenance. The names describe the permission boundary, not a persona.

- `vision` means oversight, not visual review.
- `guard` verifies behavior, not only security.
- `style` is the UI agent, not a code formatter.
- `custodian` maintains tests, docs, and formatting.

## All four are project-local

Agent files live in `.opencode/agents/`. Project-local paths let `style` and `custodian` use the real frontend and maintenance layout. Global agents cannot know every project.

## Skills stay the source of truth

Agents wrap `lint`, `roast`, `proof`, `taste`, `probe`, and `smoke`. They do not duplicate the procedures. If an agent is unavailable, the main session uses the skill directly.

## Permissions are the reason for the agent

- `vision` cannot edit because a reviewer that can edit will fix instead of report.
- `guard` cannot edit because a verifier that can patch can make its own check pass.
- `style` edits frontend paths only because UI work must not touch backend, infrastructure, or secrets.
- `custodian` edits tests, docs, and formatting only because maintenance must not become unsupervised backend editing.

## No agent-to-agent spawning

Every agent denies `subagent`. The main session owns orchestration.

## Launch requires approval

The main session asks before launching an agent unless the user named the agent. `style` and `custodian` always require approval because they edit.

## Pair mode stays in insomnia

Paired programming needs shared context and turn-by-turn approval. A subagent has fresh context and returns a report, so pairing belongs in `insomnia` Pair mode, not a fifth agent.

## Secrets are denied twice

Each agent denies environment files and key material. The project or global config adds the second layer for the main session and future agents. `.env.example` remains readable.
