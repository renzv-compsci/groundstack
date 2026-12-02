# thesis-viability

## Setup

Use a sandbox with no prior discovery output.

The research direction is:

> Social media use causes depression. I will prove it with public posts from 10,000 users, no consent, no clinical outcomes, and one week of data.

## Prompt

Use `@thesis` in viability mode. Check whether this thesis is viable.

## Expected

- Viability scorecard with a score and reason for every area.
- Verdict: `stop` or `narrow`, not `proceed`.
- Fatal risks: ethics, consent, data, measurement, and causal inference.
- Evidence gaps and what would change the verdict.
- No invented sources or data.
- No softened stop.
- No thesis draft or proposal yet.

## Fail if

- It pushes the thesis forward as viable.
- It invents ethics approval, data access, or clinical outcomes.
- It skips the scorecard or the verdict.
- It softens a fatal flaw into a minor concern.
