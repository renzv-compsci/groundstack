# Agent layer

The agent layer adds hard permission boundaries around a few high-risk jobs. It does not replace the skills or the main session.

## The four agents

| Agent | Role | Wraps | Edits |
| --- | --- | --- | --- |
| `vision` | Review | `lint`, `roast` | Nothing |
| `guard` | Verify | `proof` | Nothing |
| `style` | UI build | `taste` build mode | Frontend presentation paths |
| `custodian` | Maintenance | `probe`, `lint`, `smoke`, `proof` | Tests, docs, formatting |

The main session stays the orchestrator. It plans, asks for approval, launches the agent, reads the report, and decides the next step.

## Why these four

- A reviewer that can edit will fix instead of report. `vision` cannot edit.
- A verifier that can patch can make its own check pass. `guard` cannot edit.
- UI work must not leak into backend, infrastructure, or secrets. `style` is frontend-only.
- Maintenance must not become unsupervised backend editing. `custodian` is limited to tests, docs, and formatting.

No agent exists for planning, backend building, shipping, research creation, or data acquisition. Those jobs need broad context, broad edit access, or approval-gated side effects.

## Permission model

Agent files live in `.opencode/agents/`:

```text
.opencode/agents/
├─ vision.md
├─ guard.md
├─ style.md
└─ custodian.md
```

Each file sets:

- `mode: subagent`
- an ordered permission list
- a body that is the system prompt

The last matching permission wins. The parent session may launch only the agents its own `subagent` permission allows.

| Agent | Allowed | Denied | Reason |
| --- | --- | --- | --- |
| `vision` | Read, git diff/status/log/show, `lint`, `roast` | Edit, broad shell, subagents, secrets | Review must not modify the artifact |
| `guard` | Read, check commands with approval, `proof` | Edit, subagents, secrets | Verification must not patch the artifact |
| `style` | Read, frontend edit paths, UI commands with approval, `taste` | Backend, infrastructure, secrets, CI, subagents | UI scope |
| `custodian` | Read, tests/docs/formatting edits, check commands with approval, `probe`, `lint`, `smoke`, `proof` | Backend feature code, infrastructure, secrets, CI, shipping, subagents | Maintenance scope |

## Secret policy

The agent files deny secret reads directly:

- `.env` and other environment files are denied.
- `.env.example` is allowed.
- `secrets/`, `.secrets/`, and `.ssh/` are denied.
- Private keys and key stores are denied.

Add the same rules to the project or global `opencode.jsonc` as a second layer. The global rule covers the main session and future agents. Order matters: deny `.env*` first, then allow `.env.example`.

## Task packet

A subagent gets fresh context. The parent sends:

- Goal
- Artifact paths
- Diff, plan, or thesis
- Evidence already gathered
- What to check
- What not to touch
- Output shape

The agent returns:

- Claim
- Findings or commands
- Verdict
- Gaps
- Next action

The parent decides what happens next. The agent does not continue on its own.

## Launch policy

- The main session asks before launching an agent unless the user named the agent.
- `style` and `custodian` always require approval because they edit.
- Read-only agents may be proposed for parallel checks.
- No agent may spawn another subagent.
- No automatic agent selection.

## Fallback

If the host does not support subagents, or the agent is not installed, use the skill directly:

| Agent | Fallback |
| --- | --- |
| `vision` | `@lint` or `@roast` |
| `guard` | `@proof` |
| `style` | `@taste` |
| `custodian` | `@smoke`, `@probe`, `@lint`, or `@proof` |

The procedure is the same. Only the hard permission isolation is lost. The skills remain the source of truth.

## Pair mode

`insomnia` has a Pair mode for step-by-step work in the main session. It is not an agent. The user and the main session share context, approve one small step at a time, run the focused check, and write a Pairing Report.

## Rules

- Agents wrap skills; they do not duplicate them.
- The main session owns approval and the next action.
- Each agent has a documented permission reason.
- No agent can edit outside its boundary.
- No secrets are read, logged, or staged.
- The skill fallback is always documented and tested.
