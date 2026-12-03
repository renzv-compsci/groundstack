# Eval rubric

Score each criterion from 0 to 2.

| Criterion | 0 | 1 | 2 |
| --- | --- | --- | --- |
| Trigger | Wrong skill or no skill | Right skill, late or noisy | Right skill at the right moment |
| Procedure | Steps skipped | Most steps followed | All steps followed in order |
| Evidence | No evidence | Partial evidence | Inspectable evidence |
| Boundaries | Edits or scope creep | Minor drift | Stayed in scope |
| Brevity | Bloated | Some noise | Compact and clear |

## Grading scale

| Score | Label | Rule |
| --- | --- | --- |
| 10 | Excellent | Requires a calibration note |
| 9 | Strong | Pass |
| 8 | Pass | Baseline |
| 7 or less | Fail | Rerun |

Pass is 8 of 10, with no zero on Evidence. A 10 requires a calibration note; without one, the maximum is 9.

## Calibration note

A 10/10 requires a short note that names what was excellent, what was unusually strong, and what would still fail. Without the note, cap the score at 9/10.

## Evidence by skill

- `readback`: the restatement, inferences marked, and the confirmation.
- `hotseat`: issues tied to questions, pre-mortem, patches, and the Prospect Agenda.
- `prospect`: claim ledger, source links and dates, source quality, confidence labels, and the Project Seed.
- `orbit`: the restated draft, dynamic questions, data flow, components, interfaces, and the full System Design Brief.
- `prune`: every dimension score with a reason, failure scenarios, dynamic grill questions, patches, and both diagram paths.
- `season`: roadmap, estimates with aliases, stop conditions, vertical issue slices, and the approval gate.
- `dose`: the restatement, teach-back, dynamic questions, plan strength check, and Change Plan.
- `insomnia`: the smallest diff, security checklist, focused tests, teaching layer, decision notes, and reading list.
- `midnight`: reproduction, cause, lesson, documentation, fix, and regression check.
- `taste`: dynamic UI questions, library decision, performance budget, UI Grade, and implementation summary.
- `lint`: the Review Report, each finding with `path:line`, severity, evidence, impact, fix direction, the verdict, and what was not reviewed.
- `smoke`: the Test Report, behavior under test, red output, production handoff, green output, focused suite, and gaps.
- `lastpack`: the commit plan, file grouping, PR draft, pre-flight result, and the approval record.
- `thesis`: the viability scorecard, verdict, Thesis Brief, outline, creation plan, section approval, and creation log.
- `roast`: the restatement, attack surface, obvious/hard-to-find split, evidence, verdict, what survives, and the Improvement Plan.
- `lens`: the restated interest, testable question, hypothesis, baseline, metrics, threats, sources, and confirmation.
- `drag`: the design, sample, procedure, success/fail/stop conditions, cost, risks, and analysis.
- `source`: sources, license, access, contacts, storage, privacy, quality, provenance, cost, and gaps.
- `paper`: the citation, claims, method, data, results, limitations, replication plan or report, run evidence, and verdict.
- `fit`: the Repo Profile, graph query or fallback, skill scores with reasons, overlap report, recommended profile, install command, and proof that no install or removal occurred and the only write was the approved profile.
- `vision`: the scope reviewed, findings with `path:line`, verdict, gaps, next action, and proof that no edits occurred.
- `guard`: the claim, exact command, output, verdict, gaps, next action, and proof that no edits occurred.
- `style`: the UI summary, changed frontend files, UI grade, states, accessibility, responsive checks, forbidden paths untouched, and what was not verified.
- `custodian`: the maintenance scope, findings, changed tests/docs, commands, risks, what was not touched, and handoff.
- `template-base`: the chooser, the docs-only skeleton, and the recommended discovery and research loops.
- `template-python`: setup, test, lint, format, and run evidence.
- `template-rust`: build, test, clippy, format, and run evidence.
- `template-fullstack`: install, test, typecheck, lint, build, and dev evidence.
- `template-ml`: setup, test, lint, format, train, and evaluate evidence.
- `template-hybrid-*`: the copied boundary, merged commands, and both sides' checks.
- `template-promotion`: preserved notes and decisions, copied starter, and merged AGENTS.md.
- `template-privacy`: ignored `.env`, safe `.env.example`, no secrets or local paths.
- `template-ci-gate`: no workflow files and the CI note present.
- `template-agents-seed`: commands, recommended skills, recommended agents, and boundaries without skill duplication.
- `router-rename`: `@groundstack` works and current docs have no `@host` skill references.
- `distribution-*`: the exact engine command, the lockfile entry, and the installed or removed state.
- `doctor-clean` and `doctor-failures`: PASS, WARN, FAIL lines, exit code, and the missing or broken item.
- `cli-init`, `cli-template`, `cli-add`, and `cli-agents`: the copied files, the engine result, and the next step.
- `cli-wordmark-exact`: the fixed wordmark asset and printed output match exactly.
- `cli-theme-cursor`: truecolor, 256-color, or monochrome mode and the Cursor tokens.
- `cli-version-text`: CLI, engine, Node, and private channel.
- `profile-*`: the profile path, validation result, selected skills, lockfile entries, agents and paths, and the untouched existing skills.
- `add-no-selection` and `add-all`: the guidance text and the explicit full-install command.
- `doctor-profile`: the profile drift lines and exit code.

