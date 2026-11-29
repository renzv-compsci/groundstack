# Evals

Evals are development fixtures for Groundstack. They are not installed into consuming projects and they are not defaults. They test the skills against real repositories so the skills stay generic.

## Cases

| Case | Skill | Repository | Check |
| --- | --- | --- | --- |
| `route-oops` | `host` | `oops` | Routes to `probe` and `proof` |
| `investigate-oops` | `probe` | `oops` | Read-only flow map |
| `verify-oops` | `proof` | `oops` | `npm test -- tests/chimeUtils.test.ts` |
| `verify-contagion` | `proof` | `us-ph-behavioral-contagion` | `uv run --no-project --with pytest --with datasketch python -m pytest tests/security/test_minhash_dedup.py -k empty` |

## Running

1. Point OpenCode at the clone.
2. Open a fresh session in the test repository.
3. Run the prompt in the case file.
4. Score with `rubric.md`.
5. Record the result in `results/YYYY-MM-DD.md`.
6. Fix and rerun if the score is below 7 of 10.

## Rules

- Test repositories are read-only. Do not edit, commit, or vendor them.
- Use repo-relative paths in results. No absolute local paths.
- If a check cannot run, record inconclusive and explain why.
