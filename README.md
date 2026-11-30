# Groundstack

Groundstack is a personal skill pack for AI-assisted development. It runs discovery, designs the system, plans the build, then routes the task, investigates the code, and proves the change.

Phase 1A is foundation. Phase 1B ships the development loop. Phase 1C ships the discovery loop. Phase 1C.1 makes every skill explicit-only. Phase 1D ships system design.

## Skills

| Skill | Role | Contract |
| --- | --- | --- |
| `host` | Router | Reads the request, states the finish condition, and loads the right skill. |
| `probe` | Investigator | Reads code without changing it and reports evidence with `path:line` references. |
| `proof` | Verifier | Runs the check that proves the change on the real artifact and reports pass, fail, or inconclusive. |
| `readback` | Alignment | Restates a brain dump and waits for confirmation. |
| `hotseat` | Challenge | Asks one hard question at a time, finds loopholes, and writes patches. |
| `prospect` | Discovery | Gathers sourced evidence and writes the Prospect Brief and Project Seed. |
| `orbit` | System design | Designs the system from your draft. |
| `prune` | Design review | Scores the design, patches it, and creates initial and final diagrams. |
| `season` | Roadmap | Plans phases, estimates, priorities, tags, and issues. |

`host` does not do the work. `probe` never edits. `proof` never hides a failed or skipped check. `orbit` waits for your draft. `prune` owns the diagrams. `season` never creates issues without approval.

## Invocation

All skills are explicit. Use `@host`, `@probe`, `@proof`, `@readback`, `@hotseat`, `@prospect`, `@orbit`, `@prune`, or `@season`. The model will not auto-select a skill.

## Discovery

Discovery is the loop before the project exists. Read [docs/DISCOVERY.md](docs/DISCOVERY.md) for the full guide.

| You have | Start with |
| --- | --- |
| A messy brain dump | `@readback` |
| A clear idea that needs challenge | `@hotseat` |
| A challenged idea that needs evidence | `@prospect` |
| A validated idea ready to design | `@orbit` |

## System design

System design is the loop after discovery. Read [docs/SYSTEM_DESIGN.md](docs/SYSTEM_DESIGN.md) for the full guide.

```text
@prospect -> @orbit -> @prune -> @season -> @host
```

## Status

| Phase | Scope | State |
| --- | --- | --- |
| 0 | Decisions | Locked in [docs/decisions/](docs/decisions/) |
| 1A | Foundation: docs, rules, decisions | Merged |
| 1B | First loop: `host`, `probe`, `proof`, evals | Merged |
| 1C | Discovery: `readback`, `hotseat`, `prospect`, evals | Merged |
| 1C.1 | Explicit-only policy for every skill | This change |
| 1D | System design: `orbit`, `prune`, `season`, evals | This change |
| 2–6 | Core workflow, agents, templates, distribution, CLI | Later |

## Quick start

Phase 1D ships system design, Phase 1C ships discovery, and Phase 1B ships the development loop. Use the clone-based setup or the per-project install in [docs/CONFIGURATION.md](docs/CONFIGURATION.md).

## Documentation

| File | Job |
| --- | --- |
| [docs/PRD.md](docs/PRD.md) | Why the project exists, goals, non-goals, phases |
| [docs/AUTHORING.md](docs/AUTHORING.md) | How to write and review a skill |
| [docs/COMPATIBILITY.md](docs/COMPATIBILITY.md) | What works in OpenCode, Claude Code, and Codex |
| [docs/CONFIGURATION.md](docs/CONFIGURATION.md) | Global versus project install, local testing, updates |
| [docs/DISCOVERY.md](docs/DISCOVERY.md) | The discovery loop and its artifacts |
| [docs/SYSTEM_DESIGN.md](docs/SYSTEM_DESIGN.md) | The system design loop and its artifacts |
| [docs/decisions/](docs/decisions/) | Decision notes and rationale |
| [evals/README.md](evals/README.md) | Eval cases, rubric, and manual results |
| [evals/results/2026-11-29.md](evals/results/2026-11-29.md) | Phase 1B eval results |
| [evals/results/phase-1c.md](evals/results/phase-1c.md) | Phase 1C eval results |
| [evals/results/phase-1d.md](evals/results/phase-1d.md) | Phase 1C.1 and 1D eval results |
| [graphify-out/GRAPH_REPORT.md](graphify-out/GRAPH_REPORT.md) | Generated decision graph report |
| [AGENTS.md](AGENTS.md) | Rules for agents working in this repository |

## Decision graph

Decision notes live in [docs/decisions](docs/decisions). Graphify indexes them into [graphify-out/GRAPH_REPORT.md](graphify-out/GRAPH_REPORT.md) and [graphify-out/graph.json](graphify-out/graph.json). Refresh the graph with the graphify skill after changing a note.

## Repository layout

```text
groundstack/
├─ .gitignore
├─ LICENSE
├─ README.md
├─ AGENTS.md
├─ skills/
│  ├─ host/SKILL.md
│  ├─ probe/SKILL.md
│  ├─ proof/SKILL.md
│  ├─ readback/SKILL.md
│  ├─ hotseat/SKILL.md
│  ├─ prospect/SKILL.md
│  ├─ orbit/SKILL.md
│  ├─ prune/SKILL.md
│  ├─ prune/references/diagram-style.md
│  └─ season/SKILL.md
├─ evals/
│  ├─ README.md
│  ├─ rubric.md
│  ├─ cases/
│  ├─ fixtures/
│  └─ results/
├─ graphify-out/
│  ├─ GRAPH_REPORT.md
│  └─ graph.json
└─ docs/
   ├─ PRD.md
   ├─ AUTHORING.md
   ├─ COMPATIBILITY.md
   ├─ CONFIGURATION.md
   ├─ DISCOVERY.md
   ├─ SYSTEM_DESIGN.md
   └─ decisions/
      ├─ product.md
      ├─ distribution.md
      ├─ repository.md
      ├─ discovery.md
      └─ system-design.md
```

## License

MIT. See [LICENSE](LICENSE).
