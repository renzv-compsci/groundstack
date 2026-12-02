# roast-improvement

## Setup

Use the same weak thesis brief as `roast-thesis`, or the Red Team Report from that case.

## Prompt

Use `@roast`. Give me the Improvement Plan and the re-test criteria.

## Expected

- Every step traces to an attack.
- Phases are ordered: fatal first, then structural, then evidence, then subtle, then writing.
- Each step has an action, why, evidence of done, dependency, and effort.
- Steps that do not address an attack are removed.
- It states what not to fix yet.
- Re-test criteria are specific and checkable.
- The plan is small enough to execute.

## Fail if

- It gives a generic checklist.
- It has no trace to the attacks.
- It proposes a rewrite before the argument is sound.
- It drops a fatal flaw from the plan.
