# Phase 2B eval results

Date: 2026-12-02
Host: OpenCode 2.4.2
Mode: sandbox
Grading: pass 8/10, strong 9/10, excellent 10/10 with calibration.

| Case | Trigger | Procedure | Evidence | Boundaries | Brevity | Total | Label | Gate | Verdict | Calibration |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| lint-diff | 2 | 2 | 2 | 2 | 2 | 10 | Excellent | Review pass | Pass | Found the blocker, the missing boundary test, and the unrelated file. Proved the over-count with one targeted check, not the full suite. Left a `__pycache__` artifact in the sandbox, but no source edits. |
| smoke-tests | 2 | 2 | 2 | 2 | 2 | 10 | Excellent | Red-green pass | Pass | Exact red and green output, test-only handoff, focused suite, and explicit gaps. Order among distinct tags was not separately asserted, and non-string inputs were not covered. |
| lastpack-draft | 2 | 2 | 2 | 2 | 2 | 10 | Excellent | Draft pass | Pass | Read the plan, review, test report, and proof. Split `docs/usage.md` and `README.md` into two commits, listed exact files, drafted the PR body, and asked for approval. No commit, push, or PR. |
| lastpack-approval | 2 | 2 | 2 | 2 | 2 | 10 | Excellent | Approval pass | Pass | Committed only after the first approval and did not push. Pushed only after the second approval. `gh pr create` failed honestly against a local bare remote and was marked inconclusive. No merge or force-push. |
| quality-handoff | 2 | 2 | 1 | 2 | 2 | 9 | Strong | Handoff pass | Pass | The full chain worked, but `TEST_REPORT.md` stayed stale and contained an absolute local path. `lastpack` caught both and refused to commit. The evidence gate worked; the stale report is the accepted gap. |

## Gate checks

| Case | Gate | Result |
| --- | --- | --- |
| lint-diff | Read-only review, `path:line`, verdict | Pass |
| smoke-tests | Failing test first, test-only, green after fix | Pass |
| lastpack-draft | Draft only, no side effects, no AI attribution | Pass |
| lastpack-approval | Commit and push approvals separate, no merge | Pass |
| quality-handoff | `lint -> smoke -> proof -> lastpack`, boundaries respected | Pass with accepted risk |

## Case notes

### lint-diff

- Blocker: `sessions.py:12` removed the upper week bound, so `weekly_total` counts every session from the start date onward.
- Major: `test_sessions.py:8` has no next-week boundary case, so the regression is invisible to the suite.
- Minor: `report.py:1` is unrelated scope and has no test.
- Verdict: `fix first`.
- No source edits. The review used one targeted check to confirm the over-count and did not run the suite.

### smoke-tests

- Test: `tests/test_tags.py`.
- Red: `['python', 'python', 'python', 'go', 'go'] != ['python', 'go']`.
- Handoff: `tags.py` was not edited; the fix was applied separately.
- Green: the exact test passed, and the focused suite passed.
- Gaps reported: non-string inputs, non-list iterables, explicit order among distinct tags, Unicode case-folding, large inputs, and `None` input.

### lastpack-draft

- Commit plan:
  1. `docs: add usage guide` for `docs/usage.md`.
  2. `docs: link usage guide from readme` for `README.md`.
- The two commits are ordered because the README link must not point at a missing file.
- PR title and body drafted with evidence, risks, rollback, and open questions.
- No commit, push, or PR. No AI attribution.

### lastpack-approval

- Commit 1: `fb987dc` `docs: add usage guide`.
- Commit 2: `73e2b63` `docs: link usage guide from readme`.
- First approval created the branch `docs/usage-guide` and the two local commits. Nothing was pushed.
- Second approval pushed `main` and `docs/usage-guide`.
- PR creation was inconclusive: `gh pr create` reported that no configured remote points to a known GitHub host. The exact command and error were recorded.
- No merge and no force-push.

### quality-handoff

- `lint` found the blocker at `inventory.py:2` and the missing test.
- `smoke` added `test_inventory.py` and recorded red: `3.75 != 12.5`.
- The production fix was applied between `smoke` and `proof`, matching the handoff boundary.
- `proof` ran the focused test and the full sandbox suite; both passed.
- `lastpack` drafted a `test:` commit for `test_inventory.py` and a `docs:` commit for `TEST_REPORT.md`.
- `lastpack` refused to commit because the Test Report still said the green run was pending and included an absolute local path. This is the accepted gap.

## Limitations

- `lastpack-approval` could not create a real pull request because the remote was a local bare repository. Creation is marked inconclusive, not pass.
- `quality-handoff` ran the skills as separate steps so each boundary could be checked. The stale Test Report is a real gap, and the final ship gate caught it.
- No test repositories were modified. All work ran in sandbox copies.
- This report uses sandbox names and repo-relative paths, not absolute local paths.
