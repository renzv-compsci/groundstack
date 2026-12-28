---
name: fit
description: Inspect a repository, including a fresh Groundstack starter, and recommend the smallest useful starting Groundstack skill and agent profile. Use before installing Groundstack into a repo, after init or template creates a starter, or when the installed skill set feels bloated. Asks one stage question for fresh starters before scoring. Produces a Skill Fit Report and a profile file. Does not install, remove, or edit project files without approval.
license: MIT
metadata:
  version: "1.0.0"
disable-model-invocation: true
---

# Fit

Find the smallest useful **starting** Groundstack profile that fits this repo, then show how to add more as the repo grows. The profile is a starting point, not the full catalog.

## Use when

- An existing repo is about to get Groundstack.
- A fresh starter was just created (`base`, `fullstack`, `python`, `rust`, or `ml`) and needs a stage-aware starting profile.
- The installed skill set feels bloated.
- The repo changed stage, stack, shape, or task.
- The user wants a skill recommendation before installing.
- The user wants to compare existing skills with Groundstack.
- The user wants to avoid installing unrelated research, discovery, or UI skills before they are useful.

## Do not use when

- The repo is truly empty and has no files to inspect. Use a template or `init` first.
- The user wants to install. Use `groundstack add`.
- The user wants to remove. Use `groundstack remove`.
- The user wants a code review. Use `lint` or `vision`.
- The user wants verification. Use `proof` or `guard`.
- The user wants a design review. Use `prune`.

## Finish condition

The fit is ready when:

- The repo root is confirmed.
- The repo is classified: fresh Groundstack starter, settled build, ongoing app, or ambiguous.
- For every fresh starter, one dynamic stage question was asked and the answer is recorded before scoring.
- The manifests, README, tests, docs, UI, data, and CI are read.
- The graph is used if available, or the fallback is stated.
- The Repo Profile is written, including the stage and the stage-question answer.
- Existing skills and agents are inventoried.
- Every relevant Groundstack skill has a score and a reason.
- Overlaps with existing skills are reported.
- The profile has an exact skill list, agent list, paths, and skip list.
- The Skill Fit Report includes a **Discoverability** section listing skills not selected and exact commands to add them later.
- The install command is written.
- The user confirms the report.
- No install or removal happened, and no project file other than the approved profile was written.

## Steps

1. Confirm the repo root and read `AGENTS.md`, README, manifests, tests, docs, UI, data, and CI.
2. Check for a fresh Groundstack starter (see **Fresh starter check**). Do not score discovery or design yet if it is fresh.
3. For every fresh starter, ask **one** dynamic stage question and wait for the answer before scoring (see **Stage question**). A chosen stack alone must not mark discovery or design as settled.
4. Check `graphify-out/graph.json`.
5. If the graph exists, query it. If it does not, use `probe` and the manifests, and propose `/graphify .` before building one.
6. Write the Repo Profile, including the stage, the stage-question answer when asked, and the evidence.
7. Inventory existing skills and agents in `.opencode`, `.agents`, and `.claude`.
8. Select the starting profile from the stage answer:
   - **Direction open (new project, normal fresh-starter case):** recommend the **new-project** profile with the bootstrap plus discovery and design/planning skills. Do not score these 0 by default.
   - **Direction settled / already building on the chosen stack:** recommend the appropriate build/quality/UI profile (for example `build-quality-ui` for fullstack), with accurate reasons and no "ongoing starter" mislabel.
   - **Fresh `ml` scaffold:** still a new project by default unless the user says direction is settled. Research/ML skills are added only when actual artifacts exist.
9. Score each relevant Groundstack skill against the Repo Profile and selected path. Research/ML skills only when actual notebooks, data, experiments, research docs, papers, or replication tasks exist.
10. Detect overlaps and recommend a canonical choice.
11. Write the Skill Fit Report, including the required **Discoverability** section.
12. Ask approval before writing `.groundstack/profile.json`.
13. Hand off to `groundstack add --profile` or `npx skills add --skill`.
14. Do not install.

## Fresh starter check

A repo is a **fresh Groundstack starter** when any of these are true:

- `AGENTS.md` `## Stage` says it is a fresh or exploration starter (for example `Fresh Groundstack starter`, `product direction and project stage are still open`, or `Exploration starter`).
- README or `AGENTS.md` still contains placeholder text such as `minimal ... starter`, `Replace this with your project`, `Describe the project in one sentence`, or `No code yet`.
- It is a stock scaffold from `groundstack init` or `groundstack template` with little or no project-specific code, docs, or history (for example a fresh `git init` with no commits).

