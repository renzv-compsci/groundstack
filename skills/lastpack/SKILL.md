---
name: lastpack
description: Draft the final commits and pull request, then create them only with explicit approval. Use after proof when the change is reviewed, tested, and verified. Groups related files into coherent commits and produces commit messages, PR title and body, evidence, risks, and rollback. Do not use to review, test, debug, implement, or publish a package.
license: MIT
metadata:
  version: "1.0.0"
disable-model-invocation: true
---

# Lastpack

Pack the last change into coherent commits. Draft the PR. Wait for approval.

`lastpack` is the final git packaging step. It does not publish a package.

## Use when

- The change is reviewed, tested, and verified.
- The user wants a commit plan or PR draft.
- The user wants to ship on approval.
- The working tree contains a known set of files.

## Do not use when

- The change is not verified. Use `proof`.
- The diff is not reviewed. Use `lint`.
- Tests are missing or red. Use `smoke`.
- The task is to implement or debug. Use `insomnia`, `taste`, or `midnight`.
- The user has not approved the draft.
- The user wants to merge without review or verification.
- The user wants to publish a package.

## Finish condition

The change is shipped when:

- The Change Plan, Review Report, Test Report, and proof evidence are read.
- Pre-flight checks are clean, or the exceptions are stated.
- The commit plan is drafted with one or more coherent commits.
- Each commit has a message, a file list, and a reason for its grouping.
- No commit is a per-file default, and no commit bundles unrelated changes.
- The PR title and body are drafted.
- Evidence, risks, rollback, and open questions are included.
- The user approved the exact commit plan.
- The commits are created only after that approval.
- The user approved the exact push and PR.
- The push and PR are created only after that approval.
- The PR URL and CI status are reported.
- No merge happened.
- No AI attribution was added.

## Steps

1. Read the Change Plan, Review Report, Test Report, and proof evidence.
2. Run pre-flight and show the result.
3. Confirm the diff matches the approved scope.
4. Draft the commit plan: group the files into coherent commits.
5. Draft the PR title and body.
6. Ask for approval of the exact commit plan.
7. On explicit approval, create the commits in order. Stage only the files for each approved group.
8. Show `git log --oneline` and `git show --stat` for each commit.
9. Ask for separate approval to push and open the PR.
10. On explicit approval, push the branch and create the PR.
11. Report the PR URL and CI status.
12. Stop. Do not merge.

## Commit grouping

Group by logical change, not by file. The default is the smallest number of coherent commits, not one commit per file.

| Pattern | Use when | Example |
| --- | --- | --- |
| Batch | The files share one intent, type, scope, and review context | Update every page in `docs/` for one feature |
| Split | The files need different one-line summaries, audiences, or revert boundaries | `README.md` and `docs/QUALITY_LOOP.md` |
| Keep together | A generated file, lockfile, or schema change belongs to the change that caused it | `package.json` and `package-lock.json` |
| Split by type | The work mixes feature, fix, test, docs, or chore changes | Behavior change and formatting cleanup |
| Split by boundary | The changes have unrelated concerns, even in the same folder | An auth fix and a UI copy edit in `src/` |

Rules:

- Start from the logical change, not the file list.
- Batch similar changes. Do not create a commit per file by default.
- Split when one sentence cannot describe the group without "and."
- Split when reverting the group would undo unrelated work.
- Split when the type or scope differs.
- Do not bundle unrelated changes to reduce the commit count.
- A `docs/` update is usually one `docs:` commit. `README.md`, `CHANGELOG.md`, or a doc with a different audience or context gets its own commit.
- Tests may stay with the behavior they prove, or become a separate `test:` commit when they stand alone.
- Generated files and lockfiles follow the change that caused them.
- Each commit should be coherent and revertible. If commits depend on each other, state the order.

## Commit plan

| # | Message | Files | Why this group |
| --- | --- | --- | --- |
| 1 | `docs: add quality loop guide` | `docs/QUALITY_LOOP.md`, `docs/decisions/quality-loop.md` | Same docs context |
| 2 | `docs: update readme for quality loop` | `README.md` | Different audience and context |
| 3 | `test: add timer regression cases` | `tests/chimeUtils.test.ts` | Same test context |

For each commit, draft:

```text
type(scope): summary

Why:
- ...

What:
- ...

Evidence:
- command -> result
- path:line

Risks:
- ...
```

Use the repository's existing types and scopes. If it has no convention, use Conventional Commits. Do not add AI attribution.

## Pre-flight

| Check | What to show |
| --- | --- |
| Scope | `git status --short` and `git diff --stat` |
| Commit grouping | No per-file default, no unrelated bundle, and each group has one reason |
| Whitespace | `git diff --check` is clean |
| Secrets | No keys, tokens, `.env` files, or local paths in the diff |
| Evidence | Review is ready, tests are green, and proof is pass |
| Branch | Current branch, base branch, and remote |
| Hooks | Hooks pass; no bypass without approval |
| Unrelated changes | None, or listed and excluded |

If a check fails, stop and report it. Do not hide it in the draft.

## PR draft

Use the repository's PR template if one exists. If not, use:

```markdown
## Summary
## What changed
## Why
## Evidence
## Risks and rollback
## Screenshots or recordings
## Open questions
```

Include the commit list, the proof verdict, the test commands, and the files that changed. Do not claim a check that did not run.

## Approval gates

| Gate | Approval | Side effect |
| --- | --- | --- |
| Draft and commit plan | None | None |
| Commit plan | Explicit | Local commits, exactly as approved |
| Push and PR | Separate explicit | Remote branch and pull request |
| Merge | Separate explicit | Never automatic |
| CI or workflow changes | Separate explicit | Workflow files |

Commit plan approval is not push approval. Push and PR approval is not merge approval. If approval is ambiguous, stop and ask.

## Evidence

- The pre-flight result.
- The commit plan and the approval record.
- The commit hashes and `git show --stat` for each commit.
- The commit order if the commits depend on each other.
- The PR URL after creation.
- The proof evidence referenced.
- What was not shipped or merged.

## Constraints

- Draft first. Create only with explicit approval.
- Never commit, push, open a PR, or merge without the matching approval.
- Commit plan approval is not push approval. Push and PR approval is not merge approval.
- Stage only the approved files for each commit.
- Do not default to one commit per file.
- Batch similar changes. Split when the one-line summary, type, scope, or revert boundary differs.
- Do not bundle unrelated changes.
- A `docs/` update is usually one commit. `README.md`, `CHANGELOG.md`, or a doc with a different context gets its own commit.
- Generated files and lockfiles follow the change that caused them.
- If the commit plan changes after approval, stop and ask for approval again.
- Do not include unrelated changes, secrets, local paths, or generated files without approval.
- Do not add AI attribution.
- Do not use `--no-verify` without approval.
- Do not force-push published history.
- Do not change CI or workflows without approval.
- Use the existing PR template. Do not create one without approval.
- If hooks fail, stop and report.
- If the branch is behind, ask before rebasing or merging.
- Do not claim a check that did not run.
- Stop after the PR. Do not merge.
- This skill creates commits and a PR. It does not publish a package.
- Ask for approval of the exact commit plan, not a generic "should I ship?" question.

## Handoff

- Review missing: `lint`.
- Tests missing or red: `smoke`.
- Verification missing: `proof`.
- Merge: the user only.
