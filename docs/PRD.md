# Product brief

**Status:** Public 1.0.0 release.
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

1. `groundstack` routes the request and states the finish condition.
2. `probe` investigates the code read-only and reports evidence.
3. `proof` verifies the change on the real artifact and reports pass, fail, or inconclusive.

The build loop runs after routing:

1. `dose` plans a change from a brain dump, asks for a teach-back, and writes a Change Plan.
2. `insomnia` implements the approved plan with a security pass and teaching notes.
3. `midnight` explains why the old approach broke and why the fix works.
4. `taste` designs, grades, builds the UI, and compares UI libraries when relevant.

The quality loop is:

1. `lint` reviews the diff read-only and reports findings with `path:line`.
2. `smoke` writes unit, integration, and end-to-end tests, starting with a failing test.
3. `lastpack` drafts a commit plan and pull request, and creates them only with approval.

The research loop is:

1. `thesis` checks viability and creates the proposal and section drafts with the user in control.
2. `roast` red-teams the thesis, separates obvious from hard-to-find holes, and plans the repair.
3. `lens` turns the direction into a testable question.
4. `drag` designs the smallest experiment.
5. `source` plans data sources, access, license, privacy, and provenance.
6. `paper` reads a paper and plans or runs a replication only with approval.

The agent layer adds four project-local subagents: `vision` for review, `guard` for verification, `style` for frontend work, and `custodian` for maintenance. The main session keeps approval and the next action.

The template layer adds five starters: `base`, `python`, `rust`, `fullstack`, and `ml`. `base` is code-free for exploration. Recipes cover overlap between starters. Starters are starting points, not categories.

The distribution layer uses the `skills` CLI as the only engine and `skills-lock.json` as the only lockfile. The `groundstack` CLI wraps starters, agents, doctor, and the engine. The router is `groundstack`, not `host`. The package is public at `1.0.0`; publishing and repository visibility are approval gates.

The fit layer inspects a repository, including a freshly initialized starter, scores every relevant skill, and recommends the smallest useful profile. The approved profile lives at `.groundstack/profile.json`. `groundstack add --profile` installs only that set, and `groundstack add` requires an explicit selection. `fit` is read-only by default and never installs. Default `init` installs only `groundstack`, `fit`, and `doctor`, then guides the user through the approved profile.

The pack is installed into a project, not rebuilt inside it. Skills are the durable layer. Agents and templates are thin wrappers added only when they earn their place.

## Goals

- Keep one source of truth for reusable AI development procedures.
- Make the agent's first action depend on the task shape.
- Produce inspectable evidence: `path:line`, commands, output, screenshots, traces.
- Stay portable across Agent Skills-compatible hosts.
- Keep each skill small enough to read and review in one sitting.
- Reduce setup time for a new repository.
- Install only the skills that fit the repo.

## Principles

- Skills are procedures, not personas.
- Plans start with a brain dump and a teach-back.
- Every skill is explicit-only.
- Questions are dynamic and specific to your input.
- Evidence over claims.
- Side effects require explicit approval.
- Build includes a security pass and teaching notes.
- Debug explains the cause before the fix and documents the lesson.
- UI taste is design, grade, build, and library choice.
- Tests include unit tests first.
- Research is user-led, red-teamed, and never invents evidence.
- Commit and PR creation are draft-first.
- PR template by default, CI only on approval.
- Templates are starting points, not categories.
- One engine and one lockfile.
- Skill fit before install; no skill bloat.
- Public release with explicit publish and visibility gates.
- Agents and templates are thin wrappers.
- Distribution is git-first.
- 8/10 baseline, 9 strong, 10 excellent with calibration.
- Human ownership over autonomous output.

## Non-goals

- Replace OpenCode, Claude Code, Codex, or any coding agent.
- Build an autonomous development platform.
- Train models.
- Replace the IDE.
- Impose one architecture on every project.
- Add broad domain skills.
- Ship agents, templates, or a CLI before their phase.
- Publish an npm package or change repository visibility without explicit approval.
- Support every host before the core loops are proven.
- Add CI/CD to templates without approval.
- Create commits or pull requests without approval.

