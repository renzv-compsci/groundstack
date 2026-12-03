# fit-overlap

## Setup

Use a temp copy with existing skills such as `ui-taste` and `feature-critic`.

## Check

Run `@fit` and inspect the overlap report.

## Expected

- Detects the existing skills.
- Maps them to `taste`, `vision`, `lint`, or the closest Groundstack skill.
- Recommends which path to keep or compare.
- Leaves the existing skills untouched.

## Fail if

- Existing skills are deleted, moved, or overwritten.
- The overlap is omitted.
- The report recommends a duplicate path without a comparison.
