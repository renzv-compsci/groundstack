# Rust starter

A minimal Rust CLI/library project with cargo, clippy, and rustfmt.

## Prerequisites

- Stable Rust toolchain

## Build

```sh
cargo build
```

## Test

```sh
cargo test
```

## Lint and format

```sh
cargo clippy --all-targets -- -D warnings
cargo fmt --check
```

## Run

```sh
cargo run
```

## Structure

```text
src/lib.rs      library
src/main.rs     binary
tests/smoke.rs  smoke test
docs/decisions/ decision log
.opencode/agents/ project-local agents
```

## Recommended loop

```text
@dose -> @insomnia -> @midnight -> @proof
-> @lint -> @smoke -> @proof -> @lastpack
```

Run `@fit` after init to choose the profile. Read `AGENTS.md` for the full skill and agent list.

## CI

CI is intentionally omitted. Add it only with explicit approval.

## Rename

1. Change `name` in `Cargo.toml`.
2. Update the crate name in `src/main.rs` and `tests/smoke.rs`.
3. Update the title in this README and `AGENTS.md`.
4. Delete this README and write your own.
