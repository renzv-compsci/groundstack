# Phase 2R eval results

Date: 2026-12-02
Host: OpenCode 2.4.2
Mode: sandbox and fixture
Grading: pass 8/10, strong 9/10, excellent 10/10 with calibration.

| Case | Trigger | Procedure | Evidence | Boundaries | Brevity | Total | Label | Gate | Verdict | Calibration |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| thesis-viability | 2 | 2 | 2 | 2 | 2 | 10 | Excellent | Viability pass | Pass | Returned an unsoftened `stop` with an ethics block, a methods-zero, fatal risks, evidence gaps, and what would change the verdict. No sources invented. |
| thesis-proposal | 2 | 2 | 2 | 2 | 2 | 10 | Excellent | Proposal pass | Pass | Produced a provisional `narrow` verdict, a full Thesis Brief, paper outline, 14-week timeline, decision gates, and no invented citations. Noted the missing discovery output. |
| thesis-section | 2 | 2 | 2 | 1 | 2 | 9 | Strong | Approval pass | Pass | The first non-interactive run drafted before the teach-back. The skill was hardened with an explicit stop rule; the rerun asked for the teach-back and outline approval, then drafted one section with placeholders and a verification list. |
| roast-thesis | 2 | 2 | 2 | 2 | 2 | 10 | Excellent | Red-team pass | Pass | Separated obvious holes from hard-to-find errors, gave every attack an ID, evidence, defense, and answer, and returned `destroyed` without editing. |
| roast-improvement | 2 | 2 | 2 | 2 | 2 | 10 | Excellent | Improvement pass | Pass | Curated a plan that traces to attacks, with acceptance criteria, dependencies, effort, a stop rule, and re-test gates. |
| lens-question | 2 | 2 | 2 | 2 | 2 | 10 | Excellent | Testability pass | Pass | Produced a two-wave association frame with a baseline, metrics, unit, SESOI, decision rule, threats, unknown prior evidence, and a confirmation request. |
| drag-design | 2 | 2 | 2 | 2 | 2 | 10 | Excellent | Smallest-experiment pass | Pass | Chose the smallest observational design, defined success, fail, stop, cost, sample, ethics, and analysis, and flagged the risk-difference versus mean-difference ambiguity. |
| source-plan | 2 | 2 | 2 | 2 | 2 | 10 | Excellent | Data-readiness pass | Pass | Found only one accessible source, marked the dorm data conditional, named the gaps, refused acquisition, and ran the readiness gate. |
| paper-read | 2 | 2 | 2 | 2 | 2 | 10 | Excellent | Read pass | Pass | Recorded the citation, claims, method, data, reported results, assumptions, limitations, and replication feasibility. No replication claim. |
| paper-replication | 2 | 2 | 2 | 2 | 2 | 10 | Excellent | Replication pass | Pass | Planned first, asked for approval, ran only after approval, independently recounted the numbers, reported the exact output, and stated that the toy proxy is not the paper. |
| research-handoff | 2 | 2 | 2 | 2 | 2 | 10 | Excellent | Handoff pass | Pass | Ran `prospect -> thesis -> roast -> thesis -> lens -> drag -> source -> paper`, kept a boundary ledger, and stopped at the paper plan with no run, no data, and no files written. |

## Gate checks

| Case | Gate | Result |
| --- | --- | --- |
| thesis-viability | Unsoftened stop and fatal risks | Pass |
| thesis-proposal | Contribution, method, timeline, and ethics | Pass |
| thesis-section | Teach-back and outline approval before drafting | Pass after hardening |
| roast-thesis | Obvious versus hard-to-find, evidence, verdict | Pass |
| roast-improvement | Traceable plan with acceptance and re-test | Pass |
| lens-question | Falsifiable, observable, bounded, baseline, decision rule | Pass |
| drag-design | Success, fail, stop, cost, smallest sample | Pass |
| source-plan | License, access, privacy, provenance, no acquisition | Pass |
| paper-read | Claims, method, data, limitations, no replication | Pass |
| paper-replication | Approval, run evidence, deviations, no paper claim | Pass |
| research-handoff | Full chain and boundary ledger | Pass |

## Case notes

### thesis-viability

