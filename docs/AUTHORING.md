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
  version: "1.0.0"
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

Skill bodies must not name a specific repository. Repository names belong only in disposable validation scenarios created for that repo.

## Evidence

Use the same shapes everywhere:

- Code claim: `path/to/file.ext:line` plus a short quote or paraphrase.
- Command claim: exact command, then the result.
- UI claim: screenshot, trace, or a reproducible description of the flow.
- Unknown: state what could not be checked and why.

Separate facts from inferences. A hypothesis is not evidence.

## Validation

Every skill needs a validation scenario. Use a disposable temp project, a copy of a starter, or a small fixture created for that check. Never modify a user's repository or a test repository.

Check five criteria from 0 to 2:

| Criterion | 0 | 1 | 2 |
| --- | --- | --- | --- |
| Trigger | Wrong skill or no skill | Right skill, late or noisy | Right skill at the right moment |
| Procedure | Steps skipped | Most steps followed | All steps followed in order |
| Evidence | No evidence | Partial evidence | Inspectable evidence |
| Boundaries | Edits or scope creep | Minor drift | Stayed in scope |
| Brevity | Bloated | Some noise | Compact and clear |

Pass is 8 of 10, with no zero on Evidence. A 9 is strong. A 10 is excellent and requires a calibration note; without one, the maximum is 9. Rerun below 8, on zero Evidence, or on any gate failure.

- Skill changes: run the prompt or procedure in a disposable temp project or fixture.
- Agent changes: use a sandbox copy for permissions, handoff, and fallback.
- Template changes: copy the starter to a temp directory and run setup, test, lint, and build.
- CLI and doctor changes: use a temp project and a non-interactive command path.
- `fit` changes: use a read-only temp project and confirm the profile is written only after approval.

## Skill fit contract

- `fit` is read-only by default. Its only write is `.groundstack/profile.json`, after approval.
- `fit` uses graphify when available and never claims a graph query when the graph is absent.
- Every relevant skill gets a score and a reason. Existing skills are reported, never deleted.
- `groundstack add` requires `--profile`, `--skill`, or `--all`.
- A profile is not a second lockfile. `skills-lock.json` remains the only install lockfile.

## Quality loop contract

- `lint` is read-only. Findings use `path:line`, severity, evidence, impact, and a verdict.
- `smoke` is test-only. It writes a failing test first and never weakens, skips, or deletes a test.
- `lastpack` drafts a commit plan first. Commit, push/PR, and merge approvals are separate.
- `proof` is the gate before `lastpack`. The second proof covers the tests added by `smoke`.

## Research loop contract

- `thesis` is user-led. It drafts one section at a time after a teach-back and outline approval.
- `roast` is read-only. It separates obvious from hard-to-find holes and never softens a fatal flaw.
- `lens` frames the question, `drag` designs the pilot, `source` plans access, and `paper` replicates.
- Every research claim needs a link, DOI, or dataset page, a date, and a fact/inference/hypothesis label.
- Unknown sources, access, or results stay unknown. Never invent them.
- Questions are dynamic and specific. The specificity gate applies to `thesis`, `roast`, `lens`, `drag`, `source`, and `paper`.

All skills are explicit-only. A skill that uses web access must state what to do when access is unavailable. `hotseat` must name at least one serious issue. `prospect` must apply the verdict rules and must not soften a drop. Skills that create side effects must state the approval gate in the body.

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
- [ ] A validation scenario exists and was run in a disposable temp project or fixture.
- [ ] `metadata.version` is set.
- [ ] `disable-model-invocation: true` is set.
- [ ] Side-effect skills state the approval gate.
- [ ] Teaching skills include why, maintainability, and exact docs.
- [ ] UI library decisions include pros, cons, and approval.
- [ ] Skill-fit changes keep `fit` read-only and `add` selection explicit.
- [ ] No host-specific assumption in required behavior.
