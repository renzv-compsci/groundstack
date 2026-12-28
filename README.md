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

Pick the starter that matches the stage:

- `base` for an open product or stack. `@fit` can recommend discovery and design.
- `fullstack`, `python`, `rust`, or `ml` for a chosen stack. `@fit` will focus on build, quality, and UI where relevant.

Chosen stack:

```sh
npx groundstack init fullstack my-app
cd my-app
```

Open product or stack:

```sh
npx groundstack init base my-idea
cd my-idea
```

The default `init` installs only `groundstack`, `fit`, and `doctor`. Then open your agent:

```text
@fit
```

Review and approve `.groundstack/profile.json`, then install the approved profile:

```sh
npx groundstack add --profile .groundstack/profile.json
npx groundstack agents --profile .groundstack/profile.json
npx groundstack doctor
```

Existing repo:

```sh
npx groundstack add --skill groundstack --skill fit --skill doctor
```

Run `@fit`, approve the profile, then run the same `add --profile`, `agents --profile`, and `doctor` commands.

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

Utility: `groundstack` is the front door. `fit` picks the smallest skill profile. `doctor` checks the install.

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
