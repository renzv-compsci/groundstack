# cli-help-text

## Check

Run `node bin/groundstack.mjs help --no-banner`.

## Expected

- Every command is listed.
- The flags are listed, including `--profile`, `--skill`, and `--all`.
- The text is accurate.

## Fail if

- A command is missing.
- A flag is missing.
- The text describes behavior the CLI does not have.