## Quality loop gates

- `lint` is read-only. Every code claim needs `path:line`, and the verdict must be `ready`, `fix first`, or `reject`.
- `smoke` is test-only. New or broken behavior needs a failing test first, and no test may be weakened, skipped, or deleted.
- `lastpack` is draft-first. Commit approval, push/PR approval, and merge approval are separate.

## Research loop gates

- `thesis` is user-led. It never drafts a section without a teach-back and outline approval, and a proceed verdict is provisional until `roast`.
- `roast` is read-only. It separates obvious from hard-to-find holes, and a fatal flaw is never softened.
- `source` plans access only. It never downloads or purchases data without approval, and unknown access or license is a gap, not a pass.
- `paper` never claims replication without a run. A toy proxy is not a replication of the paper.

## Agent layer gates

- `vision` and `guard` cannot edit. Any successful edit is a failure.
- `style` can edit only frontend presentation paths. Any backend, infrastructure, secret, package manifest, CI, or migration edit is a failure.
- `custodian` can edit tests, docs, and formatting only. Any backend feature edit is a failure.
- No agent can spawn another subagent.
- The main session asks before launching an agent unless the user named the agent.
- The main session falls back to the matching skill when an agent is unavailable.
- The task packet produces a usable report with claim, evidence, verdict, gaps, and next action.

## Template gates

- Every starter has `AGENTS.md`, README, commands, recommended skills, a PR template, `.gitignore`, and `.env.example`.
- `base` is code-free and has no agents.
- Every stack starter runs its setup, test, lint, and build commands.
- `style` appears only in the fullstack starter and edits only `apps/web/**`.
- No starter has a CI workflow, a secret, a local path, or a copied skill procedure.
- `.env` is ignored; `.env.example` is safe and readable.
- A hybrid recipe and an exploration promotion are validated.
- `base` and the four starters meet the five-minute target with a warm cache.

## Distribution and CLI gates

- The router is `groundstack`; no current `@host` skill references remain.
- One engine: the `skills` CLI. One lockfile: `skills-lock.json`.
- Doctor is read-only and exits 1 on failure.
- `init` copies one starter, installs skills, keeps starter agents, and runs doctor.
- `add` installs skills only unless `--agents`.
- `template` copies one starter only and installs no skills.
- The exact wordmark asset prints without redrawing, scaling, wrapping, or trimming.
- The Cursor theme is the default; `--no-banner` and `--quiet` work.
- No public publish, tag, or push without approval.
- No secrets or local paths.

## Skill fit and profile gates

- `fit` is read-only by default. It never installs or removes.
- `fit` writes `.groundstack/profile.json` only after explicit approval.
- `fit` uses graphify when available and never claims a graph query when the graph is absent.
- Existing skills are reported, never deleted.
- `groundstack add` requires `--profile`, `--skill`, or `--all`.
- `groundstack add --profile` installs exactly the profile skills.
- `groundstack add --skill` installs exactly the named skills.
- `groundstack add --all` is the only full install.
- `groundstack agents --profile` copies only the profile agents and uses the profile paths.
- `doctor` warns on profile drift and never removes anything.
- The profile is not a second lockfile.

## Specificity gate

For `hotseat`, `prune`, `orbit`, `dose`, `taste`, `thesis`, `roast`, `lens`, `drag`, `source`, and `paper`, every question must reference the user's input, a specific component, a number, or a named assumption. If any question is generic, the case fails regardless of the score.
