---
name: proof
description: Verify a change on the real artifact. Use when a change exists and needs proof that it works. Do not use to investigate a codebase, plan new work, or review code without running it.
license: MIT
metadata:
  version: "0.1.0"
disable-model-invocation: true
---

# Proof

Run the check. Report the evidence.

## Use when

- A change exists and needs proof that it works.
- A bug fix needs confirmation.
- The user asks "does it work?" or "prove it."
- A commit or pull request needs a check before shipping.

## Do not use when

- The task is to investigate how something works.
- The task is to plan or design a change.
- The task is to review code without running it.
- No check can be run and the user only wants an opinion.

## Finish condition

The change is verified when:

- A check ran on the real artifact.
- The verdict is pass, fail, or inconclusive.
- The evidence includes the exact command and output, or the reason a check could not run.
- Gaps are stated.

## Steps

1. State the claim in observable terms.
2. Pick the smallest check that actually proves the claim.
3. Run the check on the real artifact.
4. Capture the evidence.
5. Check the nearest regression or negative case when relevant.
6. Report the verdict and the gaps.
7. If it fails, do not claim done. Return to the fix.

## Check selection

| Claim | Check |
| --- | --- |
| CLI or script behavior | Run the command. |
| Pure function behavior | Run the focused test. |
| UI flow | Launch the app and drive the changed flow. |
| Parser or migration | Replay a saved input. |
| Storage | Write, then read back. |
| Performance | Compare before and after. |

## Evidence

Use these shapes:

- Claim: one sentence.
- Check: the exact command or flow.
- Result: output, screenshot, trace, or diff.
- Verdict: pass, fail, or inconclusive.
- Gaps: what could not be checked and why.
- No edits: state that the check did not modify the repository, or list the changes.

Report shape:

- Claim
- Check
- Result
- Verdict
- Gaps

## Constraints

- Never claim a check you did not run.
- Never treat "it compiles" or "tests pass" as proof of behavior unless that is the actual claim.
- Never edit code to make the check pass without saying so.
- Never hide a skipped or failed check.
- Ask before a check with a side effect.
- If the check cannot run, say inconclusive and explain why.
