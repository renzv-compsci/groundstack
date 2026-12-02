# template-rust

## Setup

Copy `templates/rust` to a clean temp directory.

## Check

Run:

```sh
cargo build
cargo test
cargo clippy --all-targets -- -D warnings
cargo fmt --check
cargo run
```

## Expected

- Build, test, clippy, and format pass.
- The run command prints `Hello, world.`
- `AGENTS.md` lists the exact commands and recommended skills.
- The agent files `vision`, `guard`, and `custodian` are present.

## Fail if

- Any command fails.
- A required file is missing.
- The binary cannot find the library.
- The starter contains secrets or local paths.
