# Skill fit

`fit` stops skill bloat. It inspects a repository, including a freshly initialized starter, scores each Groundstack skill against the repo, and recommends the smallest useful profile. It does not install anything.

Templates answer "where do I start?" `fit` answers "what belongs in this repo?"

## The problem

Installing every skill into every repo looks harmless, but it creates noise:

- Research skills in an app with no research work.
- UI skills in a CLI with no interface.
- Discovery skills in a repo whose architecture is already settled.
- Two review paths, two verification paths, and two shipping paths.

The cost is not disk space. The cost is a larger trigger surface, more irrelevant procedures, and a harder install to audit.

## What fit produces

1. **Repo Profile**: stack, runtime, tests, docs, UI, data, CI, existing skills, existing agents, and graph availability.
2. **Skill Fit Report**: must-have, useful, and skipped skills, with a reason for each score.
3. **Skill Profile**: the exact skills, agents, paths, and skip list.
4. **Overlap Report**: existing skills that overlap Groundstack, and a recommendation.
5. **Install command**: the exact command the user approves.

`fit` is read-only by default. Its only permitted write is `.groundstack/profile.json`, and only after approval. It never installs or removes.

## Fit-first flow

`groundstack init` installs only the bootstrap skills: `groundstack`, `fit`, and `doctor`.

New project:

```sh
npx groundstack init fullstack my-app
cd my-app
```

`fullstack`, `python`, `rust`, and `ml` are build-stage starters with a chosen stack. `base` is an exploration starter for an open product or stack.

Then open your agent, run `@fit`, review the report, and approve `.groundstack/profile.json`. Install the approved profile:

```sh
npx groundstack add --profile .groundstack/profile.json
npx groundstack agents --profile .groundstack/profile.json
npx groundstack doctor
```

Existing repo:

```sh
npx groundstack add --skill groundstack --skill fit --skill doctor
```

Then run `@fit`, approve the profile, and run the same `add --profile`, `agents --profile`, and `doctor` commands.

Use `npx groundstack add --all` only when you want every skill. Explicit `--profile`, `--skill`, and `--all` flags override the default `init` bootstrap. The bootstrap path does not overwrite `AGENTS.md`.

## Fresh starter vs ongoing app

`fit` reads the stage before scoring:

| Repo shape | Signals | How `fit` scores it |
| --- | --- | --- |
| Fresh build starter | `Working starter scaffold` in `AGENTS.md`; stack files and commands exist; little project-specific work | Build stage with a chosen stack. Discovery and design are low or skipped with accurate reasons such as `Build-stage starter with chosen stack; discovery is settled for the scaffold.` Do not call it an ongoing app. |
| Fresh exploration starter | `base` starter; `Stage: Exploration`; docs, notes, and research placeholders | Ask one dynamic stage question: is the product and architecture still open, or are you building on this stack? Score discovery, design, and research from that answer. |
| Ongoing app | Real project history, changed stack, product-specific code, docs, and tests | Use the repo evidence. Skip discovery or design only when the evidence shows they are settled, and state that reason. |
| Ambiguous stage | Missing or conflicting Stage, README, or manifests | Ask one dynamic stage question before scoring discovery or design. |

## Re-run fit

Re-run `@fit` when the repo changes stage or shape:

- Product discovery, design, or architecture notes are added.
- ML notebooks, datasets, experiments, or evaluation work appear.
- Research artifacts, papers, replication tasks, or thesis material appear.
- A UI, data-acquisition need, or release workflow is added.
- The stack, runtime, or project scope changes.

The old profile is not automatically updated. Re-check the repo and recommend a new profile.

## Graph-aware inspection

If `graphify-out/graph.json` exists, `fit` uses it to understand the repo shape. If the graph is absent, it falls back to manifests and read-only investigation, then proposes `/graphify .` before building one. It never runs graphify silently.

## Repo Profile

The report names the root and covers:

- Languages and frameworks.
- Runtime: CLI, API, UI, desktop, library, or notebook.
- Tests and test runner.
- Lint and format.
- Docs.
- Data or ML work.
- CI or release automation.
- Existing skills.
- Existing agents.
- Graph availability.
- Unknowns.

Unknown is a valid answer. Do not guess a stack.

## Scoring

Each relevant skill gets a score from 0 to 2.

| Score | Meaning |
| --- | --- |
| 2 | Must have for this repo |
| 1 | Useful, but not required |
| 0 | Skip for this repo |

Score against stack, shape, stage, dependency, overlap, and risk. A score needs a specific reason, not a generic label.

Example rows:

```text
proof   2   The repo has tests and a real artifact to verify.
smoke   2   The repo has a test runner and ongoing changes.
taste   2   The UI lives under apps/web/.
readback 0  Build-stage starter with chosen stack; discovery is settled for the scaffold.
paper   0   There is no paper replication work.
thesis  0   There is no thesis creation work.
source  0   There is no data acquisition or licensing work.
```

For a fresh build starter, skipping discovery and design is correct. Use the stage and chosen stack as the reason. Do not use `Ongoing starter repo` when there is no real project history.

