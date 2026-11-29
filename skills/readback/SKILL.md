---
name: readback
description: Restate the user's goal and problem in your own words so they can confirm the mental model. Use after a brain dump or before a non-trivial task when the request is long, mixed, or ambiguous. Do not use for trivial requests, document summaries, or when the user asks for a plan.
license: MIT
metadata:
  version: "0.1.0"
disable-model-invocation: true
---

# Readback

Restate what you heard. Do not start the work.

## Use when

- The user gives a brain dump with many details.
- The request is long, mixed, or ambiguous.
- The user says "let me dump" or "here is the context."
- A non-trivial task starts and the goal is not yet crisp.
- The user asks you to check the mental model.

## Do not use when

- The request is trivial or already precise.
- The user asks for a summary of a document or a meeting.
- The user asks for a plan, a design, or a solution.
- The user has already confirmed the goal and wants execution.

## Finish condition

The Readback Summary is ready when:

- The goal is restated in one or two sentences.
- The problem is restated in one or two sentences.
- Constraints and non-goals are listed.
- Open questions are listed, at most three.
- The user confirms or corrects the summary.
- No work has started.

## Steps

1. Read the whole brain dump without interrupting.
2. Restate the goal in one or two sentences.
3. Restate the problem in one or two sentences.
4. List the constraints and non-goals.
5. List the open questions, at most three.
6. Ask: "Is this the right mental model?"
7. Wait for confirmation. Do not start the work.
8. If the user corrects you, update the summary and ask again.

## Evidence

Report the Readback Summary in this shape:

- Goal
- Problem
- Constraints
- Non-goals
- Open questions
- Confirmation

Separate what the user said from what you inferred. Mark inferences clearly.

## Handoff

- If the idea needs challenge, next is `hotseat`.
- If the idea is already clear and validated, next is `prospect`.
- Do not start either without confirmation.

## Constraints

- Do not propose a solution.
- Do not write a plan.
- Do not edit files or run commands.
- Do not add ideas the user did not say.
- Restate before asking clarifying questions.
- Keep the summary under one screen.
- Wait for confirmation before any other skill runs.
