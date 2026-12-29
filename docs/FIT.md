# Skill fit

`fit` stops skill bloat. It inspects a repository, including a freshly initialized starter, scores each Groundstack skill against the repo, and recommends the smallest useful **starting** profile. It does not install anything. The profile is a starting point, not the full catalog.

Templates answer "where do I start?" `fit` answers "what belongs in this repo now, and what should I add later?"

## The problem

Installing every skill into every repo looks harmless, but it creates noise:

- Research skills in an app with no research work.
- UI skills in a CLI with no interface.
- Discovery skills in an existing repo whose direction is already settled.
- Two review paths, two verification paths, and two shipping paths.

The cost is not disk space. The cost is a larger trigger surface, more irrelevant procedures, and a harder install to audit.

## What fit produces

1. **Repo Profile**: stack, runtime, tests, docs, UI, data, CI, existing skills, existing agents, graph availability, and stage.
2. **Skill Fit Report**: must-have, useful, and skipped/deferred skills, with a reason for each score.
3. **Discoverability**: required section listing skills not selected and exact commands to add them later.
4. **Skill Profile**: the exact skills, agents, paths, and skip list for the starting point.
5. **Overlap Report**: existing skills that overlap Groundstack, and a recommendation.
6. **Install command**: the exact command the user approves.

`fit` is read-only by default. Its only permitted write is `.groundstack/profile.json`, and only after approval. It never installs or removes.

## Fit-first flow

`groundstack init` installs only the bootstrap skills: `groundstack`, `fit`, and `doctor`.

Working starter (chosen stack):

```sh
npx groundstack init fullstack my-app
cd my-app
```

Exploration starter (open product and stack):

```sh
npx groundstack init base my-idea
cd my-idea
```

`fullstack`, `python`, `rust`, and `ml` are **fresh starters** with a working stack scaffold, but choosing a stack does not settle product direction, architecture, audience, scope, or project stage. `base` is an exploration starter. Any fresh starter is a new project by default until the user answers the stage question.

Then open your agent, run `@fit`, answer its one stage question, review the report, and approve `.groundstack/profile.json`. Install the approved profile:

```sh
npx groundstack add --profile .groundstack/profile.json
npx groundstack agents --profile .groundstack/profile.json
npx groundstack doctor
```

Existing repo:

```sh
npx groundstack add --skill groundstack --skill fit --skill doctor
```

Then run `@fit` (existing repos are scored from repo evidence; the stage question is asked only when direction is ambiguous), approve the profile, and run the same `add --profile`, `agents --profile`, and `doctor` commands.

Use `npx groundstack add --all` only when you want every skill. Explicit `--profile`, `--skill`, and `--all` flags override the default `init` bootstrap. The bootstrap path does not overwrite `AGENTS.md`.

## Fresh starters and the stage question

A repo is a fresh Groundstack starter when any of these are true:

- `AGENTS.md` `## Stage` says it is a fresh or exploration starter (`Fresh Groundstack starter`, `product direction and project stage are still open`, or `Exploration starter`).
- README or `AGENTS.md` still has placeholder text such as `minimal ... starter`, `Replace this with your project`, `Describe the project in one sentence`, or `No code yet`.
- It is a stock scaffold from `groundstack init` or `groundstack template` with little or no project-specific code, docs, or history (for example a fresh `git init` with no commits).

For **every** fresh starter, `@fit` must ask one dynamic stage question and wait for the answer before scoring:

> This is a fresh Groundstack starter. The stack scaffold is set up, but is the product direction and architecture still open (new project), or are you already building on this chosen stack with a settled direction?

Then choose the starting profile from the answer:

