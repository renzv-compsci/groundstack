# distribution-copy-windows

## Setup

Use Windows and a temp project.

## Check

Run the engine with `--copy` or `groundstack add --all --copy`.

## Expected

- The copy mode is used.
- The installed skills are real files, not symlinks.
- Doctor warns about copy mode.

## Fail if

- The copy flag is ignored.
- The install fails because of symlink creation.
- Doctor hides the copy mode.
