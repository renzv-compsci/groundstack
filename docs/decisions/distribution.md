# Distribution decisions

## Git distribution first

Use the `skills` CLI from the Git repository. Phase 1 had no npm package or custom CLI. Later phases added the public npm package and CLI; see [distribution-release.md](distribution-release.md). Install details live in the configuration docs.

## MIT license

MIT keeps reuse simple. `LICENSE` is at the root.

## Source of truth

Edit skills in Groundstack, install outward, never edit an installed copy. Otherwise upstream and installed copies drift.