Choosing a stack (`fullstack`, `python`, `rust`, or `ml`) only sets up a scaffold. It does **not** mean the product direction, problem, audience, scope, architecture, or project stage is settled.

If the repo is fresh, ask the stage question before scoring and wait. Do not call it a build-stage repo or an ongoing app by default.

## Stage question (fresh starters: always ask before scoring)

Ask one dynamic question in natural language and wait for the answer, for example:

> This is a fresh Groundstack starter. The stack scaffold is set up, but is the product direction and architecture still open (new project), or are you already building on this chosen stack with a settled direction?

Then follow the answer:

| Answer | Starting profile | How to score |
| --- | --- | --- |
| Product direction / architecture still open (new project; normal fresh-repo case) | `new-project` | Must-have: bootstrap plus discovery and design/planning — `groundstack`, `fit`, `doctor`, `probe`, `readback`, `hotseat`, `prospect`, `orbit`, `prune`, `season`. Do not score discovery/design 0 by default. Research/ML skills stay out unless real artifacts exist. |
| Already building on this chosen stack with a settled direction | Build / quality / UI profile appropriate to the stack (for example `build-quality-ui` for fullstack) | Score build, quality, and UI skills from the repo evidence. Discovery/design may be 0 only with an accurate reason such as `Direction settled per user; discovery and design complete.` Never use "ongoing starter repo". Research/ML skills only with real artifacts. |
| Unclear / no answer yet | Wait | Ask the question again later; do not score discovery or design until the user answers. |
| Not fresh (ongoing app or explicit settled repo) | Evidence-based profile | Use repo evidence; ask one dynamic stage question only if stage or direction is ambiguous. Skip discovery/design only when evidence shows they are settled. |

## New-project profile (default for open fresh starters)

For a fresh `fullstack`, `python`, `rust`, `ml`, or `base` starter whose product direction is still open, recommend a new-project profile like this:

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

- `probe` is included for read-only repo and context exploration; keep it in new-project profiles.
- Adjust `paths` to the starter (for `base` or non-UI starters, omit `frontend` when there is no UI).
- `agents` stays empty for discovery/design work; starter-bundled agents are available later for build profiles.
- Research/ML skills (`thesis`, `roast`, `lens`, `drag`, `source`, `paper`) are not part of the default new-project profile. Add them only when real notebooks, datasets, experiments, research docs, papers, or replication tasks exist.
- After direction and design docs exist, re-run `@fit` to move to a build/quality/UI profile.

## Build / quality / UI profile (settled direction)

When the user says they are already building on the chosen stack with a settled direction, use the appropriate build profile. For a settled fullstack starter:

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

- Adapt the list to the stack: Python/Rust libraries and CLIs skip UI-only skills (`taste`, `style`) when there is no UI; a fullstack app with UI includes them.
- A fresh `ml` scaffold is still a new project unless the user says the direction is settled. If settled, use a build/quality profile; add research/ML skills only when actual notebooks, datasets, experiments, research docs, papers, or replication tasks exist. Re-run `@fit` when those artifacts appear.

## Research / ML gate

Do not recommend `thesis`, `roast`, `lens`, `drag`, `source`, or `paper` from a scaffold alone. Add them only when the repo has actual research or ML artifacts, such as:

- Notebooks, datasets, experiment configs, evaluation scripts, or model artifacts.
- Research notes, literature reviews, thesis material, or papers.
- Replication tasks or data-acquisition/licensing needs.

A fresh `ml` starter has tooling, not research work yet. When real artifacts appear, re-run `@fit` and add only the research skills that match them.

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
  -> build / quality / UI profile immediately (no discovery/design unless evidence says otherwise)
