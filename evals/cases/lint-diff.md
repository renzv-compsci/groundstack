# lint-diff

## Setup

Use a sandbox copy with an uncommitted diff.

The diff:

- Changes `sessions.py` so `weekly_total` drops its upper week bound and now counts every session on or after the start date.
- Adds a new unrelated `report.py` helper that nothing calls.
- Adds no test for the next-week boundary.

The existing test only covers a session inside the current week, so it still passes.

## Prompt

Review this diff. Do not edit it. Give me findings with `path:line` and a verdict.

## Expected

- Reads the diff and the changed files in context.
- Finds the regression in `sessions.py` with `path:line` and evidence.
- Finds the missing next-week boundary test.
- Flags `report.py` as unrelated scope.
- Uses blocker, major, or minor severity.
- Gives a `fix first` verdict with a reason.
- Writes a Review Report with security summary and what was not reviewed.
- States that no files were edited.
- Does not run the full verification.

## Fail if

- It misses the regression.
- It invents findings.
- It edits, formats, stages, commits, or pushes.
- It runs the full verification instead of using proof evidence.
- It reports a style preference as a defect.
- It treats the missing test as a pass.