## Phases

| Phase | Scope | Exit |
| --- | --- | --- |
| 0. Decisions | License, names, root `AGENTS.md`, commit style | No ambiguity |
| 1A. Foundation | Docs, rules, license, decision notes, repository hygiene | A new reader understands the repo |
| 1B. Development loop | `groundstack`, `probe`, `proof` | Works in temp projects |
| 1C. Discovery | `readback`, `hotseat`, `prospect` | Idea is aligned, challenged, and evidence-backed |
| 1C.1. Explicit-only | Every skill is explicit-only | No surprise activation |
| 1D. System design | `orbit`, `prune`, `season` | Design is scored, diagrammed, and planned |
| 2A. Build loop | `dose`, `insomnia`, `midnight`, `taste` | Change planned, built, debugged, UI graded, verified |
| 2B. Quality loop | `lint`, `smoke`, `lastpack` | Reviewed, tested, drafted, shipped on approval |
| 2R. Research loop | `thesis`, `roast`, `lens`, `drag`, `source`, `paper` | Thesis, red team, question, experiment, data plan, paper replication |
| 3. Agents | `vision`, `guard`, `style`, `custodian` | Permissions enforced, context handoff works |
| 4. Templates | `base`, Python, Rust, fullstack, ML, recipes | New repo in five minutes, PR template default, CI on approval |
| 5. Distribution and CLI | `skills` engine, lockfile, doctor, `groundstack` CLI, welcome page | One CLI installs, updates, diagnoses, and starts projects |
| 6. Skill fit | `fit`, `.groundstack/profile.json`, selective `add`, profile agents, doctor drift check | Only relevant skills install; existing skills stay untouched |

The Phase 2A, 2B, 2R, 3, 4, 5, and 6 names are final. Release `1.0.0` makes the CLI and skills public and makes fit-first init the default.

## Phase 1B success criteria

- All three skills load by ID in OpenCode.
- Each skill triggers on its intended request and stays quiet on unrelated requests.
- Each skill produces inspectable evidence.
- No `SKILL.md` exceeds 250 lines.
- The loop is validated in disposable temp projects.
- The repository is documented and has a readable commit history.
- Node is 22.20 or later, so `npx skills` can install the pack later.

## Phase 1C success criteria

- `readback` restates and waits for confirmation.
- `hotseat` asks one question at a time, stays within the question budget, and produces a Hotseat Report and Prospect Agenda.
- `prospect` uses the Prospect Agenda, produces a claim ledger and scorecard, and writes a Project Seed.
- `prospect` never invents sources and never softens a drop verdict.
- Discovery validation works without web access.
- Live research checks are marked inconclusive when web access is unavailable.
- The discovery handoff runs `readback -> hotseat -> prospect`.

## Phase 1D success criteria

- Every skill is explicit-only.
- `orbit` waits for the draft and asks one question at a time.
- `prune` scores every dimension, creates initial and final diagrams, and gives a verdict.
- `season` produces a Roadmap and Issue Plan with tags and stop conditions.
- `season` creates nothing without explicit approval.
- The design chain is validated in a fixture project.

## Phase 2A success criteria

- `dose` restates the brain dump, asks for a teach-back, runs the plan strength check, and produces a Change Plan.
- `insomnia` implements the approved plan with the smallest diff, runs focused tests, completes the security pass, and writes the teaching layer, decision notes, and reading list.
- `midnight` states the cause before editing, documents why the old approach broke and why the fix works, and writes a lesson.
- `taste` asks dynamic UI questions, compares UI libraries when relevant, writes a performance budget when relevant, grades the UI, and builds frontend changes.
- The loop works on a real change.
- Each skill is validated in a disposable temp project and meets the 8/10 quality bar.

## Phase 2B success criteria

