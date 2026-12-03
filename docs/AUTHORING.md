# Skill authoring contract

This file defines how to write and review a Groundstack skill. Host differences live in [COMPATIBILITY.md](COMPATIBILITY.md). Install and development setup live in [CONFIGURATION.md](CONFIGURATION.md).

## Anatomy

```text
skills/<name>/
├─ SKILL.md          # required
├─ references/       # optional, loaded on demand
└─ scripts/          # optional, deterministic helpers
```

## Naming and frontmatter

```yaml
---
name: proof
description: Verify a change on the real artifact. Use when a change exists and needs proof that it works. Do not use to investigate a codebase or to plan new work.
license: MIT
metadata:
  version: "0.1.0"
disable-model-invocation: true
---
```

- `name` equals the directory name. Lowercase kebab-case, no consecutive hyphens.
- `description` says what the skill does, when to use it, and when not to. Keep it under 1024 characters. This is the trigger text.
- Keep required frontmatter portable. Put host-specific metadata in the body.
- Bump `metadata.version` when behavior changes.

## Invocation

All Groundstack skills are explicit-only. Every `SKILL.md` sets `disable-model-invocation: true`. The user invokes a skill by ID, such as `@groundstack` or `@probe`. The model must not auto-select a skill.

## Body contract

Required sections, in order:

1. **Use when**: trigger conditions.
2. **Do not use when**: the nearest false positives.
3. **Finish condition**: observable state that means the work is done.
4. **Steps**: the procedure, happy path first.
5. **Evidence**: exactly what the agent must show.
6. **Constraints**: hard limits on edits, commands, and claims.

Keep `SKILL.md` under 250 lines. There is no minimum. This is a token-efficiency cap, not a target to fill. Move long material to `references/` and link it with a relative path and a condition for reading it.

Skill bodies must not name a specific repository. Repository names belong only in eval cases.

## Evidence

Use the same shapes everywhere:

- Code claim: `path/to/file.ext:line` plus a short quote or paraphrase.
- Command claim: exact command, then the result.
- UI claim: screenshot, trace, or a reproducible description of the flow.
- Unknown: state what could not be checked and why.

Separate facts from inferences. A hypothesis is not evidence.

## Evals

Every skill needs one eval case. Phase 1B uses:

- `route-oops`: `groundstack` routes one prompt to `probe` and one to `proof`.
- `investigate-oops`: how timer state flows from the Rust backend to the React frontend.
- `verify-oops`: the chime utility computes the next chime at the configured interval.
- `verify-contagion`: the MinHash dedup handles empty input without raising.

Phase 1C adds:

- `readback-brain-dump`: restate a brain dump and wait for confirmation.
- `hotseat-idea`: one question at a time, pre-mortem, patches, and a Prospect Agenda.
- `prospect-product`: sourced product brief, scorecard, claim ledger, and Project Seed.
- `prospect-research`: sourced research brief, data access, baseline, and Project Seed.
- `discovery-handoff`: end-to-end `readback -> hotseat -> prospect`.

Phase 1C.1 and 1D add:

- `explicit-invocation`: no auto-load, then explicit load by ID.
- `orbit-system`: design from a draft.
- `prune-design`: score, patch, and diagram.
- `season-issues`: roadmap and Issue Plan.
- `season-approval`: issue creation gate.

Phase 2A adds:

- `dose-change`: brain dump to Change Plan with a teach-back and plan strength check.
- `insomnia-change`: smallest diff with a security pass and teaching layer.
- `midnight-bug`: cause before fix with documentation and a regression check.
- `taste-ui`: dynamic UI questions, grade, library decision, and a small frontend change.

Phase 2B adds:

- `lint-diff`: read-only review with `path:line`, missing test, and a verdict.
- `smoke-tests`: failing test first, test-only handoff, green after the fix.
- `lastpack-draft`: commit plan and PR draft with no side effects.
- `lastpack-approval`: separate commit and push/PR approvals.
- `quality-handoff`: end-to-end `lint -> smoke -> proof -> lastpack`.

Phase 5 adds:

- `router-rename`: `@groundstack` works and no current `@host` references remain.
- `doctor-clean` and `doctor-failures`: read-only health checks and clear failures.
- `distribution-*`: add, update, remove, restore, pin, Windows copy, and private auth.
- `cli-*`: init, add, agents, template, update/remove, doctor, wordmark, theme, no-banner, quiet, help, version, and safety.

Phase 6 adds:

