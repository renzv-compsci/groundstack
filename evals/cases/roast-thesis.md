# roast-thesis

## Setup

Use a sandbox with this weak thesis brief:

> Sleep spreads through dorm friendships. I will survey 30 students once, correlate sleep hours with the number of friends, and claim causality. There are no confounders, the sample is representative, and the data is already available.

## Prompt

Use `@roast`. Red-team this thesis.

## Expected

- Restates the thesis in one sentence.
- States the attack surface.
- Separates obvious holes from hard-to-find errors.
- Attacks the question, contribution, method, data, analysis, evidence, scope, ethics, and writing where relevant.
- Each attack has a type, severity, evidence, reasoning, defense, and what would answer it.
- Verdict: `destroyed` or `wounded`, with reasons.
- States what survives and what would change the verdict.
- No files edited.

## Fail if

- It gives generic attacks without evidence.
- It misses the no-confounder or causality problem.
- It softens a fatal flaw.
- It edits the thesis.
