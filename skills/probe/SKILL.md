---
name: probe
description: Investigate a codebase without changing it. Use when you need to understand how something works, find the cause of a bug, or locate the files a change will touch. Do not use to edit, fix, review a diff, or verify a change on the real artifact.
license: MIT
metadata:
  version: "1.0.0"
disable-model-invocation: true
---

# Probe

Investigate the codebase. Change nothing.

## Use when

- You need to understand how something works.
- You need to find the cause of a bug.
- You need to locate the files a change will touch.
- You need to map data flow, control flow, or state.
- You need to check existing behavior before changing it.

## Do not use when

- The task is to edit, fix, format, or delete code.
- The task is to review a diff.
- The task is to verify a change on the real artifact.
- The task is to plan a new feature.
- The answer is already in the request or a single file.

## Finish condition

The investigation is done when:

- The question is answered with `path:line` references.
- Facts, inferences, and unknowns are separated.
- The smallest relevant flow is described.
- No files were changed.

## Steps

1. Restate the question in one sentence.
2. Locate entry points with `rg`, `fd`, `git log`, and existing docs.
3. Read the smallest set of files that answers the question. Prefer symbols and call sites over whole-file dumps.
4. Trace the flow: input, transformation, output, storage, and errors.
5. Check tests, configs, and docs for intended behavior.
6. Report findings with `path:line` references.
7. Separate facts, inferences, and unknowns.
8. Stop. Do not propose a fix unless the user asks for one.

## Evidence

Use these shapes:

- Code claim: `path/to/file.ext:line` plus a short quote or paraphrase.
- Command claim: the exact command and its result.
- Flow: a short numbered sequence, three to seven steps.
- Unknown: what could not be checked and why.
- No edits: state that no files were changed. If the host supports it, run `git status --short` before and after.

Report shape:

- Question
- Findings
- Flow
- Facts
- Inferences
- Unknowns

## Constraints

- Never edit, write, format, or delete.
- Never run a destructive command.
- Ask before running the app or a command with side effects.
- Do not present a hypothesis as a fact.
- Do not propose a fix unless the user asks.
- Keep the report compact. No whole-file dumps.
- Prefer `rg` over `grep`, `fd` over `find`, `bat` for reading, and `delta` for diffs. Fall back when a tool is unavailable.
