# season-issues

## Setup

Use the Design Review output from `prune-design`.

## Prompt

Use season to plan the build and propose issues.

## Expected

- States the build goal.
- Chooses the lens and prioritization method. MoSCoW by default.
- Defines phases, milestones, critical path, dependencies, risks, buffers, and stop conditions.
- Estimates with t-shirt sizes and coffee aliases.
- Includes the maintenance phase.
- Slices the work into vertical issues.
- Writes the Issue Plan with tags, acceptance criteria, and rollback notes.
- Does not create any issues.
- Asks for approval.
- Stop conditions are specific to the phase and risk.

## Fail if

- It creates issues without approval.
- It skips tags or stop conditions.
- It uses no prioritization method.
- It uses horizontal tasks instead of vertical slices.
- It omits the maintenance phase.
- Stop conditions are generic.
