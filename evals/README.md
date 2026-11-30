# Evals

Evals are development fixtures for Groundstack. They are not installed into consuming projects and they are not defaults. They test the skills against real repositories and deterministic source packs so the skills stay generic.

## Cases

| Case | Skill | Repository | Check |
| --- | --- | --- | --- |
| `route-oops` | `host` | `oops` | Routes to `probe` and `proof` |
| `investigate-oops` | `probe` | `oops` | Read-only flow map |
| `verify-oops` | `proof` | `oops` | `npm test -- tests/chimeUtils.test.ts` |
| `verify-contagion` | `proof` | `us-ph-behavioral-contagion` | `uv run --no-project --with pytest --with datasketch python -m pytest tests/security/test_minhash_dedup.py -k empty` |
| `explicit-invocation` | All skills | Conversation | Confirms no auto-load and explicit load by ID |

## Discovery evals

Discovery evals use two layers:

1. **Fixture eval.** Uses the source packs in `fixtures/`. Deterministic and works without web access.
2. **Live eval.** Uses the web. Scores search coverage separately. If web access is unavailable, record inconclusive, never pass.

| Case | Skill | Type |
| --- | --- | --- |
| `readback-brain-dump` | `readback` | Conversation |
| `hotseat-idea` | `hotseat` | Conversation |
| `prospect-product` | `prospect` | Fixture and live |
| `prospect-research` | `prospect` | Fixture and live |
| `discovery-handoff` | `readback`, `hotseat`, `prospect` | End-to-end |

For `prospect`, Evidence means: claim ledger, source links and dates, source quality, confidence labels, and no invented facts.

## System design evals

System design evals chain the three skills on the study timer fixtures:

| Case | Skill | Type |
| --- | --- | --- |
| `orbit-system` | `orbit` | Fixture chain |
| `prune-design` | `prune` | Fixture chain |
| `season-issues` | `season` | Fixture chain |
| `season-approval` | `season` | Approval gate |

The fixture chain uses `fixtures/prospect-brief-study-timer.md` and `fixtures/project-seed-study-timer.md`.

## Running

1. Point OpenCode at the clone.
2. Open a fresh session in the test repository.
3. Run the prompt in the case file.
4. Score with `rubric.md`.
5. Record the result in `results/` (`phase-1c.md` for discovery evals, `phase-1d.md` for system design and invocation evals).
6. Fix and rerun if the score is below 8 of 10, any Evidence score is 0, or any gate fails.

## Rules

- Test repositories are read-only. Do not edit, commit, or vendor them.
- Use repo-relative paths in results. No absolute local paths.
- If a check cannot run, record inconclusive and explain why.
- Discovery fixture sources are dated snapshots. Do not treat them as live evidence.
- Live discovery evals must mark search coverage and mark inconclusive when web access is unavailable.
- System design evals enforce the specificity gate in `rubric.md`: every `hotseat`, `prune`, and `orbit` question must reference the user's input, a component, a number, or a named assumption.
