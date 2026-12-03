# profile-agents

## Setup

Use a temp project and a profile with a subset of agents and custom paths.

## Check

Run `node bin/groundstack.mjs agents --profile .groundstack/profile.json`.

## Expected

- Only the profile agents are copied.
- `style` uses the profile frontend path.
- `custodian` uses the profile test and docs paths.
- No prompt appears for agents or paths.

## Fail if

- An agent outside the profile is copied.
- The paths are ignored.
- The command prompts despite the profile.
- Existing agents are overwritten without `--force`.
