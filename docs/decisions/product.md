# Product decisions

## Phase 1 names: host, probe, proof

Router, investigator, verifier. Chosen for clarity and the route/explore/confirm sequence.

Alternatives: barista/bloom/crema, host/sift/prove, host/trace/crema.

## Skills first, agents and templates later

Phase 1 ships skills only. Agents are host-specific. A proven skill is the durable layer.

## Author to the Agent Skills specification

Use the Agent Skills layout and frontmatter, not an OpenCode-only format, so the same files can work across hosts.

## Test repositories

Use oops and us-ph-behavioral-contagion for Phase 1 evals. Both are read-only test subjects: no vendoring and no submodules.

## Skill length

Hard cap 250 lines. No minimum. The cap is for token efficiency, not a target to fill.

## Questions are dynamic, not prewritten

Skills that ask questions generate them from the user's input. Coverage areas prevent gaps, but they are not a script.
