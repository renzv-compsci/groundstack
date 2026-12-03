# Phase 6 eval results

Date: 2026-12-03
Host: OpenCode 2.4.2
Node: v22.23.5
Mode: read-only fit reviews, temp projects, local source installs, packed CLI

Phase 6 checks cover `fit`, skill profiles, selective installs, profile agents, and doctor drift checks.

| Case | Result | Evidence |
| --- | --- | --- |
| fit-oops | Pass (manual read-only) | Read `oops/package.json`, `src-tauri/Cargo.toml`, tests, docs, six existing skills, and the 485-node graph. Recommended 11 build/quality/UI skills, skipped 12 research/discovery skills, and reported six overlaps. `oops` stayed read-only; its only status entry is the pre-existing untracked `graphify-out/`. |
| fit-python | Pass (manual read-only) | Inspected the Python starter: `pyproject.toml`, pytest, and Ruff. Recommended build and quality skills, skipped UI and research skills, and stated the graph fallback. |
| fit-fullstack | Pass (manual read-only) | Inspected the fullstack starter: web and API workspaces, Vitest, and Biome. Recommended build, quality, `taste`, and `style`, with frontend, test, and docs paths. Research skills were skipped. |
| fit-no-graph | Pass (manual read-only) | The starter copies have no `graphify-out/`. The fallback used manifests and read-only inspection, stated the graph was absent, proposed `/graphify .`, and wrote nothing. |
| fit-overlap | Pass (manual read-only) | Detected `ui-taste`, `feature-critic`, `invariant-guard`, `issue-scoper`, `pr-writer`, and `release-packager`; mapped them to `taste`, `vision`/`lint`, `guard`/`proof`, `season`/`dose`, and `lastpack`; deleted nothing. |
| profile-add | Pass | A 5-skill profile installed exactly 5 skills and wrote 5 lockfile entries. No template or `AGENTS.md` was copied. |
| profile-skip | Pass | The 11-skill app profile installed none of the skipped research or discovery skills; `fit` was also absent. |
| profile-unknown | Pass | A profile containing `not-a-skill` exited 1 with `unknown skill "not-a-skill"` and left no install or lockfile. |
| profile-agents | Pass | A profile with three agents copied only `vision`, `guard`, and `custodian`; `style` used the profile frontend path and `custodian` used the test and docs paths. |
| add-no-selection | Pass | Bare `add` exited 1 and printed the `--profile`, `--skill`, and `--all` choices without installing. |
| add-all | Pass | `add --all --source` installed all 24 skills and wrote 24 lockfile entries. |
| doctor-profile | Pass | Clean profile: PASS. Extra locked skills: WARN with the extra names. Missing skill: WARN with the missing name. No file was removed. |

## fit-oops snapshot

- Repo: Tauri desktop app with a React and Vite frontend.
- Tests: `vitest` and three test files under `tests/`.
- Docs: `docs/ARCHITECTURE.md`, `CONTEXT.md`, `CONTRACTS.md`, `PHASE.md`, and `RUST_GUIDE.md`.
- Existing skills: `feature-critic`, `invariant-guard`, `issue-scoper`, `pr-writer`, `release-packager`, and `ui-taste`.
- Existing agents: `build` and `plan`.
- Graph: `graphify-out/GRAPH_REPORT.md` with 485 nodes and 912 edges.
- Must-have or useful: `groundstack`, `probe`, `proof`, `doctor`, `dose`, `insomnia`, `taste`, `midnight`, `lint`, `smoke`, and `lastpack`.
- Skip: `readback`, `hotseat`, `prospect`, `orbit`, `prune`, `season`, `thesis`, `roast`, `lens`, `drag`, `source`, and `paper`.
- Agents: `vision`, `guard`, `style`, and `custodian`.
- Paths: `src`, `tests`, and `docs`.
- Overlaps: `ui-taste`/`taste`, `feature-critic`/`vision` and `lint`, `invariant-guard`/`guard` and `proof`, `issue-scoper`/`season` and `dose`, `pr-writer`/`lastpack`, and `release-packager`/`lastpack`.
- Install: `groundstack add --profile .groundstack/profile.json`, then `groundstack agents --profile .groundstack/profile.json`.
- The repo stayed read-only; the only status entry was the pre-existing untracked `graphify-out/`.

## Additional checks

- `init --source --profile` copied one starter and installed exactly 3 profile skills.
- `init --source` with no selection kept the compatibility default and installed all 24 skills.
- `init --source --skill fit --skill probe` installed exactly 2 skills.
- `add --profile --agents` copied the profile agents.
- A temp project with a custom `.opencode/skills/ui-taste` kept it unchanged after `add --profile`.
- `update --source` re-copied the 5 lockfile skills, not all 24.
- `remove --source` removed the lockfile and installed skills.
- `install --source` restored the 5 profile skills.
- `add --all --dry-run` showed `renzv-compsci/groundstack@v0.2.0 --skill *`.
- `add --profile --dry-run` showed only the profile skills.
- `add --all --skill fit --dry-run` was rejected as a conflict.
- Doctor rejected an invalid profile version with FAIL and exit 1.
- `npm pack` produced `groundstack-0.2.0.tgz` at 27.5 kB and 114 files.
- A temp-prefix global install of the tarball ran `groundstack version` and `groundstack help`.
- `node --check` passed 21 JavaScript files.
- `git diff --check` is clean.

## Notes and gaps

- The `fit-*` cases were manual read-only procedure reviews, not live `@fit` skill invocations. The new skill is not installed in the host session used to build the phase.
- The private `v0.2.0` tag was not created. The engine dry-run used the new default pin; no real remote install was run against the missing tag.
- The profile is not a second lockfile. `skills-lock.json` remains the only install lockfile.
- Doctor reports WARN for local-source lockfiles without commit hashes and for copy mode. Those warnings are expected.
- No public publish, tag, push, commit, or PR was performed.
- No test repositories were modified.
