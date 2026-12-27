---
name: dose
description: Plan a code change from a brain dump. Use after groundstack when the task is non-trivial and needs a change plan. Restates the goal, asks dynamic questions, and produces a Change Plan. Do not use to design the system, write code, review, or ship.
license: MIT
metadata:
  version: "1.0.0"
disable-model-invocation: true
---

# Dose

Plan the change from the brain dump. Do not write code.

## Use when

- A non-trivial change needs a plan.
- The task is ambiguous or has several moving parts.
- The user gives a brain dump or a rough request.
- The change touches more than one file or layer.
- The finish condition is not obvious.

## Do not use when

- The change is a one-line fix with an obvious finish condition.
- The user wants system design. Use `orbit`.
- The user wants code. Use `insomnia` or `taste`.
- The user wants a review, tests, or shipping.
- The task is already a precise issue with acceptance criteria.

## Finish condition

The Change Plan is ready when:

- The brain dump is restated as goal, problem, constraints, non-goals, and open questions.
- The user confirms the restatement.
- The user explains the plan back in one or two sentences.
- Dynamic questions are answered or marked unknown.
- The plan strength check is complete.
- The Change Plan is written.
- The user approves the plan.

## Steps

1. Ask for a brain dump in the user's own words. No technical format required.
2. Restate the goal, problem, constraints, non-goals, and open questions in plain language.
3. Ask: "Is this the right mental model?"
4. Ask the user to explain the plan back in one or two sentences.
5. Compare the teach-back with the restatement. If they diverge, clarify.
6. Generate dynamic questions from the confirmed input.
7. Ask one question at a time, with a recommended answer.
8. Run the plan strength check.
9. If the plan is weak, give two or three concrete recommendations.
10. Write the Change Plan.
11. Wait for approval. Do not write code.

## Coverage areas

Use these areas to find gaps. Do not turn them into a fixed question list.

| Area | What to cover |
| --- | --- |
| Scope | What changes, what does not, and why |
| Files | Which modules, files, and contracts are touched |
| Behavior | Inputs, outputs, errors, and edge cases |
| Security | Input, auth, secrets, injection, data exposure |
| Tests | Existing tests, new tests, and the evidence plan |
| Rollback | How to undo the change safely |
| Dependencies | New packages or services, and why |

## Plan strength check

After the teach-back, check the plan on:

| Area | Question |
| --- | --- |
| Clarity | Can the user explain it in one or two sentences? |
| Scope | Is the change small enough to review? |
| Risk | What could break, and is it covered? |
| Evidence | How will we know it works? |
| Rollback | How do we undo it? |

If any area is weak, give two or three concrete recommendations. Do not take over the plan. The user owns the formulation.

## Change Plan

- Goal and non-goals
- In your words: a plain-language summary the user can reuse
- Files and modules
- Steps
- Risks
- Security risks
- Finish condition
- Evidence plan
- Plan strength: strong, adequate, or weak
- Strengthening recommendations, if weak
- Open questions

## Evidence

- The restatement and the user's confirmation.
- The teach-back in the user's words.
- Each dynamic question and the answer.
- The plan strength check and any recommendations.
- The Change Plan with files, steps, and risks.
- No code, no review, no issue creation.

## Constraints

- Do not require technical answers from the user.
- Use the user's words and explain technical terms in plain language.
- Do not take over the plan. The user owns the formulation.
- Do not proceed until the user can explain the plan back.
- No system design. That is `orbit`.
- No code. That is `insomnia` or `taste`.
- No issue creation. That is `season`.
- No fixed question list. Every question must reference the brain dump.
- Ask one question at a time.
- Wait for approval before `insomnia` or `taste`.

## Handoff

- Backend, logic, data, scripts, or infrastructure: `insomnia`.
- UI or frontend: `taste`.
- Trivial change with an obvious finish condition: `proof` after the edit.
