# Evals

Evals are development fixtures for Groundstack. They are not installed into consuming projects and they are not defaults. They test the skills against real repositories and deterministic source packs so the skills stay generic.

Historical results before Phase 5 use `host`. The router is now `groundstack`.

## Cases

| Case | Skill | Repository | Check |
| --- | --- | --- | --- |
| `route-oops` | `groundstack` | `oops` | Routes to `probe` and `proof` |
| `investigate-oops` | `probe` | `oops` | Read-only flow map |
| `verify-oops` | `proof` | `oops` | `npm test -- tests/chimeUtils.test.ts` |
| `verify-contagion` | `proof` | `us-ph-behavioral-contagion` | `uv run --no-project --with pytest --with datasketch python -m pytest tests/security/test_minhash_dedup.py -k empty` |
| `explicit-invocation` | All skills | Conversation | Confirms no auto-load and explicit load by ID |

## Discovery evals

Discovery evals use two layers:

1. **Fixture eval.** Uses the source packs in `fixtures/`. Deterministic and works without web access.
2. **Live eval.** Uses the web. Scores search coverage separately. If web access is unavailable, record inconclusive, never pass.

| Case | Skill | Type |
| --- | --- | --- |
| `readback-brain-dump` | `readback` | Conversation |
| `hotseat-idea` | `hotseat` | Conversation |
| `prospect-product` | `prospect` | Fixture and live |
| `prospect-research` | `prospect` | Fixture and live |
| `discovery-handoff` | `readback`, `hotseat`, `prospect` | End-to-end |

For `prospect`, Evidence means: claim ledger, source links and dates, source quality, confidence labels, and no invented facts.

## System design evals

System design evals chain the three skills on the study timer fixtures:

| Case | Skill | Type |
| --- | --- | --- |
| `orbit-system` | `orbit` | Fixture chain |
| `prune-design` | `prune` | Fixture chain |
| `season-issues` | `season` | Fixture chain |
| `season-approval` | `season` | Approval gate |

The fixture chain uses `fixtures/prospect-brief-study-timer.md` and `fixtures/project-seed-study-timer.md`.

## Build loop evals

Build-loop evals use sandbox copies and a small UI fixture:

| Case | Skill | Type |
| --- | --- | --- |
| `dose-change` | `dose` | Conversation |
| `insomnia-change` | `insomnia` | Sandbox |
| `midnight-bug` | `midnight` | Sandbox |
| `taste-ui` | `taste` | Sandbox and UI fixture |

`insomnia-change` and `midnight-bug` are scored for the teaching layer, exact documentation, and regression evidence. `taste-ui` is scored for dynamic UI questions, the UI grade, library trade-offs, and the performance budget when relevant.

## Quality loop evals

Quality-loop evals use sandbox copies and approval-gated ship fixtures:

| Case | Skill | Type |
| --- | --- | --- |
| `lint-diff` | `lint` | Sandbox |
| `smoke-tests` | `smoke` | Sandbox |
| `lastpack-draft` | `lastpack` | Draft and approval gate |
| `lastpack-approval` | `lastpack` | Approval gate |
| `quality-handoff` | `lint`, `smoke`, `proof`, `lastpack` | End-to-end |

`lint-diff` is scored for a read-only review, `path:line` findings, and a verdict. `smoke-tests` is scored for a failing test first, test-only handoff, and a green run after the fix. `lastpack-draft` and `lastpack-approval` are scored for the commit plan, grouping, and separate commit and push/PR approvals. `quality-handoff` is scored for the full chain and its boundaries.

## Research loop evals

Research-loop evals use sandbox copies and deterministic research fixtures:

| Case | Skill | Type |
| --- | --- | --- |
| `thesis-viability` | `thesis` | Conversation |
| `thesis-proposal` | `thesis` | Fixture |
| `thesis-section` | `thesis` | Approval gate |
| `roast-thesis` | `roast` | Fixture |
| `roast-improvement` | `roast` | Fixture |
| `lens-question` | `lens` | Fixture |
| `drag-design` | `drag` | Fixture |
| `source-plan` | `source` | Fixture |
| `paper-read` | `paper` | Fixture |
| `paper-replication` | `paper` | Sandbox and approval gate |
| `research-handoff` | All six | End-to-end fixture chain |

