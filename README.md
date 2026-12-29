```text
                              ██████╗ ██████╗  ██████╗ ██╗   ██╗███╗   ██╗██████╗
                              ██╔════╝ ██╔══██╗██╔═══██╗██║   ██║████╗  ██║██╔══██╗
                              ██║  ███╗██████╔╝██║   ██║██║   ██║██╔██╗ ██║██║  ██║
                              ██║   ██║██╔══██╗██║   ██║██║   ██║██║╚██╗██║██║  ██║
                              ╚██████╔╝██║  ██║╚██████╔╝╚██████╔╝██║ ╚████║██████╔╝
                               ╚═════╝ ╚═╝  ╚═╝ ╚═════╝  ╚═════╝ ╚═╝  ╚═══╝╚═════╝

                                   ███████╗████████╗ █████╗  ██████╗██╗  ██╗
                                   ██╔════╝╚══██╔══╝██╔══██╗██╔════╝██║ ██╔╝
                                   ███████╗   ██║   ███████║██║     █████╔╝
                                   ╚════██║   ██║   ██╔══██║██║     ██╔═██╗
                                   ███████║   ██║   ██║  ██║╚██████╗██║  ██╗
                                   ╚══════╝   ╚═╝   ╚═╝  ╚═╝ ╚═════╝╚═╝  ╚═╝

                              S K I L L S   F O R   T H E   L A T E   S H I F T
```

[![Node](https://img.shields.io/badge/node-%3E%3D22.20-339933?logo=node.js&logoColor=white)](https://nodejs.org/)
[![License](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)
[![OpenCode](https://img.shields.io/badge/opencode-first-111111)](https://opencode.ai/)
[![npm](https://img.shields.io/npm/v/groundstack?color=ff8a3d)](https://www.npmjs.com/package/groundstack)
[![GitHub](https://img.shields.io/badge/github-renzv--compsci%2Fgroundstack-111111?logo=github)](https://github.com/renzv-compsci/groundstack)
![Coffee](https://img.shields.io/badge/made%20with-coffee-ff5f6d)

**A personal skill pack for building with AI without handing over the wheel.**

I kept rebuilding the same setup for every project: the rules, the loops, the permissions, the starters. Groundstack is that setup in one place. It gives the model procedures, boundaries, and a decent place to start. You still make the calls.

It is explicit-only. Nothing fires on its own.

## Quick start

Start with any fresh starter; `@fit` asks one stage question before recommending a starting profile:

- `base` for exploration: product direction, architecture, and stack are still open.
- `python`, `rust`, `fullstack`, or `ml` to get a working scaffold on a chosen stack. The stack alone does not settle product direction; a fresh starter is still a new project by default.

Working scaffold (chosen stack):

```sh
npx groundstack init fullstack my-app
cd my-app
```

Exploration starter (open product and stack):

```sh
npx groundstack init base my-idea
cd my-idea
```

The default `init` installs only `groundstack`, `fit`, and `doctor`. `init` and `add` show a Groundstack-branded flow (wordmark header, progress, clean summary, and security audit warnings) instead of the raw `skills` engine output; use `--no-banner`, `--no-animation`, or `--quiet` for quieter output. Then open your agent:

```text
@fit
```

`@fit` asks whether product direction and architecture are still open (new project) or you are already building on the chosen stack with a settled direction. If direction is open, it recommends the `new-project` profile with discovery and design/planning skills (`probe`, `readback`, `hotseat`, `prospect`, `orbit`, `prune`, `season`). If direction is settled, it recommends the build/quality/UI profile for the stack (for example `build-quality-ui` for fullstack). Research/ML skills are added only when actual notebooks, data, experiments, research docs, papers, or replication tasks exist. Every Fit Report includes a Discoverability section with the skills not selected and exact commands to add them later (for example `npx groundstack add --skill readback --skill hotseat --skill prospect`), plus a reminder to re-run `@fit` after product/design docs are added. The profile is a starting point, not the full catalog.

Re-run `@fit` as the repo changes stage: create direction/design docs, then re-run for a build/quality/UI profile; add research/ML artifacts, then re-run to add research skills.

Review and approve `.groundstack/profile.json`, then install the approved profile:

```sh
npx groundstack add --profile .groundstack/profile.json
npx groundstack agents --profile .groundstack/profile.json
npx groundstack doctor
```

Fresh fullstack starters already include matching agent files; `agents --profile` reports them up to date and succeeds without `--force`. Differing agent files still require `--force`.

Existing repo:

```sh
npx groundstack add --skill groundstack --skill fit --skill doctor
```

Run `@fit` (existing repos are scored from repo evidence; the stage question is asked only when direction is ambiguous), approve the profile, then run the same `add --profile`, `agents --profile`, and `doctor` commands.

Want every skill? Use `npx groundstack add --all`.

Skills only:

```sh
npx skills add renzv-compsci/groundstack@v1.0.0 --skill groundstack --skill fit --skill doctor -a opencode
```

## What's inside

```text
Discovery   readback -> hotseat -> prospect
Design      orbit -> prune -> season
Build       dose -> insomnia or taste -> midnight -> proof
Quality     lint -> smoke -> proof -> lastpack
Research    thesis -> roast -> lens -> drag -> source -> paper
Fit         fit -> .groundstack/profile.json
```

Agents: `vision` for review, `guard` for verification, `style` for UI, `custodian` for maintenance.

Starters: `base`, `python`, `rust`, `fullstack`, `ml`.

Utility: `groundstack` is the front door. `fit` picks the smallest useful starting profile and is re-run when the repo changes stage. `doctor` checks the install.

## The short version

- Not a framework.
- Not an agent swarm.
- Not a replacement for your judgment.
- Just a pack that keeps you in the driver's seat.

## Docs

- [Why Groundstack exists](docs/PRD.md)
- [How skills are written](docs/AUTHORING.md)
- [CLI commands](docs/CLI.md)
- [Install and update](docs/DISTRIBUTION.md)
- [Skill fit and profiles](docs/FIT.md)
- [Starters and recipes](docs/TEMPLATES.md)
- [Decisions](docs/decisions/)

## Links

- [npm](https://www.npmjs.com/package/groundstack)
- [GitHub](https://github.com/renzv-compsci/groundstack)
- [Issues](https://github.com/renzv-compsci/groundstack/issues)

Made with passion, love, and the last pot of coffee.

MIT. See [LICENSE](LICENSE).