## Profile schema

Path:

```text
.groundstack/profile.json
```

Example:

```json
{
  "version": 1,
  "source": "groundstack@v1.0.0",
  "profile": "build-quality-ui",
  "skills": [
    "groundstack",
    "probe",
    "proof",
    "doctor",
    "dose",
    "insomnia",
    "taste",
    "midnight",
    "lint",
    "smoke",
    "lastpack"
  ],
  "agents": ["vision", "guard", "style", "custodian"],
  "paths": {
    "frontend": "src",
    "tests": "tests",
    "docs": "docs"
  },
  "skip": [
    {
      "name": "readback",
      "reason": "Build-stage starter with chosen stack; discovery is settled for the scaffold."
    },
    {
      "name": "paper",
      "reason": "No paper replication."
    }
  ],
  "overlaps": [
    {
      "existing": "ui-taste",
      "groundstack": "taste",
      "recommendation": "Keep the existing skill canonical for now; compare with taste."
    }
  ]
}
```

Validation rules:

- `version` is `1`.
- `skills` is a non-empty array of known skill names.
- No duplicate skills.
- `agents` is a subset of `vision`, `guard`, `style`, and `custodian`.
- `paths` are relative and stay inside the repo.
- `skip` and `overlaps` are informational.
- `source` is informational in this version; the CLI uses its current pin.
- Unknown top-level fields produce a warning.

The profile is not a second lockfile. `skills-lock.json` remains the install lockfile. The profile records the approved intent; the lockfile records what was installed.

## Install the profile

```sh
npx groundstack add --profile .groundstack/profile.json
```

The CLI validates the profile, passes only its skills to the `skills` engine, and writes only those entries to `skills-lock.json`.

Copy the profile agents and paths:

```sh
npx groundstack agents --profile .groundstack/profile.json
```

Install without a profile:

```sh
npx groundstack add --skill groundstack --skill probe --skill proof
npx groundstack add --all
```

`npx groundstack add` with no selection stops and prints the available choices. `--all` is explicit.

`groundstack init` installs only `groundstack`, `fit`, and `doctor` by default. It accepts `--profile`, `--skill`, and `--all` as explicit overrides.

## Overlap handling

Existing skills are not deleted. `fit` reports the overlap and asks which path is canonical.

| Existing | Groundstack | Recommendation |
| --- | --- | --- |
| `ui-taste` | `taste` | Keep one UI path, or compare first |
| `feature-critic` | `vision`, `lint` | Keep one review path |
| `invariant-guard` | `guard`, `proof` | Keep one verification path |
| `issue-scoper` | `season`, `dose` | Keep the lighter planning path |
| `pr-writer` | `lastpack` | Compare |
| `release-packager` | `lastpack` | Compare |

## Example: fresh build starter

A fresh `fullstack` starter has a chosen stack and working scaffold, but little project history. It should get build, quality, `taste`, and `style`. Discovery and design are skipped with the accurate reason `Build-stage starter with chosen stack; discovery is settled for the scaffold.` Research skills are skipped unless real research or ML work appears.

## Example: exploration starter

A fresh `base` starter is exploration with an open product and stack. Ask one dynamic stage question: is the product and architecture still open, or are you building on this stack? If open, discovery and design are useful. If the stack is chosen, move to a build-stage profile. Do not score research skills without real research work.

## Example: existing app

An existing Tauri and React app with tests and docs should score:

- `groundstack`, `probe`, `proof`, `doctor`, `dose`, `insomnia`, `taste`, `midnight`, `lint`, `smoke`, and `lastpack` as must-have or useful.
- `readback`, `hotseat`, `prospect`, `orbit`, `prune`, `season`, and the research skills as skip.
- `vision`, `guard`, `style`, and `custodian` as agents when the overlap is acceptable.
- `frontend`, `tests`, and `docs` paths from the real repo.

The exact list comes from the report, not from this example.

## Example: Python library

A Python library with tests and no UI should get build and quality skills, but not `taste`, `style`, or the research loop.

## Example: fullstack

A fullstack app with a web UI, API, and tests should get build, quality, `taste`, and `style`. It should still skip research unless the repo actually contains research work.

## Example: ML project

An ML project with notebooks, data, and an evaluation script should get build and quality skills, plus only the research skills that match the real work. Do not add `paper` without a paper or replication task.

## Doctor

`doctor` checks the profile when it exists:

- PASS when the profile skills match the installed set.
- WARN when profile skills are missing.
- WARN when installed Groundstack skills are not in the profile.
- Never remove anything.

## Constraints

- `fit` is read-only by default.
- The only permitted write is `.groundstack/profile.json`, after approval.
- No install without approval.
- No removal of existing skills.
- No overwrite of `AGENTS.md`.
- No graph query without a graph.
- Treat a fresh build starter as a build-stage scaffold, not an ongoing app.
- Ask one dynamic stage question when the starter is exploration or the stage is ambiguous.
- No research recommendations without research work.
- No UI recommendations without UI.
- No build recommendations without code.
- Keep the profile as small as possible.
