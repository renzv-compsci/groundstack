# Groundstack

Groundstack is a personal skill pack for AI-assisted development. It gives an agent a small, repeatable loop: route the task, investigate the code, prove the change.

Phase 1A is foundation. Phase 1B ships the three skills and their evals.

## Skills

| Skill | Role | Contract |
| --- | --- | --- |
| `host` | Router | Reads the request, states the finish condition, and loads the right skill. |
| `probe` | Investigator | Reads code without changing it and reports evidence with `path:line` references. |
| `proof` | Verifier | Runs the check that proves the change on the real artifact and reports pass, fail, or inconclusive. |

`host` does not do the work. `probe` never edits. `proof` never hides a failed or skipped check.

## Status

| Phase | Scope | State |
| --- | --- | --- |
| 0 | Decisions | Locked in [docs/decisions/](docs/decisions/) |
| 1A | Foundation: docs, rules, decisions | Merged |
| 1B | First loop: `host`, `probe`, `proof`, evals | This change |
| 2–6 | Core workflow, agents, templates, distribution, CLI | Later |

## Quick start

Phase 1B ships the three skills. Use the clone-based setup or the per-project install in [docs/CONFIGURATION.md](docs/CONFIGURATION.md).

## Documentation

| File | Job |
| --- | --- |
| [docs/PRD.md](docs/PRD.md) | Why the project exists, goals, non-goals, phases |
| [docs/AUTHORING.md](docs/AUTHORING.md) | How to write and review a skill |
| [docs/COMPATIBILITY.md](docs/COMPATIBILITY.md) | What works in OpenCode, Claude Code, and Codex |
| [docs/CONFIGURATION.md](docs/CONFIGURATION.md) | Global versus project install, local testing, updates |
| [docs/decisions/](docs/decisions/) | Decision notes and rationale |
| [evals/README.md](evals/README.md) | Eval cases, rubric, and manual results |
| [evals/results/2026-11-29.md](evals/results/2026-11-29.md) | Phase 1B eval results |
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
│  └─ proof/SKILL.md
├─ evals/
│  ├─ README.md
│  ├─ rubric.md
│  ├─ cases/
│  └─ results/
├─ graphify-out/
│  ├─ GRAPH_REPORT.md
│  └─ graph.json
└─ docs/
   ├─ PRD.md
   ├─ AUTHORING.md
   ├─ COMPATIBILITY.md
   ├─ CONFIGURATION.md
   └─ decisions/
      ├─ product.md
      ├─ distribution.md
      └─ repository.md
```

## License

MIT. See [LICENSE](LICENSE).
