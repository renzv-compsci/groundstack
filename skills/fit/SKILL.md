---
name: fit
description: Inspect a repository, including a fresh starter scaffold, and recommend the smallest useful Groundstack skill and agent profile. Use before installing Groundstack into a repo, after init creates a starter, or when the installed skill set feels bloated. Produces a Skill Fit Report and a profile file. Does not install, remove, or edit project files without approval.
license: MIT
metadata:
  version: "1.0.0"
disable-model-invocation: true
---

# Fit

Find the smallest Groundstack profile that fits this repo.

## Use when

- An existing repo is about to get Groundstack.
- A fresh starter was just created and needs a stage-aware profile.
- The installed skill set feels bloated.
- The repo changed stack, shape, or task.
- The user wants a skill recommendation before installing.
- The user wants to compare existing skills with Groundstack.
- The user wants to avoid installing unrelated research, discovery, or UI skills.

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
- The repo stage is identified: exploration starter, fresh build starter, or ongoing app.
- The manifests, README, tests, docs, UI, data, and CI are read.
- The graph is used if available, or the fallback is stated.
- The Repo Profile is written.
- Existing skills and agents are inventoried.
- Every relevant Groundstack skill has a score and a reason.
- Overlaps with existing skills are reported.
- The profile has an exact skill list, agent list, paths, and skip list.
- The install command is written.
- The user confirms the report.
- No install or removal happened, and no project file other than the approved profile was written.

## Steps

1. Confirm the repo root and read `AGENTS.md`, README, manifests, tests, docs, UI, data, and CI.
2. Read the stage: fresh Groundstack starter scaffold or ongoing app; exploration (`base`) or build starter (`python`, `rust`, `fullstack`, `ml`).
3. If the starter is exploration or the stage is ambiguous, ask one dynamic question: is the product and architecture still open, or are you building on this stack? Wait for the answer before scoring discovery and design.
4. Check `graphify-out/graph.json`.
5. If the graph exists, query it. If it does not, use `probe` and the manifests, and propose `/graphify .` before building one.
6. Write the Repo Profile.
7. Inventory existing skills and agents in `.opencode`, `.agents`, and `.claude`.
8. Score each relevant Groundstack skill.
9. Detect overlaps and recommend a canonical choice.
10. Choose the profile name, skills, agents, paths, and skip list.
11. Write the Skill Fit Report.
12. Ask approval before writing `.groundstack/profile.json`.
13. Hand off to `groundstack add --profile` or `npx skills add --skill`.
14. Do not install.

## Stage check

Distinguish a fresh starter scaffold from an ongoing app before scoring.

| Case | Signals | How to handle it |
| --- | --- | --- |
| Fresh build starter | `AGENTS.md` says `Working starter scaffold`; stack files and commands exist; little project-specific work yet | Treat it as a build-stage starter with a chosen stack. Score discovery/design low or skip them with an accurate reason such as "Build-stage starter with chosen stack; discovery/design is settled for the scaffold." Do not call it an ongoing app. |
| Fresh exploration starter | `base` starter; `AGENTS.md` says exploration; docs, notes, and research placeholders only | Ask one dynamic stage question about whether the product and architecture are still open, or whether the user is building on this stack. Then score discovery, design, and research for that answer. |
| Ongoing app | Real project history, changed stack, tests, docs, or product-specific code | Use the repo evidence. Skip discovery/design only when the evidence shows they are settled, and state that reason. |
| Ambiguous | Missing or conflicting stage, README, or manifests | Ask one dynamic stage question before scoring discovery or design. |

## Repo Profile

- Repo name and root
- Stage: exploration, fresh build starter, or ongoing app
- Languages and frameworks
- Runtime: CLI, API, UI, desktop, library, notebook
- Tests and test runner
- Lint and format
- Docs
- Data or ML work
- CI or release automation
- Existing skills
- Existing agents
- Graph availability
- Unknowns

## Scoring

Score each relevant skill from 0 to 2.

| Score | Meaning |
| --- | --- |
| 2 | Must have for this repo |
| 1 | Useful, but not required |
| 0 | Skip for this repo |

A score needs a specific reason. For a fresh build-stage starter, skipping discovery and design is correct, but do not use "Ongoing starter repo" or "Ongoing repo" without real project history. Use the stage and the chosen stack as the reason, for example: "Build-stage starter with chosen stack; discovery and design are settled for the scaffold."

Score against:

| Dimension | Question |
| --- | --- |
| Stack | Does the skill match the language and runtime? |
| Shape | Does the skill match CLI, API, UI, desktop, or ML? |
| Stage | Does the skill match build, quality, research, or maintenance? |
| Dependency | Does the skill need data, a graph, UI, or external access? |
| Overlap | Does an existing skill already cover it? |
| Risk | Does the skill create side effects or require approvals? |

## Skill Fit Report

- Repo Profile
- Must-have skills
- Useful skills
- Skipped skills with reasons
- Existing skill overlaps
- Recommended agents
- Recommended paths
- Install command
- Confidence and unknowns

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

## Profile

Write the profile only after approval.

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

## Re-run fit

Re-run `@fit` when the repo changes stage or shape:

- Product discovery, design, or architecture notes are added.
- ML notebooks, datasets, experiments, or evaluation work appear.
- Research artifacts, papers, replication tasks, or thesis material appear.
- A UI, data-acquisition need, or release workflow is added.
- The stack, runtime, or project scope changes.

The old profile is not automatically updated. Re-check the repo and recommend a new profile.

## Evidence

- Repo Profile with file paths.
- Graph query or fallback note.
- Skill Fit table.
- Overlap report.
- Profile file.
- Install command.
- User confirmation.
- No install or removal.

## Constraints

- Read-only by default. Do not install, remove, or edit project files.
- The only permitted write is `.groundstack/profile.json`, and only with explicit approval.
- Never run graphify silently.
- Never claim a graph query if the graph is absent.
- Never delete an existing skill.
- Never overwrite `AGENTS.md`.
- No fixed question list. Ask one dynamic question at a time only when the repo is ambiguous.
- Mark unknown stack or runtime details as unknown.
- Treat a fresh build starter as a scaffold at build stage, not as an ongoing app.
- Ask one dynamic stage question when the starter is exploration or the stage is ambiguous.
- Do not recommend research skills for a repo with no research work.
- Do not recommend UI skills for a repo with no UI.
- Do not recommend build skills for a repo with no code.
- Keep the profile as small as possible.

## Handoff

- Install the profile: `groundstack add --profile .groundstack/profile.json`.
- Copy agents: `groundstack agents --profile .groundstack/profile.json`.
- Install skill by skill: `groundstack add --skill ...`.
- Verify: `groundstack doctor`.
- Compare existing skills first if there is overlap.
