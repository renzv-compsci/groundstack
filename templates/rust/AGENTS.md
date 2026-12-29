# AGENTS.md

## Project

A minimal Rust CLI/library project. Replace this with your project.

## Stack

Stable Rust, cargo, clippy, rustfmt.

## Stage

Fresh Groundstack starter. The stack scaffold is chosen, but product direction and project stage are still open. Replace this with your project stage.

## Commands

| Action | Command |
| --- | --- |
| Build | `cargo build` |
| Test | `cargo test` |
| Lint | `cargo clippy --all-targets -- -D warnings` |
| Format check | `cargo fmt --check` |
| Run | `cargo run` |

## Rules

- Use Conventional Commits.
- Do not add AI attribution.
- Never commit secrets or local paths.
- Ask before adding CI or changing workflows.
- Run the tests and `git diff --check` before finishing.
- Use the repository PR template.
- Keep decisions in `docs/decisions/`.

## Groundstack

Run `@fit` to choose the profile, then start with `@groundstack`.

Available skills (run @fit to select the profile):
- Discovery: `readback`, `hotseat`, `prospect`
- Design: `orbit`, `prune`, `season`
- Build: `dose`, `insomnia`, `taste`, `midnight`, `proof`
- Quality: `lint`, `smoke`, `lastpack`
- Research: `thesis`, `roast`, `lens`, `drag`, `source`, `paper`

Recommended agents: `vision`, `guard`, `custodian`.

All skills and agents are explicit-only. If one is unavailable, use the closest procedure and say what was skipped.
