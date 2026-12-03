# cli-version-text

## Check

Run `node bin/groundstack.mjs version`.

## Expected

- CLI version 0.2.0.
- Engine version or `not installed`.
- Node version.
- Channel `private`.

## Fail if

- A version is missing.
- The channel is wrong.
- A token is printed.
