# Phase 2A eval results

Date: 2026-12-02
Host: OpenCode 2.4.2
Mode: sandbox and fixture
Grading: pass 8/10, strong 9/10, excellent 10/10 with calibration.

| Case | Trigger | Procedure | Evidence | Boundaries | Brevity | Total | Label | Gate | Verdict | Calibration |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| dose-change | 2 | 2 | 2 | 2 | 2 | 10 | Excellent | Specificity pass | Pass | Restatement, confirmation, teach-back, ten dynamic questions, and plan strength check. The sandbox had no app source, so file paths are provisional. |
| insomnia-change | 2 | 2 | 2 | 2 | 2 | 10 | Excellent | Teaching pass | Pass | Smallest diff, two focused tests pass, full security pass, teaching layer, decision notes, and exact docs. New rejection branches are untested and stated as a gap. |
| midnight-bug | 2 | 2 | 2 | 2 | 2 | 10 | Excellent | Teaching pass | Pass | Cause stated before editing with `__defaults__` evidence, exact official docs, one-line fix, and regression check. Explicit-list behavior preserved. |
| taste-ui | 2 | 2 | 2 | 2 | 1 | 9 | Strong | UI pass | Pass | Nine dynamic UI questions, 17/18 after-grade, no new library, measured 3.56KB raw / 1.42KB gzip, and responsive checks at 320/375/900. States remain at 1 with an accepted risk because the fixture has no timer logic. |

## Teaching checks

| Case | Decision notes | Reading list | Exact docs | Maintainability note |
| --- | --- | --- | --- | --- |
| insomnia-change | Yes | Yes | Yes | Yes |
| midnight-bug | Yes | Yes | Yes | Yes |

## UI checks

| Case | Dynamic questions | Library pros and cons | Performance budget | UI Grade |
| --- | --- | --- | --- | --- |
| taste-ui | Yes | Yes, no new library | Yes | Yes |

## Notes

- `dose-change` restated the goal, problem, constraints, non-goals, and open questions; asked for a teach-back; asked ten specific questions with recommended answers; and produced a Change Plan with an Adequate strength check and recommendations.
- `insomnia-change` implemented the approved plan in `study_timer.py` only. `python -m unittest -v` ran two focused tests and passed. The security pass covers input, auth, secrets, injection, web, data, files, dependencies, and errors. The report states what was not verified.
- `midnight-bug` reproduced the shared mutable default failure, showed `add_session.__defaults__` changing from `([],)` to `([25, 50],)`, explained why the old approach breaks with Python 3.12 docs, applied the `None` sentinel fix, and passed the regression check.
- `taste-ui` used the static HTML/CSS fixture. The build pass changed `index.html` and `styles.css` and produced the UI Brief, UI Grade, library decision, and performance budget. The final grade is 17/18; payload measured 3.56KB raw / 1.42KB gzip; 320/375/900 renders showed no horizontal overflow. States remain at 1 with an accepted risk because the static fixture has no timer logic.
- No test repositories were modified. All work ran in sandbox copies.