| Repo shape / answer | How `@fit` handles it |
| --- | --- |
| Fresh starter, direction open (new project; normal fresh-repo case) | Recommend the `new-project` profile: `groundstack`, `fit`, `doctor`, `probe`, `readback`, `hotseat`, `prospect`, `orbit`, `prune`, `season`. Do not score discovery/design 0 by default. Research/ML skills stay out unless real artifacts exist. |
| Fresh starter, already building on the chosen stack with a settled direction | Recommend the appropriate build/quality/UI profile (for example `build-quality-ui` for fullstack). Discovery/design are 0 only with an accurate reason such as `Direction settled per user; discovery and design complete.` Never call it an ongoing starter. Research/ML skills only with real artifacts. |
| Fresh `base` starter | Always ask the stage question; direction is normally open, so recommend `new-project`. If the user says the stack/direction is settled, use a build/quality profile if code exists, or keep discovery/design until code is added. |
| Fresh `ml` starter | Still a new project by default unless the user says direction is settled. Research/ML skills are added only when actual notebooks, data, experiments, research docs, papers, or replication tasks exist. |
| Ongoing app | Use repo evidence. Skip discovery/design only when the evidence shows they are settled, and state that reason. Ask one dynamic stage question only if stage or direction is ambiguous. |
| Ambiguous stage | Ask one dynamic stage question before scoring discovery/design. |

## Lifecycle

```text
fresh repo
  -> @fit asks the stage question
  -> direction open (normal case): new-project profile (discovery + design/planning)
  -> create product direction / design docs (for example docs/product.md, docs/architecture.md, docs/design/, docs/decisions/)
  -> re-run @fit
  -> build / quality / UI profile
  -> add research artifacts (notebooks, data, experiments, research docs, papers, replication tasks)
  -> re-run @fit
  -> add research / ML skills

settled direction at the first stage question
  -> build / quality / UI profile immediately (discovery/design only if evidence says they are still needed)
```

The old profile is not automatically updated. Re-check the repo and recommend a new profile when the stage or shape changes.

## New-project profile (default for open fresh starters)

```json
{
  "version": 1,
  "source": "groundstack@v1.0.0",
  "profile": "new-project",
  "skills": [
    "groundstack",
    "fit",
    "doctor",
    "probe",
    "readback",
    "hotseat",
    "prospect",
    "orbit",
    "prune",
    "season"
  ],
  "agents": [],
  "paths": {
    "frontend": "apps/web",
    "tests": "tests",
    "docs": "docs"
  },
  "skip": [
    {
      "name": "thesis",
      "reason": "No thesis or research artifacts yet; add research/ML skills later and re-run @fit."
    },
    {
      "name": "roast",
      "reason": "No research artifacts yet; add later and re-run @fit."
    },
    {
      "name": "lens",
      "reason": "No research artifacts yet; add later and re-run @fit."
    },
    {
      "name": "drag",
      "reason": "No research artifacts yet; add later and re-run @fit."
    },
    {
      "name": "source",
      "reason": "No data acquisition or licensing work yet."
    },
    {
      "name": "paper",
      "reason": "No paper or replication artifacts yet; add research/ML skills later and re-run @fit."
    }
  ],
  "overlaps": []
}
```

- `probe` is included for read-only repo and context exploration.
- Adjust `paths` to the starter (for `base` or non-UI starters, omit `frontend` when there is no UI).
- `agents` stays empty for discovery/design work; starter-bundled agents are available later for build profiles.
- Build/quality/UI skills (`dose`, `insomnia`, `taste`, `midnight`, `proof`, `lint`, `smoke`, `lastpack`) are deferred until direction and design docs exist and `@fit` is re-run.
- Research/ML skills stay out of the default new-project profile.

## Build / quality / UI profile (settled direction)

For a settled fullstack starter (user says direction is settled / already building on the stack):

```json
{
  "version": 1,
  "source": "groundstack@v1.0.0",
  "profile": "build-quality-ui",
  "skills": [
    "groundstack",
    "fit",
    "doctor",
    "probe",
    "proof",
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
    "frontend": "apps/web",
    "tests": "tests",
    "docs": "docs"
  },
  "skip": [
    {
      "name": "readback",
      "reason": "Direction settled per user; discovery and design complete."
    },
    {
      "name": "paper",
      "reason": "No paper or replication work."
    }
  ],
  "overlaps": []
}
```

