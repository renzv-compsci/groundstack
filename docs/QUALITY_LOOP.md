# Quality loop

The quality loop runs after the build loop and before the final ship step.

```text
@lint -> @smoke -> @proof -> @lastpack
```

| Step | Skill | Output |
| --- | --- | --- |
| Review | `lint` | Review Report |
| Test | `smoke` | Test Report |
| Verify | `proof` | Pass, fail, or inconclusive |
| Ship | `lastpack` | Commit plan and PR draft, then side effects on approval |

Full chain when both loops apply:

```text
@groundstack -> @dose -> @insomnia or @taste -> @midnight -> @proof
-> @lint -> @smoke -> @proof -> @lastpack
```

`proof` appears twice because `smoke` changes the test suite. The first proof verifies the implementation. The second proof verifies the implementation plus the new tests.

## Boundaries

- `lint` reviews. It does not edit, format, test, verify, or ship.
- `smoke` writes tests. It does not fix production code.
- `proof` verifies the real artifact. It does not review the plan or write tests.
- `lastpack` packages the change. It does not review, test, debug, or merge.

If `smoke` proves a bug or missing behavior:

```text
@smoke -> @midnight or @insomnia -> @smoke -> @proof -> @lastpack
```

## Reports

- `lint` writes a Review Report with findings, a verdict, and what was not reviewed.
- `smoke` writes a Test Report with the behavior, level, red evidence, handoff, green evidence, and gaps.
- `lastpack` drafts a commit plan and a PR draft, then waits for approval.

## Red-green rule

- New behavior needs a failing test first.
- A bug fix needs a failing test that reproduces the bug first.
- Existing behavior may use a characterization test, with a note on why red was not possible.
- Green only counts after the exact failing test passes.
- Never weaken, skip, delete, or quarantine a test to get green.

## Commit grouping

`lastpack` groups by logical change, not by file.

- Batch similar changes by default.
- Split when the one-line summary, type, scope, audience, or revert boundary differs.
- A `docs/` update is usually one commit. `README.md`, `CHANGELOG.md`, or a doc with a different context gets its own commit.
- Generated files and lockfiles follow the change that caused them.

## Approval gates

- Commit plan approval creates local commits only.
- Push and PR approval is separate.
- Merge approval is separate again and is never automatic.
- CI or workflow changes need their own approval.
- No AI attribution is added.

## Rules

- All skills are explicit-only.
- The user stays the driver.
- `lint` is a full review, not a style check.
- `smoke` is the verb, not the test level.
- `lastpack` is the git packaging step, not a package publish.
- `proof` is the gate before `lastpack`.
- No fixed question lists.
