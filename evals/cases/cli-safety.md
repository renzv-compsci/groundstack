# cli-safety

## Check

- Run `init` on a non-empty target without `--force`.
- Run `template` and confirm no skills install.
- Run `agents` on an existing agent without `--force`.
- Run `add` with no selection and confirm it stops with guidance.
- Scan output for secrets and local paths.

## Expected

- Non-empty targets are refused.
- `template` installs no skills.
- Existing agents are protected.
- No secrets or local paths appear.

## Fail if

- A non-empty target is overwritten.
- `template` dumps multiple starters or installs skills.
- An agent is overwritten silently.
- A secret is printed.
