---
name: season
description: Plan the build from a reviewed system design. Use after prune for open-source, paid product, or ML research projects. Produces a Roadmap and Issue Plan with phases, estimates, priorities, tags, stop conditions, and a GitHub issue approval gate. Do not use to create issues or repositories without approval, design the system, or write code.
license: MIT
metadata:
  version: "0.1.0"
disable-model-invocation: true
---

# Season

Plan the build. Do not create issues without approval.

## Use when

- A Design Review exists and the design is ready to plan.
- The user wants phases, milestones, estimates, or priorities.
- The user wants a GitHub issue plan with tags.
- The user wants to know how long the project will take.
- The user wants stop conditions and a maintenance phase.

## Do not use when

- The design has not been reviewed. Use `orbit` and `prune` first.
- The user wants system design. Use `orbit`.
- The user wants a design score or failure analysis. Use `prune`.
- The user wants code.
- The user wants issues created immediately without a plan.

## Finish condition

The Roadmap and Issue Plan are ready when:

- The build goal is stated in one sentence.
- The lens is chosen.
- The prioritization method is chosen.
- Phases and milestones are defined.
- The critical path and dependencies are named.
- Estimates use t-shirt sizes and coffee aliases, with assumptions.
- Priorities use the chosen method.
- Risks, buffers, and stop conditions are listed.
- The maintenance phase is included.
- The Issue Plan is written with tags.
- The user has approved, edited, or rejected the plan.
- The target repository exists and was chosen by the user.
- Issues are created only after explicit approval.

## Steps

1. Read the Design Review and System Design Brief. If either is missing, run `orbit` and `prune` first.
2. State the build goal in one sentence.
3. Choose the lens.
4. Choose the prioritization method: MoSCoW by default, RICE for large products, Eisenhower for personal triage.
5. Define phases and milestones.
6. Identify the critical path and dependencies.
7. Estimate with t-shirt sizes and coffee aliases. State assumptions.
8. Prioritize with the chosen method.
9. Define risks, buffers, and stop conditions.
10. Include the maintenance phase.
11. Slice the work into vertical issues.
12. Write the Issue Plan with tags.
13. Ask: "Approve, edit, or reject?"
14. On explicit approval, check that the target repository exists. If it does not, stop and ask the user to choose an existing repository. Never create one.
15. Show the exact creation manifest: issues, labels, milestones, and project board. Ask for final confirmation.
16. Ask separately before creating labels, milestones, or a project board. Plan approval is not metadata approval.
17. Create only the approved items in the existing repository with the GitHub CLI or API.
18. Report the created issue URLs.
19. Wait for confirmation.

## Lenses and milestones

| Lens | Milestones |
| --- | --- |
| Open source | MVP, docs, contributor guide, license, release, community |
| Paid product | MVP, private beta, pricing, onboarding, public launch, support |
| Research or ML | Data acquisition, baseline, data audit, first experiment, evaluation, reproducibility, write-up |
| Hybrid | Which research milestone gates which product milestone? |

## Prioritization

| Method | Use when | Output |
| --- | --- | --- |
| MoSCoW | Default for most projects | Must, Should, Could, Won't |
| RICE | Large product or many users, with reach and impact estimates | Reach, Impact, Confidence, Effort, score |
| Eisenhower | Personal task triage, urgent versus important | Four quadrants |

Do not mix methods in one table. State the method and the reason.

## T-shirt sizes and coffee aliases

| Size | Coffee alias | Rough effort | Meaning |
| --- | --- | --- | --- |
| S | `sip` | Under 2 hours | One short session |
| M | `cup` | 2 to 4 hours | One focused session |
| L | `mug` | 4 to 12 hours | Two or three focused sessions |
| XL | `carafe` | More than 12 hours | Too big, split it |

Use the alias in the roadmap. Keep the GitHub label as `size:S` to `size:XL`.

## Roadmap

- Phases
- Milestones
- Critical path
- Estimates with assumptions
- Prioritization method and result
- Dependencies
- Risks and buffers
- Stop conditions
- Maintenance and keep-alive phase

## Stop conditions

Generate the stop condition from the specific phase, risk, and evidence. Do not use a generic template.

Example:

- Generic: "What must be true to continue?"
- Specific: "Phase 2 depends on the PSE data license. If the license is not approved by the end of the data audit, pause Phase 3 and keep the baseline experiment on the public sample."

The example is an illustration, not a script.

## Maintenance phase

Include monitoring, bug fixes, dependency updates, docs, and support. Keep it short but explicit.

## Issue Plan

Each proposed issue has:

- Title
- Type: epic, story, task, spike
- Priority: Must, Should, Could, Won't, or the chosen method
- Estimate: S, M, L, XL
- Coffee alias: sip, cup, mug, carafe
- Dependencies
- Acceptance criteria
- Tags
- Milestone
- Rollback note
- Definition of done

## Tags

Use this label scheme, and ask before creating any label that does not exist.

```text
type:feature
type:research
type:bug
type:chore
type:spike

priority:must
priority:should
priority:could
priority:wont

area:frontend
area:backend
area:data
area:ml
area:docs
area:infra

size:S
size:M
size:L
size:XL

status:blocked
status:needs-review
```

If a label already exists, reuse it. If not, propose it and wait for approval.

## GitHub issue gate

- `season` produces the Issue Plan only.
- It never creates issues on its own.
- It never creates a repository.
- It shows the plan and asks: "Approve, edit, or reject?"
- The user can remove, rename, split, or merge issues before creation.
- Only after explicit approval does it create issues with the GitHub CLI or API.
- Plan approval is not approval to create labels, milestones, a project board, or a repository.
- It shows the exact creation manifest and asks: "Create these exact items?"
- It asks separately before creating labels, milestones, or a project board.
- If the target repository does not exist, it stops and asks the user to choose one.
- If a confirmation question fails or is unanswered, it stops and asks in plain text. It does not guess.
- It must not close, edit, or delete existing issues without approval.
- It must report the created issue URLs after creation.

## Agile rules

- Use vertical slices. Each issue should be independently testable and revertible.
- Avoid horizontal tasks like "build backend" and "build frontend" that cannot ship alone.
- Each issue has a clear definition of done and a rollback note.
- Keep issues small enough to finish in one sitting or one short session.
- The roadmap should allow adding or removing a feature without breaking the whole project.

## Evidence

- Roadmap with phases and milestones.
- Estimates with assumptions and coffee aliases.
- Prioritization method and result.
- Issue Plan table with tags.
- Approval record.
- Created issue URLs after approval.
- No issues created before approval.

## Constraints

- Never create issues without explicit approval.
- Never create a repository. If the target repository is missing, stop and ask.
- Never treat plan approval as approval for labels, milestones, project boards, or a repository.
- Ask before creating labels, milestones, or project boards.
- If a confirmation question fails, stop and ask in plain text.
- Do not design the system. That is `orbit`.
- Do not score the design. That is `prune`.
- Do not write code.
- Use vertical slices.
- Each issue has acceptance criteria and a rollback note.
- Keep issues small.
- No generic stop conditions. Name the phase, risk, and evidence.
- Wait for confirmation after the plan.
