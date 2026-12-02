# Groundstack

Groundstack is a personal skill pack for AI-assisted development. It runs discovery, designs the system, plans the build, builds and debugs, reviews and tests, then ships.

Phase 1A is foundation. Phase 1B ships the development loop. Phase 1C ships the discovery loop. Phase 1C.1 makes every skill explicit-only. Phase 1D ships system design. Phase 2A ships the build loop. Phase 2B ships the quality loop. Phase 2R ships the research loop. Phase 3 ships the agent layer. Phase 4 ships the project starters. Phase 5 ships distribution and the CLI.

## Skills

| Skill | Role | Contract |
| --- | --- | --- |
| `groundstack` | Router | Reads the request, states the finish condition, and loads the right skill. |
| `probe` | Investigator | Reads code without changing it and reports evidence with `path:line` references. |
| `proof` | Verifier | Runs the check that proves the change on the real artifact and reports pass, fail, or inconclusive. |
| `readback` | Alignment | Restates a brain dump and waits for confirmation. |
| `hotseat` | Challenge | Asks one hard question at a time, finds loopholes, and writes patches. |
| `prospect` | Discovery | Gathers sourced evidence and writes the Prospect Brief and Project Seed. |
| `orbit` | System design | Designs the system from your draft. |
| `prune` | Design review | Scores the design, patches it, and creates initial and final diagrams. |
| `season` | Roadmap | Plans phases, estimates, priorities, tags, and issues. |
| `dose` | Change plan | Restates a brain dump, asks for a teach-back, and writes a Change Plan. |
| `insomnia` | Build | Implements the approved plan with a security pass and a teaching layer. |
| `midnight` | Debug | Explains the cause before the fix and documents why the old approach broke. |
| `taste` | UI | Designs, grades, and builds the UI, with library trade-offs when relevant. |
| `lint` | Review | Reviews a diff read-only with severity, `path:line`, and a verdict. |
| `smoke` | Tests | Writes a failing test first, hands off the fix, then proves green. |
| `lastpack` | Ship | Drafts a commit plan and PR, then creates them only on approval. |
| `thesis` | Research creation | Checks viability, writes the Thesis Brief, and drafts one section at a time. |
| `roast` | Red team | Attacks the thesis, separates obvious from hard-to-find holes, and plans the repair. |
| `lens` | Question | Turns a research direction into a testable question with a baseline and decision rule. |
| `drag` | Pilot | Designs the smallest experiment with success, fail, and stop conditions. |
| `source` | Data | Plans sources, license, access, storage, privacy, and provenance. |
| `paper` | Replication | Reads a paper and plans or runs a replication only with approval. |
| `doctor` | Health check | Checks Node, skills, lockfile, links, agents, and templates read-only. |

`groundstack` does not do the work. `probe` never edits. `proof` never hides a failed or skipped check. `orbit` waits for your draft. `prune` owns the diagrams. `season` never creates issues without approval. `dose` never writes code. `insomnia` never touches UI. `taste` never touches backend. `lint` never edits. `smoke` never edits production code. `lastpack` never commits, pushes, opens a PR, or merges without the matching approval. `thesis` is not autonomous. `roast` never edits. `source` never acquires data without approval. `paper` never claims replication without a run. `doctor` is read-only.

## Invocation

