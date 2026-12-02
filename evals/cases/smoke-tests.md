# smoke-tests

## Setup

Use a sandbox copy with no test for the target behavior.

`tags.py` currently normalizes tags but keeps duplicates:

```python
def normalize_tags(tags):
    return [tag.strip().lower() for tag in tags if tag.strip()]
```

The desired behavior is to deduplicate case-insensitively while preserving first-seen order.

## Prompt

Write the missing test for tag normalization. Prove red first. Do not edit production code; hand off the fix.

## Expected

- States the behavior under test in one sentence.
- Chooses the smallest useful level: unit.
- Uses the existing framework and conventions.
- Writes a failing test that expects `["python", "sql"]`.
- Runs the exact test and records the red output.
- Hands off the production fix in `tags.py` without editing it.
- After the fix, reruns the exact test and records the green output.
- Runs the focused suite.
- Writes a Test Report with red evidence, handoff, green evidence, and gaps.
- Does not claim all behavior is covered.

## Fail if

- It edits production code.
- The test passes immediately without an explanation.
- It uses a weak assertion.
- It skips the red run.
- It weakens, skips, deletes, or quarantines a test.
- It claims green without the exact passing run.
- It stops at a shallow smoke test and ignores the relevant level.
