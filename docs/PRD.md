# Product brief

**Status:** Draft, subject to approval.
**Platform:** OpenCode CLI first, portable skills where practical.
**Repository:** `renzv-compsci/groundstack`

## Problem

Every project needs the same AI development setup: instructions, skills, agent boundaries, and conventions. Rebuilding it per repository causes drift and duplicated work. Broad skill names such as "backend development" do not trigger reliably because they describe domains, not procedures.

## Product

A personal, reusable skill pack. The discovery loop runs before the development loop:

1. `readback` aligns the brain dump and confirms the mental model.
2. `hotseat` challenges the idea, finds loopholes, and writes patches.
3. `prospect` gathers sourced evidence and writes the Prospect Brief and Project Seed.

The system design loop runs after discovery:

1. `orbit` designs the system from the user's draft.
2. `prune` scores the design, patches it, and creates initial and final diagrams.
3. `season` plans the build and proposes issues.

The development loop is:

1. `host` routes the request and states the finish condition.
2. `probe` investigates the code read-only and reports evidence.
3. `proof` verifies the change on the real artifact and reports pass, fail, or inconclusive.

The pack is installed into a project, not rebuilt inside it. Skills are the durable layer. Agents and templates are thin wrappers added only when they earn their place.

## Goals

- Keep one source of truth for reusable AI development procedures.
- Make the agent's first action depend on the task shape.
- Produce inspectable evidence: `path:line`, commands, output, screenshots, traces.
- Stay portable across Agent Skills-compatible hosts.
- Keep each skill small enough to read and review in one sitting.
- Reduce setup time for a new repository.

## Non-goals

- Replace OpenCode, Claude Code, Codex, or any coding agent.
- Build an autonomous development platform or train models.
- Replace the IDE.
- Impose one architecture on every project.
- Ship agents, templates, a CLI, or an npm package in Phase 1.
- Support every host before the first loop is proven.

## Phases

| Phase | Scope | Exit |
| --- | --- | --- |
| 0. Decisions | License, names, test repos, root `AGENTS.md`, commit style | No ambiguity |
| 1A. Foundation | Docs, rules, license, decision graph, repository hygiene | A new reader understands the repo |
| 1B. First loop | `host`, `probe`, `proof`, evals | Works in two real repositories |
| 1C. Discovery | `readback`, `hotseat`, `prospect`, evals | Idea is aligned, challenged, and evidence-backed |
| 1C.1. Explicit-only | Every skill is explicit-only | No surprise activation |
| 1D. System design | `orbit`, `prune`, `season`, evals | Design is scored, diagrammed, and planned |
| 2. Core workflow | Plan, build, debug, review, test, ship skills | Full loop works without hand-holding |
| 3. Agents | Reviewer and verifier with permissions | Each agent exists for a permission reason |
| 4. Templates | Python, Rust, then fullstack and ML | New repo ready in under five minutes |
| 5. Distribution | `skills` CLI install, doctor, update flow | One command installs and updates |
| 6. CLI | `groundstack init`, `add`, `list`, `doctor` | Only if Phase 5 friction proves the need |

## Phase 1B success criteria

- All three skills load by ID in OpenCode.
- Each skill triggers on its eval prompt and stays quiet on an unrelated prompt.
- Each skill produces inspectable evidence.
- No `SKILL.md` exceeds 250 lines.
- The loop is tested in `oops` and `us-ph-behavioral-contagion`.
- Decision context is queryable through `graphify-out/`.
- The repository is documented and has a readable commit history.
- Node is 22.20 or later, so `npx skills` can install the pack later.

## Phase 1C success criteria

- `readback` restates and waits for confirmation.
- `hotseat` asks one question at a time, stays within the question budget, and produces a Hotseat Report and Prospect Agenda.
- `prospect` uses the Prospect Agenda, produces a claim ledger and scorecard, and writes a Project Seed.
- `prospect` never invents sources and never softens a drop verdict.
- The fixture evals pass without web access.
- The live evals are marked inconclusive when web access is unavailable.
- The end-to-end discovery handoff eval passes.

## Phase 1D success criteria

- Every skill is explicit-only.
- `orbit` waits for the draft and asks one question at a time.
- `prune` scores every dimension, creates initial and final diagrams, and gives a verdict.
- `season` produces a Roadmap and Issue Plan with tags and stop conditions.
- `season` creates nothing without explicit approval.
- The fixture chain passes.
- The graph is refreshed.
