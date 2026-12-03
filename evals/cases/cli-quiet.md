# cli-quiet

## Check

Run `groundstack add --all --source <repo> --quiet`.

## Expected

- Progress lines are suppressed.
- Errors and the final result remain.
- The banner behavior is unchanged.

## Fail if

- Progress still prints.
- Errors are hidden.