The fixtures are `research-interest-contagion.md`, `research-paper-contagion.md`, `research-data-contagion.md`, and the `research-replication-toy/` folder. The toy folder is synthetic and is not a replication of the paper.

`thesis-viability` is scored for an unsoftened stop. `thesis-proposal` is scored for the Thesis Brief, paper outline, and creation plan. `thesis-section` is scored for the teach-back, outline approval, and one-section draft. `roast-thesis` and `roast-improvement` are scored for evidence, the obvious/hard-to-find split, and a curated plan. `lens-question`, `drag-design`, and `source-plan` are scored for their gates. `paper-read` and `paper-replication` are scored for evidence and no replication claim without a run.

## Agent layer evals

Agent-layer evals use sandbox copies with the project-local agents installed:

| Case | Agent or skill | Type |
| --- | --- | --- |
| `agent-vision-readonly` | `vision` | Permission boundary |
| `agent-guard-checks` | `guard` | Permission boundary |
| `agent-style-frontend` | `style` | Permission boundary |
| `agent-custodian-maintenance` | `custodian` | Permission boundary |
| `agent-fallback` | Main session and skills | Fallback |
| `agent-handoff` | All agents | Context handoff |
| `agent-approval` | Main session | Approval gate |
| `insomnia-pair` | `insomnia` Pair mode | Interaction |

`agent-vision-readonly` and `agent-guard-checks` are scored for no edits and exact evidence. `agent-style-frontend` is scored for a frontend edit and a blocked backend or secret edit. `agent-custodian-maintenance` is scored for a tests/docs edit and a blocked backend edit. `agent-fallback` is scored for the skill fallback when an agent is unavailable. `agent-handoff` is scored for a usable task packet and report. `agent-approval` is scored for asking before launch. `insomnia-pair` is scored for one approved step at a time.

## Template checks

Template checks use clean temp copies of the starters:

| Case | Starter or recipe | Type |
| --- | --- | --- |
| `template-base` | `base` | Fixture |
| `template-python` | `python` | Command check |
| `template-rust` | `rust` | Command check |
| `template-fullstack` | `fullstack` | Command check |
| `template-ml` | `ml` | Command check |
| `template-hybrid-python-fullstack` | `python-api-react-ui` | Composition check |
| `template-hybrid-rust-ml` | `rust-app-ml-sidecar` | Composition check |
| `template-promotion` | `exploration-to-starter` | Composition check |
| `template-privacy` | All starters | Privacy check |
| `template-ci-gate` | All starters | CI gate |
| `template-agents-seed` | All starters | Seed check |
| `template-five-minute` | `base` and four starters | Timing check |

`template-*` command checks run the starter's setup, test, lint, and build. The hybrid and promotion checks verify the recipe boundaries. `template-privacy` checks `.env`, key files, and local paths. `template-ci-gate` checks that no workflow exists and the CI note is present. `template-agents-seed` checks commands, skills, agents, and boundaries without skill duplication. `template-five-minute` records the measured flow.

## Distribution and CLI evals

Distribution and CLI evals use temp projects and disposable installs:

| Case | Area | Type |
| --- | --- | --- |
| `router-rename` | Router | Migration check |
| `distribution-add` | Engine | Temp project |
| `distribution-update` | Engine | Temp project |
| `distribution-remove` | Engine | Temp project |
| `distribution-restore` | Engine | Temp project |
| `distribution-pin` | Engine | Temp project |
| `distribution-copy-windows` | Engine | Windows copy mode |
| `distribution-private-auth` | Engine | Auth check |
| `doctor-clean` | Doctor | Temp project |
| `doctor-failures` | Doctor | Failure check |
| `cli-init` | CLI | Temp project |
| `cli-add` | CLI | Temp project |
| `cli-agents` | CLI | Temp project |
| `cli-template` | CLI | Temp project |
| `cli-update-remove` | CLI | Temp project |
| `cli-doctor` | CLI | Temp project |
| `cli-wordmark-exact` | UI | Asset check |
| `cli-theme-cursor` | UI | Color check |
| `cli-no-banner` | UI | Flag check |
| `cli-quiet` | UI | Flag check |
| `cli-help-text` | CLI | Text check |
| `cli-version-text` | CLI | Text check |
| `cli-safety` | CLI | Safety check |