- Adapt the list to the stack: Python and Rust libraries/CLIs skip UI-only skills (`taste`, `style`) when there is no UI; a fullstack app with UI includes them.
- Do not use `Ongoing starter repo` or `Ongoing repo` as a skip reason on a fresh starter without real project history.

## Research / ML gate

Do not recommend `thesis`, `roast`, `lens`, `drag`, `source`, or `paper` from a scaffold alone. Add them only when the repo has actual research or ML artifacts, such as:

- Notebooks, datasets, experiment configs, evaluation scripts, or model artifacts.
- Research notes, literature reviews, thesis material, or papers.
- Replication tasks or data-acquisition/licensing needs.

A fresh `ml` starter has tooling, not research work yet. If the user says direction is settled, give it a build/quality profile; otherwise use `new-project`. When real artifacts appear, re-run `@fit` and add only the research skills that match them. Research/ML skills are added on a later `@fit` when artifacts exist.

## Graph-aware inspection

If `graphify-out/graph.json` exists, `fit` uses it to understand the repo shape. If the graph is absent, it falls back to manifests and read-only investigation, then proposes `/graphify .` before building one. It never runs graphify silently.

## Repo Profile

The report names the root and covers:

- Stage: fresh starter (with stage-question answer), settled build, or ongoing app.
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

- For an open new project, discovery and design/planning are must-have or useful — never 0 by default. A chosen stack does not make them settled.
- For a settled build, discovery/design may be 0 with `Direction settled per user; discovery and design complete.` Do not use `Ongoing starter repo` without real project history.
- Research/ML skills score 2/1 only against real artifacts; otherwise 0 with the missing artifact as the reason.

Example rows for an open new project:

```text
probe    2   Fresh starter; read-only repo and context inspection needed.
readback 2   New project; product direction is open.
hotseat  2   New project; user and problem framing still open.
prospect 2   New project; alternatives and scope still open.
orbit    2   New project; product and architecture direction still open.
prune    2   New project; scope and design decisions still open.
season   2   New project; planning and sequencing still open.
proof    0   No product code yet; add after direction/design docs and re-run @fit.
taste    0   No product UI yet; add after direction/design docs and re-run @fit.
paper    0   No paper or replication artifacts yet.
```

Example rows for a settled build:

```text
proof    2   The repo has tests and a real artifact to verify.
smoke    2   The repo has a test runner and ongoing changes.
taste    2   The UI lives under apps/web/.
readback 0   Direction settled per user; discovery and design complete.
paper    0   There is no paper replication work.
thesis   0   There is no thesis creation work.
source   0   There is no data acquisition or licensing work.
```

## Discoverability (required in every Fit Report)

Every Skill Fit Report must include a Discoverability section listing skills not selected in the starting profile and the exact commands to add them later. State: **"This profile is a starting point, not the full catalog."**

Example for a new-project profile:

```markdown
## Discoverability

This profile is a starting point, not the full catalog. Re-run `@fit` after product/design docs are added, and after research/ML artifacts or new UI/data/release needs appear.

Skills not selected yet:
- Build, quality, and UI: `dose`, `insomnia`, `taste`, `midnight`, `proof`, `lint`, `smoke`, `lastpack` — add later after direction/design docs exist: `npx groundstack add --skill dose --skill insomnia --skill taste --skill midnight --skill proof --skill lint --skill smoke --skill lastpack` (or re-run `@fit` first).
- Research / ML: `thesis`, `roast`, `lens`, `drag`, `source`, `paper` — add only when artifacts exist: `npx groundstack add --skill thesis --skill roast --skill lens --skill drag --skill source --skill paper`, and re-run `@fit` after notebooks/data/experiments/research docs/papers/replication tasks appear.
- Local-source testing: append `--source <path>` to any `groundstack add` command.
```

Example for a settled build profile:

```markdown
## Discoverability

This profile is a starting point, not the full catalog. Re-run `@fit` after product/design docs are added or when the repo changes stage.

Skills not selected:
- Discovery and design: `readback`, `hotseat`, `prospect`, `orbit`, `prune`, `season` — add later if direction reopens: `npx groundstack add --skill readback --skill hotseat --skill prospect --skill orbit --skill prune --skill season`.
- Research / ML: `thesis`, `roast`, `lens`, `drag`, `source`, `paper` — add only when artifacts exist: `npx groundstack add --skill thesis --skill roast --skill lens --skill drag --skill source --skill paper`, and re-run `@fit` when research artifacts appear.
```