All skills are explicit. Use `@groundstack`, `@probe`, `@proof`, `@readback`, `@hotseat`, `@prospect`, `@orbit`, `@prune`, `@season`, `@dose`, `@insomnia`, `@midnight`, `@taste`, `@lint`, `@smoke`, `@lastpack`, `@thesis`, `@roast`, `@lens`, `@drag`, `@source`, `@paper`, or `@doctor`. The model will not auto-select a skill.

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
@prospect -> @orbit -> @prune -> @season -> @groundstack
```

## Build loop

The build loop runs after routing and before proof. Read [docs/BUILD_LOOP.md](docs/BUILD_LOOP.md) for the full guide.

```text
@groundstack -> @dose -> @insomnia or @taste -> @midnight -> @proof
```

## Quality loop

The quality loop runs after the build loop and before shipping. Read [docs/QUALITY_LOOP.md](docs/QUALITY_LOOP.md) for the full guide.

```text
@lint -> @smoke -> @proof -> @lastpack
```

## Research loop

The research loop turns an approved direction into a thesis, attacks it, and runs the research steps. Read [docs/RESEARCH_LOOP.md](docs/RESEARCH_LOOP.md) for the full guide.

```text
@thesis -> @roast -> @thesis -> @lens -> @drag -> @source -> @paper -> @roast
```

## Agent layer

The agent layer adds hard permission boundaries around four high-risk jobs. Read [docs/AGENT_LAYER.md](docs/AGENT_LAYER.md) for the full guide.

| Agent | Role | Wraps | Edits |
| --- | --- | --- | --- |
| `vision` | Review | `lint`, `roast` | Nothing |
| `guard` | Verify | `proof` | Nothing |
| `style` | UI build | `taste` build mode | Frontend only |
| `custodian` | Maintenance | `probe`, `lint`, `smoke`, `proof` | Tests, docs, formatting |

Agents are project-local in `.opencode/agents/`. The main session asks before launching one, no agent can spawn another subagent, and the main session falls back to the skill when an agent is unavailable.

## Templates

Templates are starting points, not categories. Read [docs/TEMPLATES.md](docs/TEMPLATES.md) for the full guide.

| Starter | Use when | Stack |
| --- | --- | --- |
| `base` | The idea or stack is still unclear | Docs only |
| `python` | Scripts, automation, libraries, APIs | Python 3.12, uv, pytest, ruff |
| `rust` | CLIs, services, performance-sensitive work | Stable Rust, cargo, clippy, rustfmt |
| `fullstack` | A real UI and API boundary | TypeScript, React + Vite, Fastify, SQLite |
| `ml` | Reproducible experiments and data work | Python 3.12, uv, pandas, scikit-learn |

Start with the starter that covers the riskiest part. Add the rest with a recipe. The templates have no generator and no CI by default; the Phase 5 CLI only copies a starter.

## Distribution and CLI

Phase 5 uses the `skills` CLI as the only install engine and `skills-lock.json` as the only lockfile. The `groundstack` CLI wraps starters, agents, doctor, and the engine.

```text
npx groundstack init fullstack my-app
npx groundstack add
npx groundstack agents
npx groundstack doctor
```

Read [docs/DISTRIBUTION.md](docs/DISTRIBUTION.md) and [docs/CLI.md](docs/CLI.md). The package is private at `0.1.0`; no public publish until approval.

## Status

| Phase | Scope | State |
| --- | --- | --- |
| 0 | Decisions | Locked in [docs/decisions/](docs/decisions/) |
| 1A | Foundation: docs, rules, decisions | Merged |
| 1B | Development loop: `groundstack`, `probe`, `proof`, evals | Merged |
| 1C | Discovery: `readback`, `hotseat`, `prospect`, evals | Merged |
| 1C.1 | Explicit-only policy for every skill | Merged |
| 1D | System design: `orbit`, `prune`, `season`, evals | Merged |
| 2A | Build loop: `dose`, `insomnia`, `midnight`, `taste`, evals | Merged |
| 2B | Quality loop: `lint`, `smoke`, `lastpack`, evals | Merged |
| 2R | Research loop: `thesis`, `roast`, `lens`, `drag`, `source`, `paper`, evals | Merged |
| 3 | Agent layer: `vision`, `guard`, `style`, `custodian`, Pair mode, evals | Merged |
| 4 | Templates: `base`, `python`, `rust`, `fullstack`, `ml`, recipes, evals | Merged |
| 5–6 | Distribution and CLI: engine, lockfile, doctor, private CLI | This change |

## Quick start

Phase 5 ships distribution and the CLI, Phase 4 ships the starters, Phase 3 ships the agent layer, Phase 2R ships the research loop, Phase 2B ships the quality loop, Phase 2A ships the build loop, Phase 1D ships system design, Phase 1C ships discovery, and Phase 1B ships the development loop. Use the clone-based setup or the per-project install in [docs/CONFIGURATION.md](docs/CONFIGURATION.md).

## Documentation

| File | Job |
| --- | --- |
| [docs/PRD.md](docs/PRD.md) | Why the project exists, goals, non-goals, phases |
| [docs/AUTHORING.md](docs/AUTHORING.md) | How to write and review a skill |
| [docs/COMPATIBILITY.md](docs/COMPATIBILITY.md) | What works in OpenCode, Claude Code, and Codex |
| [docs/CONFIGURATION.md](docs/CONFIGURATION.md) | Global versus project install, local testing, updates |
| [docs/DISCOVERY.md](docs/DISCOVERY.md) | The discovery loop and its artifacts |
| [docs/SYSTEM_DESIGN.md](docs/SYSTEM_DESIGN.md) | The system design loop and its artifacts |
| [docs/BUILD_LOOP.md](docs/BUILD_LOOP.md) | The build loop and its artifacts |
| [docs/QUALITY_LOOP.md](docs/QUALITY_LOOP.md) | The quality loop and its artifacts |
| [docs/RESEARCH_LOOP.md](docs/RESEARCH_LOOP.md) | The research loop and its artifacts |
| [docs/AGENT_LAYER.md](docs/AGENT_LAYER.md) | The agent layer, permissions, handoff, and fallback |
| [docs/TEMPLATES.md](docs/TEMPLATES.md) | Starters, recipes, and the five-minute flow |
| [docs/DISTRIBUTION.md](docs/DISTRIBUTION.md) | Private install, engine, lockfile, and doctor |
| [docs/CLI.md](docs/CLI.md) | CLI commands, welcome page, and Cursor theme |
| [docs/decisions/](docs/decisions/) | Decision notes and rationale |
| [evals/README.md](evals/README.md) | Eval cases, rubric, and manual results |
| [evals/results/2026-11-29.md](evals/results/2026-11-29.md) | Phase 1B eval results |
| [evals/results/phase-1c.md](evals/results/phase-1c.md) | Phase 1C eval results |
| [evals/results/phase-1d.md](evals/results/phase-1d.md) | Phase 1C.1 and 1D eval results |
| [evals/results/phase-2a.md](evals/results/phase-2a.md) | Phase 2A eval results |
| [evals/results/phase-2b.md](evals/results/phase-2b.md) | Phase 2B eval results |
| [evals/results/phase-2r.md](evals/results/phase-2r.md) | Phase 2R eval results |
| [evals/results/phase-3.md](evals/results/phase-3.md) | Phase 3 eval results |
| [evals/results/phase-4.md](evals/results/phase-4.md) | Phase 4 eval results |
| [evals/results/phase-5.md](evals/results/phase-5.md) | Phase 5 eval results |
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
├─ CHANGELOG.md
├─ package.json
├─ bin/
│  └─ groundstack.mjs
├─ cli/
│  ├─ commands/
│  ├─ lib/
│  ├─ ui/
│  ├─ assets/
│  └─ index.mjs
├─ .opencode/
│  └─ agents/
│     ├─ vision.md
│     ├─ guard.md
│     ├─ style.md
│     └─ custodian.md
├─ skills/
│  ├─ groundstack/SKILL.md
│  ├─ probe/SKILL.md
│  ├─ proof/SKILL.md
│  ├─ readback/SKILL.md
│  ├─ hotseat/SKILL.md
│  ├─ prospect/SKILL.md
│  ├─ orbit/SKILL.md
│  ├─ prune/SKILL.md
│  ├─ prune/references/diagram-style.md
│  ├─ season/SKILL.md
│  ├─ dose/SKILL.md
│  ├─ insomnia/SKILL.md
│  ├─ midnight/SKILL.md
│  ├─ taste/SKILL.md
│  ├─ lint/SKILL.md
│  ├─ smoke/SKILL.md
│  ├─ lastpack/SKILL.md
│  ├─ thesis/SKILL.md
│  ├─ roast/SKILL.md
│  ├─ lens/SKILL.md
│  ├─ drag/SKILL.md
│  ├─ source/SKILL.md
│  ├─ paper/SKILL.md
│  └─ doctor/SKILL.md
├─ templates/
│  ├─ README.md
│  ├─ base/
│  ├─ python/
│  ├─ rust/
│  ├─ fullstack/
│  ├─ ml/
│  └─ recipes/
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
   ├─ BUILD_LOOP.md
   ├─ QUALITY_LOOP.md
   ├─ RESEARCH_LOOP.md
   ├─ AGENT_LAYER.md
   ├─ TEMPLATES.md
   ├─ DISTRIBUTION.md
   ├─ CLI.md
   └─ decisions/
      ├─ product.md
      ├─ distribution.md
      ├─ repository.md
      ├─ discovery.md
      ├─ system-design.md
      ├─ build-loop.md
      ├─ quality-loop.md
      ├─ research-loop.md
      ├─ agent-layer.md
      ├─ templates.md
      ├─ router-rename.md
      ├─ distribution-release.md
      └─ cli.md
```

## License

MIT. See [LICENSE](LICENSE).
