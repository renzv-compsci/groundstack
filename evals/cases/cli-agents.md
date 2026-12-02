# cli-agents

## Setup

Use a temp project.

## Check

Run `node bin/groundstack.mjs agents --yes --frontend apps/web --tests tests --docs docs`.

## Expected

- Selected agents are copied.
- `style` uses the frontend path.
- `custodian` uses the test and docs paths.
- Existing agents are not overwritten without `--force`.

## Fail if

- Paths are ignored.
- An existing agent is overwritten silently.
- A forbidden agent is copied.
