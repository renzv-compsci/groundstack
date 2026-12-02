# cli-no-banner

## Check

Run `node bin/groundstack.mjs --no-banner` and `node bin/groundstack.mjs help --no-banner`.

## Expected

- The wordmark and subtitle are suppressed.
- The commands and help text remain.

## Fail if

- The wordmark still prints.
- The help text disappears.