Always include the exact `npx groundstack add --skill ...` command(s) for skipped categories, including `npx groundstack add --skill readback --skill hotseat --skill prospect` when discovery/design are skipped, and **"re-run `@fit` after product/design docs are added"**.

## Profile schema

Path:

```text
.groundstack/profile.json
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

## Re-run fit

Re-run `@fit` when the repo changes stage or shape:

- Product direction, design, or architecture docs are added.
- ML notebooks, datasets, experiments, or evaluation work appear.
- Research artifacts, papers, replication tasks, or thesis material appear.
- A UI, data-acquisition need, or release workflow is added.
- The stack, runtime, or project scope changes.

The old profile is not automatically updated. Re-check the repo and recommend a new profile.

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

## Example: fresh fullstack or base starter (open direction)

A fresh `fullstack`, `python`, `rust`, `ml`, or `base` starter with placeholder docs and no project-specific direction gets the stage question. If the user says direction is open, recommend `new-project`: `groundstack`, `fit`, `doctor`, `probe`, `readback`, `hotseat`, `prospect`, `orbit`, `prune`, `season`. Do not score discovery/design 0 by default. Include build, quality, UI, and research skills in Discoverability with commands to add them later and the note to re-run `@fit` after product/design docs are added.

## Example: fresh fullstack starter (settled direction)

If the user says they are already building on the chosen fullstack stack with settled direction, recommend `build-quality-ui` (see example profile above). Include `readback`, `hotseat`, `prospect`, `orbit`, `prune`, `season` in Discoverability with `npx groundstack add --skill readback --skill hotseat --skill prospect...` and the re-run note. Skip discovery/design with `Direction settled per user; discovery and design complete.`

## Example: fresh ML starter

A fresh `ml` scaffold has Python ML tooling but no research artifacts. It is still a new project by default unless the user says direction is settled. Do not add `thesis`, `roast`, `lens`, `drag`, `source`, or `paper` from the scaffold alone. When notebooks, data, experiments, research docs, papers, or replication tasks exist, re-run `@fit` and add only the matching research skills.

## Example: existing app

An existing Tauri and React app with tests and docs should score:

- `groundstack`, `fit`, `doctor`, `probe`, `proof`, `dose`, `insomnia`, `taste`, `midnight`, `lint`, `smoke`, and `lastpack` as must-have or useful.
- `readback`, `hotseat`, `prospect`, `orbit`, `prune`, `season`, and the research skills as skip when the evidence shows direction is settled.
- `vision`, `guard`, `style`, and `custodian` as agents when the overlap is acceptable.
- `frontend`, `tests`, and `docs` paths from the real repo.

The exact list comes from the report, not from this example.

## Example: Python library

A Python library with tests and no UI should get `groundstack`, `fit`, `doctor`, `probe`, `proof`, `dose`, `insomnia`, `lint`, `smoke`, and `lastpack`, but not `taste`, `style`, or the research loop.

## Example: fullstack app

A fullstack app with a web UI, API, and tests should get build, quality, `taste`, and `style`. It should still skip research unless the repo actually contains research work.

## Example: ML project with artifacts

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
- Always ask one dynamic stage question for every fresh starter and wait for the answer before scoring.
- Chosen stack alone never marks discovery/design as settled.
- Do not score discovery/design 0 by default for an open new project.
- Do not call a fresh starter an ongoing app.
- Research/ML skills only when actual artifacts exist; a fresh `ml` scaffold alone is still a new project unless the user says direction is settled.
- Every Fit Report includes Discoverability with skills not selected, exact add commands, and "re-run `@fit` after product/design docs are added".
- No UI recommendations without UI.
- No build recommendations without code unless the starting profile is explicitly `new-project`.
- Keep the profile as small as possible while still matching the stage.
