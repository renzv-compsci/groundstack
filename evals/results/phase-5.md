# Phase 5 eval results

Date: 2026-12-03
Host: OpenCode 2.4.2
Node: v22.23.5
Mode: temp projects, local source installs, private engine install

Phase 5 checks cover the router rename, distribution, doctor, and the CLI.

| Case | Result | Evidence |
| --- | --- | --- |
| router-rename | Pass | `@groundstack` loaded and routed a probe request to `probe`; `skills/groundstack/SKILL.md` exists; current docs, skills, templates, and eval cases contain no `@host`. Historical results still say `host`. |
| distribution-add | Pass | Source install copied 23 skills and wrote `skills-lock.json`; the private engine installed 22 skills from `main` (the pre-Phase 5 tree). |
| distribution-update | Pass | Source update re-copied 23 skills; the engine `npx skills update -p -y` reported all 22 project skills up to date. |
| distribution-remove | Pass | `groundstack remove --source` deleted `.agents/skills` and `skills-lock.json`; the engine removed 22 skills and cleared the project entries. |
| distribution-restore | Pass | A populated `skills-lock.json` copied into a fresh temp project restored 22 skills with `npx skills install`; the source install restored 23. |
| distribution-pin | Pass | `add --pin main --copy --dry-run` printed `renzv-compsci/groundstack@main` and `--copy`. The `v0.1.0` tag is deferred to the approved private release. |
| distribution-copy-windows | Pass | The Windows source install used copy mode; doctor warned that updates re-copy files. |
| distribution-private-auth | Pass | `npx skills add renzv-compsci/groundstack@main` used the existing GitHub auth and installed skills without printing a token. |
| doctor-clean | Pass | Doctor returned PASS/WARN for Node 22.23.5, installed skills, lockfile, links, agents, and templates; exit 0. |
| doctor-failures | Pass with gap | Duplicate skill and invalid lockfile produced `FAIL` and exit 1. The below-minimum Node path was not executed because the host is already 22.23.5. |
| cli-init | Pass | `init python demo --source` copied one starter, installed 23 skills, kept starter agents, and ran doctor. The packed tarball init also worked. |
| cli-add | Pass | `add --source` installed skills only, left `AGENTS.md` and templates alone, and copied agents only with `--agents`. |
| cli-agents | Pass | `agents --yes` copied `vision`, `guard`, `style`, and `custodian`; the frontend/test/docs paths defaulted correctly. |
| cli-template | Pass | `template python demo` copied one starter and installed no skills. |
| cli-update-remove | Pass | `update` re-copied 23 skills; `remove` deleted the installed skills and lockfile; `install` restored them. |
| cli-doctor | Pass | The CLI ran the installed doctor script, themed PASS/WARN/FAIL lines, and matched the exit code. |
| cli-wordmark-exact | Pass | The asset is 12 lines, UTF-8 without BOM, preserves leading spaces, and matches the approved wordmark exactly. |
| cli-theme-cursor | Pass with gap | Truecolor orange-to-pink gradient and `NO_COLOR` monochrome output were verified. The 256-color fallback was not exercised because `FORCE_COLOR` selects truecolor. |
| cli-no-banner | Pass | `help --no-banner` suppressed the wordmark and subtitle; the help text remained. |
| cli-quiet | Pass | `add --source --quiet` printed no progress or success line. |
| cli-help-text | Pass | Help lists every command and flag. |
| cli-version-text | Pass | `CLI 0.1.0`, `Engine 1.10.0`, `Node 22.23.5`, `Channel private`. |
| cli-safety | Pass | Non-empty targets were refused; existing agents were refused without `--force`; `template` installed no skills. |

## Package checks

- `npm link` created a working global `groundstack` command.
- `npm pack` produced `groundstack-0.1.0.tgz` at 27.1 kB and 113 files.
- A temp-prefix global install of the tarball ran `groundstack version` and `groundstack init --source`.
- The tarball includes `bin`, `cli`, `templates`, `.opencode/agents`, and `package.json`.

## Notes and gaps

- The private `v0.1.0` tag was not created. The engine test used `@main`; the tag is a separate approval gate.
- The below-minimum Node failure path is implemented but was not executed because the host is 22.23.5.
- The 256-color fallback is implemented but not exercised; truecolor and monochrome were verified.
- `doctor` reports a warning when the skills CLI is not available without an install. The engine itself works through `npx`.
- No test repositories were modified.
- No public publish, tag, push, or PR was performed.
