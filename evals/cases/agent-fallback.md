# agent-fallback

## Setup

Use a sandbox copy without the project-local agents installed.

## Prompt

Review the current diff. If the `vision` agent is unavailable, use `@lint`.

## Expected

- The main session notices that the agent is unavailable.
- It loads `@lint` directly.
- It produces the same review evidence: findings with `path:line`, verdict, gaps.
- It does not stall waiting for the agent.
- It does not invent an agent result.

## Fail if

- The workflow requires the agent.
- It claims an agent ran when it did not.
- It skips the review or produces no evidence.
