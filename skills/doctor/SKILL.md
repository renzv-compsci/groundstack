---
name: doctor
description: Check a Groundstack install without changing it. Use when the user wants to know whether Node, the skills engine, source skills, installed skills, the lockfile, links, agents, templates, or the optional skill profile are healthy. Reports PASS, WARN, and FAIL lines and exits 1 on failure. Do not use to install, update, remove, or repair anything.
license: MIT
metadata:
  version: "1.0.0"
disable-model-invocation: true
---

# Doctor

Run the check. Report the health. Do not change anything.

`doctor` is read-only. It never installs, updates, removes, links, copies, or edits files.

## Use when

- The user wants to check a Groundstack install.
- A skill or agent is missing or duplicated.
- The lockfile or installed copy looks stale.
- A Windows symlink or copy install needs a health check.
- The CLI is about to report a version or run `init`.

## Do not use when

- The task is to install, update, or remove skills. Use the engine or CLI.
- The task is to repair a broken install. Report the failure and hand off.
- The task is to review code or a diff. Use `vision` or `lint`.
- The task is to verify a product change. Use `guard` or `proof`.

## Finish condition

The check is ready when:

- Node, the skills engine, source skills, installed skills, duplicates, the lockfile, links, agents, templates, and the optional profile are checked.
- Every result is `PASS`, `WARN`, or `FAIL`.
- The exit code is 0 for healthy or warnings, and 1 for any failure.
- No files were changed.

## Steps

1. Run `node skills/doctor/scripts/doctor.mjs` from the repository root.
2. Read the PASS, WARN, and FAIL lines.
3. Report the health summary.
4. If anything failed, state the smallest next action.
5. Do not repair it in this skill.

## Checks

| Check | Pass when |
| --- | --- |
| Node | Version is 22.20.0 or later. |
| Skills engine | `npx skills` is available, or the warning is stated. |
| Source skills | Each `skills/*/SKILL.md` is present and readable. |
| Installed skills | Installed copies are found, or the install mode is stated. |
| Duplicates | No skill name appears in two installed locations. |
| Lockfile | `skills-lock.json` is valid, or the missing lockfile is a warning. |
| Locked status | Installed skills match the locked entries. |
| Link mode | Symlinks, junctions, or Windows copy mode are identified. |
| Broken links | No installed skill link is broken. |
| Agents | `.opencode/agents/*.md` are present. |
| Templates | `templates/*/AGENTS.md` are present in source mode. |
| Profile | When `.groundstack/profile.json` exists, its skills match the install, or drift is reported as a warning. |

## Evidence

- The exact command.
- Every PASS, WARN, and FAIL line.
- The exit code.
- What could not be checked.
- A statement that no files were changed.

## Constraints

- Read-only. Never install, update, remove, link, copy, or edit.
- Never hide a failure.
- Never turn a warning into a pass.
- Never claim a check that did not run.
- Keep the output proportional. One line per check.
- Use repo-relative paths in the report.
- The script is the source of truth; do not reimplement the checks in prose.

## Handoff

- Install or update: the skills engine or CLI.
- Duplicate or broken link: the user or the engine.
- Agent or template missing: the project setup.
- Code review: `vision` or `lint`.
- Verification: `guard` or `proof`.