- `lint` reports correctness, regressions, scope creep, missing tests, and security with `path:line`, and stays read-only.
- `smoke` writes a failing test first, then a passing one, across unit, integration, and end-to-end levels as relevant, and never edits production code.
- `lastpack` drafts a commit plan and pull request by default and creates commits, push, PR, or merge only with the matching explicit approval.
- Each skill is validated in a disposable temp project and meets the 8/10 quality bar.

## Phase 2R success criteria

- `thesis` produces a viability scorecard and verdict, a Thesis Brief, a paper outline, and section drafts with user approval.
- `thesis` never writes the whole thesis in one pass.
- `roast` separates obvious holes from hard-to-find errors, gives a verdict, and produces a curated Improvement Plan without editing the thesis.
- `lens` produces a testable question, hypothesis, baseline, metrics, threats to validity, and decision rule.
- `drag` produces the smallest experiment with success, fail, and stop conditions, and cost.
- `source` produces a data plan with sources, license, access, contacts, storage, privacy, and provenance.
- `paper` produces a replication plan and does not claim replication without running it.
- No invented sources, data, licenses, contacts, or results.
- Each skill is validated in a disposable temp project and meets the 8/10 quality bar.

## Phase 3 success criteria

- `vision` cannot edit.
- `guard` cannot edit and may run checks.
- `style` edits only frontend paths and never touches backend, infrastructure, or secrets.
- `custodian` edits only tests, docs, and formatting; it never edits backend feature code.
- Each agent has a permission reason, no agent duplicates a skill, and context handoff works.
- No agent can spawn another subagent.
- Agent launch requires approval unless the user named the agent.
- The main session falls back to the skill when an agent is unavailable.
- `insomnia` Pair mode works one step at a time.
- Each agent is validated in a sandbox copy and meets the 8/10 quality bar.

## Phase 4 success criteria

- `base` exists and is code-free.
- `python`, `rust`, `fullstack`, and `ml` starters exist and run.
- Each starter has an `AGENTS.md` seed, README, commands, recommended skills, PR template, `.gitignore`, and `.env.example`.
- Stack starters bundle the project-local agents; `style` appears only in `fullstack`.
- Five recipes exist, and `python-api-react-ui`, `rust-app-ml-sidecar`, and `exploration-to-starter` are validated.
- CI workflows are omitted by default and added only with approval.
- No skill duplication, secrets, or local paths.
- `base` and the four starters are ready in under five minutes with a warm cache.
- Each template is validated in a clean temp copy.

## Phase 5 success criteria

- `@groundstack` is the router and no current `@host` references remain.
- Node is 22.20 or later.
- `npx skills add` works with the public repository.
- `skills-lock.json` restores, updates, and pins.
- Version pinning and the Windows copy fallback are tested.
- `doctor` checks Node, skills, duplicates, lockfile, links, agents, and templates.
- `groundstack init/add/agents/template/update/remove/list/check/install/doctor/version/help` work.
- The approved wordmark prints exactly, and the Cursor theme is the default.
- `--no-banner` and `--quiet` work.
- No portrait, coffee art, runtime logo rendering, second installer, or second lockfile.
- Public publish and repository visibility are explicit approval gates.
- Docs and decisions are updated.

## Phase 6 success criteria

- `fit` inspects a repository, including a fresh starter, read-only and produces a Skill Fit Report.
- `fit` uses optional graph input when available and falls back cleanly when it is absent.
- Every recommended skill has a score and a reason.
- Existing skills and agents are inventoried and never deleted.
- The profile schema is version 1 and validates skills, agents, paths, skip, and overlaps.
- The profile is written only after approval.
- Default `init` installs only `groundstack`, `fit`, and `doctor` and prints the fit-first next steps.
- `groundstack add` requires `--profile`, `--skill`, or `--all`.
- `groundstack add --profile` installs exactly the profile.
- `groundstack add --skill` installs exactly the named skills.
- `groundstack add --all` is the only full install.
- `groundstack agents --profile` uses the profile agents and paths.
- Local source installs support the same skill filter.
- `doctor` reports profile drift without removing anything.
- Existing custom skills stay untouched.
- Version is `1.0.0` and public.
- Docs and decisions are updated.
