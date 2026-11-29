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
---
```

- `name` equals the directory name. Lowercase kebab-case, no consecutive hyphens.
- `description` says what the skill does, when to use it, and when not to. Keep it under 1024 characters. This is the trigger text.
- Keep required frontmatter portable. Put host-specific metadata in the body.
- Bump `metadata.version` when behavior changes.

## Body contract

Required sections, in order:

1. **Use when**: trigger conditions.
2. **Do not use when**: the nearest false positives.
3. **Finish condition**: observable state that means the work is done.
4. **Steps**: the procedure, happy path first.
5. **Evidence**: exactly what the agent must show.
6. **Constraints**: hard limits on edits, commands, and claims.

Keep `SKILL.md` between 100 and 250 lines. Aim for the lower end; this is a token-efficiency limit, not a target to fill. Move long material to `references/` and link it with a relative path and a condition for reading it.

## Evidence

Use the same shapes everywhere:

- Code claim: `path/to/file.ext:line` plus a short quote or paraphrase.
- Command claim: exact command, then the result.
- UI claim: screenshot, trace, or a reproducible description of the flow.
- Unknown: state what could not be checked and why.

Separate facts from inferences. A hypothesis is not evidence.

## Evals

Every skill needs one eval case. Phase 1B uses:

- `investigate-oops`: how timer state flows from the Rust backend to the React frontend.
- `verify-oops`: starting and stopping a timer persists the session.
- `verify-contagion`: the sentiment pipeline handles an empty input file.

Score each run on five criteria: trigger, procedure, evidence, boundaries, brevity. Pass is 7 out of 10, with no zero on evidence. Test in a real repository, not a synthetic fixture.

## Review checklist

- [ ] Name matches the directory and follows the naming rules.
- [ ] Description covers use and non-use.
- [ ] All six body sections are present.
- [ ] `SKILL.md` is between 100 and 250 lines.
- [ ] Evidence formats are explicit.
- [ ] Limits are testable.
- [ ] One eval case exists.
- [ ] `metadata.version` is set.
- [ ] No host-specific assumption in required behavior.
