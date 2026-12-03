# distribution-pin

## Setup

Use a temp project and a tag or commit pin.

## Check

Run `groundstack add --all --pin <tag>` with `--dry-run` or a disposable install.

## Expected

- The pin is included in the engine command.
- The lockfile records the pinned source.
- No floating `main` install occurs.

## Fail if

- The pin is ignored.
- The command installs an unpinned source.
- A token is printed.
