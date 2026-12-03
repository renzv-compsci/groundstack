---
name: groundstack
description: Groundstack is the front-door router. Route a request to the right Groundstack skill. Use at the start of a non-trivial task when the next action is not obvious. Do not use for trivial questions, direct commands, or tasks where the user already named the skill.
license: MIT
metadata:
  version: "0.4.0"
disable-model-invocation: true
---

# Groundstack

Groundstack is the front-door router. Route the request. Do not do the work.

## Use when

- A task is non-trivial or the next action is not obvious.
- The request could be investigation or verification.
- The user has not named a skill.
- The task needs a finish condition before work starts.

## Do not use when

- The question is trivial or answerable in one step.
- The user already named a skill, such as `@probe` or `@proof`.
- The user gave a direct command with a clear finish condition.
- The task is only a status check or a request for information already in the conversation.

## Finish condition

The request is routed and ready to start when:

- The request is restated in one sentence.
- The task shape is classified.
- The finish condition is stated in observable terms.
- One primary skill is loaded, or the absence of a matching skill is stated.
- The evidence required is named.

## Steps

1. Restate the request in one sentence.
2. Classify the task shape with the routing table below.
3. If the user already named a skill, load it and skip classification.
4. State the finish condition before any work starts.
5. Load one primary skill.
6. Hand off. Do not perform the work yourself.
7. At the end, confirm that the loaded skill produced the evidence it promised.

## Routing table

| Request shape | Route |
| --- | --- |
| Plan a change | `dose` |
| Build a change | `insomnia` |
| Debug a failure | `midnight` |
| Design, grade, or build UI | `taste` |
| Review a diff | `lint` |
| Write or run tests | `smoke` |
| Draft or create a commit and pull request | `lastpack` |
| Check thesis viability, write a proposal, or draft a section | `thesis` |
| Red-team a thesis or research argument | `roast` |
| Frame a testable research question | `lens` |
| Design a research pilot | `drag` |
| Plan data access, license, or privacy | `source` |
| Read or replicate a paper | `paper` |
| Understand how something works | `probe` |
| Find the cause of a bug | `probe` |
| Locate the files a change will touch | `probe` |
| Map data flow, control flow, or state | `probe` |
| Prove a change works | `proof` |
| Confirm a fix holds | `proof` |
| Check a behavior on the real artifact | `proof` |
| Check the install health | `doctor` |
| Choose the smallest skill set for a repo | `fit` |
| Audit skill bloat | `fit` |

## Agent fallback

If the user names an agent, hand off to that agent. If the agent is unavailable, route to the matching skill:

| Agent | Fallback |
| --- | --- |
| `vision` | `lint` or `roast` |
| `guard` | `proof` |
| `style` | `taste` |
| `custodian` | `probe`, `lint`, `smoke`, or `proof` |

Do not require an agent for the workflow. The skill is the source of truth.

## Evidence

Report the routing decision in this shape:

| Field | Value |
| --- | --- |
| Request | One sentence |
| Route | The loaded skill ID, or no matching skill |
| Finish condition | Observable state |
| Evidence required | What the skill must show |

If no skill matches, say so explicitly. Do not invent a skill that is not installed.

## Constraints

- Do not edit files.
- Do not run the verification yourself.
- Do not load more than one primary skill.
- Do not skip the finish condition.
- Do not route a trivial task.
- Do not route to a skill that is not installed.
