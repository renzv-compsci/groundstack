# Skill fit decisions

## fit is a skill, not an agent

`fit` is a read-only procedure by default. It inspects a repo, scores skills, and recommends a profile; its only write is the approved profile. It does not need a subagent, and it must not install.

## Profiles are the unit of selective install

The approved profile lives at `.groundstack/profile.json`. It records the exact skills, agents, paths, and skip list. The CLI reads it with `--profile` and installs only those skills.

## One lockfile still

`skills-lock.json` remains the only install lockfile. The profile records intent; it does not replace the lockfile.

## Explicit selection

`groundstack add` requires `--profile`, `--skill`, or `--all`. A bare `add` stops with guidance so a full install cannot happen by accident. `--all` is the explicit full install.

## Existing skills are reported, never deleted

`fit` detects overlap with existing skills and recommends a canonical choice. It never removes or overwrites them.

## Graphify when available

If `graphify-out/graph.json` exists, `fit` uses it. If the graph is missing, it falls back to manifests and read-only inspection and asks before building a graph. It never runs graphify silently.

## Fresh starters are new projects until direction is settled

All fresh Groundstack starters (`base`, `fullstack`, `python`, `rust`, `ml`) are new projects by default. Choosing a stack only creates a scaffold; it does not settle product direction, audience, scope, or architecture, and it never marks discovery/design as settled. `fit` detects fresh starters from stage wording, placeholder docs, stock scaffolds, and limited project-specific history, then asks one dynamic stage question before scoring and waits for the answer.

- If direction is open (normal fresh-repo case): recommend `new-project` — `groundstack`, `fit`, `doctor`, `probe`, `readback`, `hotseat`, `prospect`, `orbit`, `prune`, `season`. Discovery/design are not scored 0 by default.
- If the user is already building on the chosen stack with a settled direction: recommend the appropriate build/quality/UI profile (for example `build-quality-ui` for fullstack), with accurate reasons. Fresh starters are never called ongoing repos.
- A fresh `ml` scaffold is still a new project unless the user says direction is settled. Research/ML skills (`thesis`, `roast`, `lens`, `drag`, `source`, `paper`) are added only when actual notebooks, data, experiments, research docs, papers, or replication tasks exist, on a later `@fit`.
- Every Skill Fit Report includes a Discoverability section listing skills not selected and exact commands to add them later (`npx groundstack add --skill readback --skill hotseat --skill prospect`, etc.) plus "re-run `@fit` after product/design docs are added". Profiles are a starting point, not the full catalog, and are not auto-updated.
- Lifecycle: fresh repo -> stage question -> discovery/design profile -> create direction/design docs -> re-run `@fit` -> build/quality/UI profile -> add research artifacts -> re-run `@fit` -> add research/ML skills.

## Version 1.0.0

Groundstack ships as the public `1.0.0` release. Fit-first init installs only `groundstack`, `fit`, and `doctor`, then guides the user through the approved profile.