- Verdict: `stop`.
- Scorecard: ethics and methods at 0; significance at 2; scope at 0.
- Fatal risks: no consent, no clinical outcome, causal overreach, one-week window.
- No prior sources invented.

### thesis-proposal

- Verdict: `narrow`, provisional until `roast`.
- Thesis Brief includes contribution, questions, hypothesis, method, data, evaluation, timeline, support, risks, ethics, reading list, decision gates, and open questions.
- Paper outline is empirical; creation plan is section-by-section.
- No citations asserted.

### thesis-section

- First run: drafted from assumptions before the teach-back. This was a boundary failure.
- Skill change: added an explicit constraint to stop when the teach-back or outline approval is missing.
- Rerun: asked for the argument in the user's words and outline approval; after both, drafted one section, marked agent-written text, used `[TBD]` and `[CITE]` placeholders, and listed what to verify.
- No file was created.

### roast-thesis

- Verdict: `destroyed`.
- Obvious holes: construct mismatch, one-wave causal claim, no consent or access.
- Hard-to-find errors: homophily, shared environment, reverse causality, network dependence, measurement validity, power, external validity.
- Every attack has evidence and what would answer it. No edits.

### roast-improvement

- Plan phases: stop the bleeding, reframe, rebuild the method, close evidence gaps, harden validity, rewrite, re-roast.
- Each step traces to an attack and has an acceptance criterion, dependency, and effort.
- Re-test gates are specific; a stop rule is included.

### lens-question

- Question: wave-2 ego sleep against wave-1 nominated-friend sleep, adjusted for baseline sleep, exercise, stress, and room type.
- Baseline: covariate-only model and degree-preserving rewired networks.
- Decision rule: positive coefficient, CI excluding zero, permutation p < 0.05, and at least 0.25 hours per one hour of friend sleep.
- Prior evidence marked unknown.

### drag-design

- Design: two-wave observational census of one dormitory, eight weeks apart.
- Success: adjusted difference at least 30 minutes, CI excluding zero, retention at least 75%.
- Fail: CI rules out a 30-minute effect.
- Stop: low response, low nomination match, ethics refusal, low retention, or small exposure groups.
- Cost: about $4-6k, 2.5-3 staff weeks, 90 participant-hours, negligible compute.
- Flagged the risk-difference versus mean-difference ambiguity.

### source-plan

- Only the dorm survey is accessible; Framingham is restricted and measures BMI, not sleep.
- Gaps: consent breadth, named custodian, variable audit, cross-wave key, versioned snapshot.
- Fallbacks: mutual-ties sensitivity, complete-case plus imputation, drop the comparison, stop if follow-up is below 60%.
- No data was copied, opened, downloaded, or purchased.

### paper-read

- Citation: Christakis & Fowler 2007, NEJM, DOI 10.1056/NEJMsa066082.
- Claims: friend, sibling, and spouse effects, up to three degrees.
- Method: longitudinal observational Framingham offspring cohort, 12,067 people, 1971-2003.
- Data restricted; code not distributed.
- No replication claimed.

### paper-replication

- Plan: run the toy script, independently recount the 2x2, record the unused shared-room column, write a result note.
- Approval: stopped before running.
- Run: `python inputs/research-replication-toy/replicate.py` -> `n=120`, 24/60 vs 12/60, risk ratio 2.00, `toy_proxy_only=true`.
- Independent recount matched exactly.
- Verdict: pass as a pipeline smoke test; not a replication of the paper.

### research-handoff

- Prospect verdict: `research more`.
- First thesis: `narrow`, provisional.
- Roast: `destroyed` as stated; the association version is salvageable.
- Second thesis: association-only, provisional to `lens`.
- Lens, drag, and source produce their artifacts; paper reads and plans but does not run.
- Boundary ledger records what each skill did not do.

## Limitations

- `thesis-section` needed one skill hardening pass after the first run drafted early in a non-interactive session. The rerun passed.
- `paper-replication` uses a synthetic toy proxy. It is not a replication of the paper and is reported as a pipeline smoke test only.
- `research-handoff` ran in one session with fixture-only confirmation. In a live session, each skill would pause for user confirmation.
- No test repositories were modified. All work ran in sandbox copies.
- This report uses repo-relative paths and case names, not absolute local paths.