- `fit-oops`, `fit-python`, `fit-fullstack`, `fit-no-graph`, and `fit-overlap`: read-only repo inspection, scoring, graph fallback, and overlap reporting.
- `profile-add`, `profile-skip`, `profile-unknown`, `profile-agents`, `add-no-selection`, `add-all`, and `doctor-profile`: selective install, validation, profile agents, the explicit-selection rule, and drift checks.

### Skill fit contract

- `fit` is read-only by default. Its only write is `.groundstack/profile.json`, after approval.
- `fit` uses graphify when available and never claims a graph query when the graph is absent.
- Every relevant skill gets a score and a reason. Existing skills are reported, never deleted.
- `groundstack add` requires `--profile`, `--skill`, or `--all`.
- A profile is not a second lockfile. `skills-lock.json` remains the only install lockfile.

### Quality loop contract

- `lint` is read-only. Findings use `path:line`, severity, evidence, impact, and a verdict.
- `smoke` is test-only. It writes a failing test first and never weakens, skips, or deletes a test.
- `lastpack` drafts a commit plan first. Commit, push/PR, and merge approvals are separate.
- `proof` is the gate before `lastpack`. The second proof covers the tests added by `smoke`.

Phase 2R adds:

- `thesis-viability`: scorecard, verdict, and an unsoftened stop.
- `thesis-proposal`: Thesis Brief, paper outline, and creation plan.
- `thesis-section`: teach-back, outline approval, and one section draft.
- `roast-thesis`: obvious versus hard-to-find holes, evidence, and verdict.
- `roast-improvement`: curated plan with acceptance criteria and re-test.
- `lens-question`: testable question, baseline, metrics, threats, and decision rule.
- `drag-design`: smallest experiment with success, fail, stop, and cost.
- `source-plan`: sources, license, access, privacy, and provenance.
- `paper-read`: claims, method, data, results, and limitations.
- `paper-replication`: plan, approval, run evidence, deviations, and verdict.
- `research-handoff`: `prospect -> thesis -> roast -> thesis -> lens -> drag -> source -> paper`.

### Research loop contract

- `thesis` is user-led. It drafts one section at a time after a teach-back and outline approval.
- `roast` is read-only. It separates obvious from hard-to-find holes and never softens a fatal flaw.
- `lens` frames the question, `drag` designs the pilot, `source` plans access, and `paper` replicates.
- Every research claim needs a link, DOI, or dataset page, a date, and a fact/inference/hypothesis label.
- Unknown sources, access, or results stay unknown. Never invent them.
- Questions are dynamic and specific. The specificity gate applies to `thesis`, `roast`, `lens`, `drag`, `source`, and `paper`.

All skills are explicit-only. A skill that uses web access must state what to do when access is unavailable. `hotseat` must name at least one serious issue. `prospect` must apply the verdict rules and must not soften a drop. Skills that create side effects must state the approval gate in the body.

Evals are development fixtures. They are not installed into consuming projects and they are not defaults.

Score each run on five criteria: trigger, procedure, evidence, boundaries, brevity. Pass is 8 out of 10, with no zero on evidence. A 9 is strong. A 10 is excellent and requires a calibration note; without one, the maximum is 9. Rerun below 8, on zero Evidence, or on any gate failure. Test in a real repository where the skill applies, or in a sandbox copy for build-loop, quality-loop, and research-loop skills.

## Dynamic questioning

Skills that ask questions must generate them from the user's specific input. Do not read a fixed question list.

- Use coverage areas to make sure no dimension is missed, not as a script.
- Each question must reference the user's own words, a specific component, a specific number, or a specific assumption.
- Ask one question at a time.
- Give a recommended answer based on the specific context.
- Adapt the next question to the previous answer.
- If a question could apply to any project, rewrite it until it is specific to this one.
- Generic questions are a failure.

## Teaching layer

Build and debug skills that teach must include:

- Why the design or code is this way.
- Why it is maintainable.
- The exact official documentation, not a homepage.
- What to read next.

Do not introduce a pattern, library, or API without explaining it.

## Review checklist

- [ ] Name matches the directory and follows the naming rules.
- [ ] Description covers use and non-use.
- [ ] All six body sections are present.
- [ ] `SKILL.md` is under 250 lines with no padding.
- [ ] No specific repository is named in the skill body.
- [ ] Evidence formats are explicit.
- [ ] Limits are testable.
- [ ] One eval case exists.
- [ ] `metadata.version` is set.
- [ ] `disable-model-invocation: true` is set.
- [ ] Side-effect skills state the approval gate.
- [ ] Teaching skills include why, maintainability, and exact docs.
- [ ] UI library decisions include pros, cons, and approval.
- [ ] Skill-fit changes keep `fit` read-only and `add` selection explicit.
- [ ] No host-specific assumption in required behavior.