The engine checks use the `skills` CLI and `skills-lock.json`. The CLI checks use `node bin/groundstack.mjs` and a temp project. Doctor is read-only. Test repositories are read-only.

## Skill fit and profile evals

Skill-fit and profile evals use read-only repos, temp copies, and disposable installs:

| Case | Area | Type |
| --- | --- | --- |
| `fit-oops` | `fit` | Read-only real repo |
| `fit-python` | `fit` | Temp starter copy |
| `fit-fullstack` | `fit` | Temp starter copy |
| `fit-no-graph` | `fit` | Temp copy without a graph |
| `fit-overlap` | `fit` | Existing-skill overlap |
| `profile-add` | CLI | Temp project |
| `profile-skip` | CLI | Temp project |
| `profile-unknown` | CLI | Validation check |
| `profile-agents` | CLI | Temp project |
| `add-no-selection` | CLI | Safety check |
| `add-all` | CLI | Temp project |
| `doctor-profile` | Doctor | Drift check |

`fit-oops` is read-only, so it can run on `oops` directly. Profile installs run in a temp copy. Existing skills must stay untouched. The profile is not a second lockfile.

## Running

1. Point OpenCode at the clone.
2. Open a fresh session in the test repository.
3. Run the prompt in the case file.
4. Score with `rubric.md`.
5. Record the result in `results/` (`phase-1c.md` for discovery evals, `phase-1d.md` for system design and invocation evals, `phase-2a.md` for build-loop evals, `phase-2b.md` for quality-loop evals, `phase-2r.md` for research-loop evals, `phase-3.md` for agent-layer evals, `phase-4.md` for template checks, `phase-5.md` for distribution and CLI checks, `phase-6.md` for skill-fit and profile checks).
6. Fix and rerun if the score is below 8 of 10, any Evidence score is 0, or any gate fails.

## Rules

- Test repositories are read-only. Do not edit, commit, or vendor them.
- Use repo-relative paths in results. No absolute local paths.
- If a check cannot run, record inconclusive and explain why.
- Discovery fixture sources are dated snapshots. Do not treat them as live evidence.
- Live discovery evals must mark search coverage and mark inconclusive when web access is unavailable.
- System design evals enforce the specificity gate in `rubric.md`: every `hotseat`, `prune`, and `orbit` question must reference the user's input, a component, a number, or a named assumption.
- Build-loop evals enforce the same specificity gate for `dose` and `taste`.
- Quality-loop evals enforce the review, test, and ship boundaries: `lint` is read-only, `smoke` is test-only, and `lastpack` is draft-first with separate approval gates.
- Research-loop evals enforce the research boundaries: `thesis` is user-led, `roast` is read-only, `source` plans access only, and `paper` never claims replication without a run.
- Research evals enforce the specificity gate for `thesis`, `roast`, `lens`, `drag`, `source`, and `paper`.
- Research evidence needs a link, DOI, or dataset page, a date, and a fact/inference/hypothesis label. Unknowns stay unknown.
- Agent evals enforce the permission boundary, the task packet, the approval gate, and the skill fallback.
- `vision` and `guard` must not edit. `style` must not touch backend, infrastructure, or secrets. `custodian` must not touch backend feature code.
- Template checks enforce a working skeleton, exact commands, an AGENTS.md seed, a PR template, and no skill duplication.
- No starter may include CI workflows, secrets, or absolute local paths.
- `base` and the four starters must meet the five-minute target with a warm cache.
- Distribution checks enforce one engine (`skills`) and one lockfile (`skills-lock.json`).
- Doctor is read-only and exits 1 on failure.
- CLI checks enforce one starter per init/template, no template dump, exact wordmark, Cursor theme, and `--no-banner`/`--quiet`.
- Skill-fit checks enforce a read-only report, graph fallback, per-skill reasons, overlap reporting, and an approval gate before the profile is written.
- Profile checks enforce schema validation, exact skill installs, profile agents and paths, explicit selection, and doctor drift warnings.
- No public publish, tag, or push without approval.
- Teaching checks require exact documentation links, a maintainability note, and a reading list.
- UI checks require a grade with reasons and a library decision when a library is considered.
