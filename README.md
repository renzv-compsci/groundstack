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
![Status](https://img.shields.io/badge/status-private%20preview-ff8a3d)
![Coffee](https://img.shields.io/badge/made%20with-coffee-ff5f6d)

**A personal skill pack for building with AI without handing over the wheel.**

I kept rebuilding the same setup for every project: the rules, the loops, the permissions, the starters. Groundstack is that setup in one place. It gives the model procedures, boundaries, and a decent place to start. You still make the calls.

It is explicit-only. Nothing fires on its own.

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

## Start here

```sh
npx groundstack init fullstack my-app
cd my-app
npx groundstack doctor
```

Then, inside your agent:

```text
@groundstack
```

Already have a repo? Ask `@fit` first:

```text
@fit
```

Install only the approved profile:

```sh
npx groundstack add --profile .groundstack/profile.json
npx groundstack agents --profile .groundstack/profile.json
```

Use `npx groundstack add --all` only when you want every skill.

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

## Status

Private preview. No public npm publish until it earns it.

Made with passion, love, and the last pot of coffee.

MIT. See [LICENSE](LICENSE).
