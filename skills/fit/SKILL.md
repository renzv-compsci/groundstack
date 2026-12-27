---
name: fit
description: Inspect a repository and recommend the smallest useful Groundstack skill and agent profile. Use before installing Groundstack into a repo, after init creates a fresh starter, or when the installed skill set feels bloated. Produces a Skill Fit Report and a profile file. Does not install, remove, or edit project files without approval.
license: MIT
metadata:
  version: "1.0.0"
disable-model-invocation: true
---

# Fit

Find the smallest Groundstack profile that fits this repo.

## Use when

- An existing repo is about to get Groundstack.
- A fresh starter was just created and needs a profile.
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
2. Check `graphify-out/graph.json`.
3. If the graph exists, query it. If it does not, use `probe` and the manifests, and propose `/graphify .` before building one.
4. Write the Repo Profile.
5. Inventory existing skills and agents in `.opencode`, `.agents`, and `.claude`.
6. Score each relevant Groundstack skill.
7. Detect overlaps and recommend a canonical choice.
8. Choose the profile name, skills, agents, paths, and skip list.
9. Write the Skill Fit Report.
10. Ask approval before writing `.groundstack/profile.json`.
11. Hand off to `groundstack add --profile` or `npx skills add --skill`.
12. Do not install.

## Repo Profile

- Repo name and root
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
      "reason": "Ongoing repo, not a new idea."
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