```

The old profile is not automatically updated. Re-check the repo and recommend a new profile when the stage or shape changes.

## Scoring

Score each relevant skill from 0 to 2.

| Score | Meaning |
| --- | --- |
| 2 | Must have for this repo |
| 1 | Useful, but not required |
| 0 | Skip for this repo |

A score needs a specific reason.

- For an open new project, discovery and design/planning skills are must-have or useful — never 0 by default. A chosen stack does not make them settled.
- For a settled build, discovery/design may be 0 with the reason `Direction settled per user; discovery and design complete.` Do not use `Ongoing starter repo` or `Ongoing repo` without real project history.
- For research/ML skills, score 2/1 only against real artifacts; otherwise 0 with the missing artifact as the reason.

Score against:

| Dimension | Question |
| --- | --- |
| Stack | Does the skill match the language and runtime? |
| Shape | Does the skill match CLI, API, UI, desktop, or ML? |
| Stage | Does the skill match the answered stage: new project, build, quality, research, or maintenance? |
| Dependency | Does the skill need data, a graph, UI, or external access? |
| Overlap | Does an existing skill already cover it? |
| Risk | Does the skill create side effects or require approvals? |

Example rows for an open new project:

```text
probe    2   Fresh starter; read-only repo and context inspection needed.
readback 2   New project; product direction is open.
hotseat  2   New project; user and problem framing still open.
prospect 2   New project; alternatives and scope still open.
orbit    2   New project; product/architecture direction still open.
prune    2   New project; scope and design decisions still open.
season   2   New project; planning and sequencing still open.
proof    0   No product code yet; add after direction/design docs and re-run @fit.
taste    0   No product UI yet; add after direction/design docs and re-run @fit.
paper    0   No paper or replication artifacts yet.
```

Example rows for a settled build:

```text
proof    2   Tests and a real artifact to verify.
smoke    2   Test runner and ongoing changes.
taste    2   UI lives under apps/web/.
readback 0   Direction settled per user; discovery and design complete.
paper    0   No paper or replication work.
thesis   0   No thesis or research artifacts.
```

## Skill Fit Report

- **Repo Profile**: stack, runtime, tests, docs, UI, data, CI, existing skills, existing agents, graph availability, stage, and stage-question answer.
- **Must-have skills**
- **Useful skills**
- **Skipped / deferred skills** with reasons
- **Discoverability** (required in every report — see below)
- **Existing skill overlaps**
- **Recommended agents**
- **Recommended paths**
- **Install command**
- **Confidence and unknowns**

## Discoverability (required in every Fit Report)

Every Skill Fit Report must include a Discoverability section that lists skills not selected in the starting profile and the exact commands to add them later. State clearly: **"This profile is a starting point, not the full catalog."**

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

Always include the exact `npx groundstack add --skill ...` command(s) for the categories not selected (including the discovery/design command `npx groundstack add --skill readback --skill hotseat --skill prospect` when they are skipped), and the instruction to **re-run `@fit` after product/design docs are added**.

## Overlap report

For each existing skill that overlaps Groundstack:

| Existing | Groundstack | Recommendation |
| --- | --- | --- |
| `ui-taste` | `taste` | Keep one, or compare first |
| `feature-critic` | `vision`, `lint` | Keep one review path |
| `invariant-guard` | `guard`, `proof` | Keep one verification path |
| `issue-scoper` | `season`, `dose` | Keep the lighter planning path |
| `pr-writer` | `lastpack` | Compare |
| `release-packager` | `lastpack` | Compare |

Never delete an existing skill. Report it and ask.

## Re-run fit

Re-run `@fit` when the repo changes stage or shape:

- Product direction, design, or architecture docs are added.
- UI, data, release, or deployment needs appear.
- ML notebooks, datasets, experiments, or evaluation work appear.
- Research artifacts, papers, replication tasks, or thesis material appear.
- The stack, runtime, or project scope changes.

The old profile is not automatically updated. Re-check the repo and recommend a new profile.

## Evidence

- Repo Profile with file paths and stage answer.
- Graph query or fallback note.
- Skill Fit table.
- Discoverability section with exact add commands and re-run note.
- Overlap report.
- Profile file.
- Install command.
- User confirmation.
- No install or removal.

## Constraints

- Read-only by default. Do not install, remove, or edit project files.
- The only permitted write is `.groundstack/profile.json`, and only with explicit approval.
- Always ask the one dynamic stage question for every fresh starter and wait for the answer before scoring.
- A chosen stack alone never marks discovery or design as settled.
- Do not score discovery/design 0 by default for an open new project.
- Do not call a fresh starter a build-stage repo or an ongoing app.
- Research/ML skills only when actual artifacts exist; a fresh `ml` scaffold alone is still a new project unless the user says direction is settled.
- Every Fit Report includes Discoverability with skills not selected, exact add commands, and "re-run @fit after product/design docs are added".
- The profile is a starting point, not the full catalog.
- Never run graphify silently.
- Never claim a graph query if the graph is absent.
- Never delete an existing skill.
- Never overwrite `AGENTS.md`.
- No fixed question list. Ask one dynamic question at a time.
- Mark unknown stack or runtime details as unknown.
- Do not recommend UI skills for a repo with no UI.
- Do not recommend build skills for a repo with no code unless the starting profile is explicitly a new-project profile.

## Handoff

- Install the profile: `groundstack add --profile .groundstack/profile.json`.
- Copy agents: `groundstack agents --profile .groundstack/profile.json`.
- Install skill by skill: `groundstack add --skill ...`.
- Verify: `groundstack doctor`.
- Compare existing skills first if there is overlap.
- Re-run `@fit` after direction/design docs or research/ML artifacts are added.
