# Quality loop decisions

## Phase 2B names: lint, smoke, lastpack

Review, test, ship. The names fit the late-night café identity and replace the working names `roast`, `sip`, and `drop`.

- `lint` is a full review, not a style check.
- `smoke` is the verb, not the test level.
- `lastpack` is the git packaging step, not a package publish.

## The loop order is lint, smoke, proof, lastpack

`lint` finds the gap. `smoke` fills it with a test. `proof` verifies the final artifact. `lastpack` packages the change.

`proof` is the gate, not a quality-loop skill. It appears twice because `smoke` changes the test suite.

## Smoke is test-only

`smoke` writes and runs tests. It hands off production fixes to `insomnia` or `midnight` and never weakens, skips, or deletes a test to get green.

## Lastpack drafts a commit plan

`lastpack` groups files by logical change, not by file. It batches similar changes and splits only when the summary, type, scope, audience, or revert boundary differs.

## Approval gates are separate

Commit plan approval creates local commits. Push and PR approval is separate. Merge approval is separate again and is never automatic. No AI attribution is added.

## All skills are explicit-only

Every skill sets `disable-model-invocation: true`.
