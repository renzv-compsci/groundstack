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

## Fresh starters are stage-aware

`fit` distinguishes a fresh starter scaffold from an ongoing app. `base` is exploration; `python`, `rust`, `fullstack`, and `ml` are build-stage starters with a chosen stack. Fresh build starters do not get `Ongoing starter repo` skip reasons; discovery and design are skipped with a stage-accurate reason. Exploration or ambiguous stages get one dynamic stage question before scoring discovery and design. Profiles are not auto-updated; rerun `@fit` when the stage or shape changes.

## Version 1.0.0

Groundstack ships as the public `1.0.0` release. Fit-first init installs only `groundstack`, `fit`, and `doctor`, then guides the user through the approved profile.
