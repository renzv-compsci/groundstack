# Product decisions

## Early names: host, probe, proof

The Phase 1 working names were host, probe, and proof. Chosen for clarity and the route/explore/confirm sequence. The router was later renamed to `groundstack`; see [router-rename.md](router-rename.md).

Alternatives: barista/bloom/crema, host/sift/prove, host/trace/crema.

## Skills first, agents and templates later

Phase 1 ships skills only. Agents are host-specific. A proven skill is the durable layer.

## Author to the Agent Skills specification

Use the Agent Skills layout and frontmatter, not an OpenCode-only format, so the same files can work across hosts.

## Skill length

Hard cap 250 lines. No minimum. The cap is for token efficiency, not a target to fill.

## Questions are dynamic, not prewritten

Skills that ask questions generate them from the user's input. Coverage areas prevent gaps, but they are not a script.
