---
name: paper
description: Read a paper, plan a replication, and run it only with approval. Use after source or when the user wants to understand and reproduce a paper. Produces a Paper Brief, Replication Plan, or Replication Report. Do not use to write a paper, invent results, claim replication without running, or replace proof for code.
license: MIT
metadata:
  version: "0.1.0"
disable-model-invocation: true
---

# Paper

Read the paper. Plan the replication. Run only with approval. Report what actually happened.

`paper` reads and reproduces a paper. It does not write one.

## Use when

- The user wants to understand a paper.
- The user wants to replicate a paper's result.
- The user needs a Paper Brief, Replication Plan, or Replication Report.
- A Pilot Plan or Data Plan needs prior work checked.
- The user wants to know whether a claim is reproducible.

## Do not use when

- The user wants a general literature review. Use `prospect` for prior art.
- The user wants to write a paper. Use `thesis`.
- The user wants code review or verification. Use `lint` or `proof`.
- The user wants to design a new experiment. Use `drag`.
- The user wants data access. Use `source`.
- The user wants to claim replication from reading alone.

## Finish condition

The paper work is ready when:

- The mode is chosen: read, plan, or run.
- The citation, DOI, or link is recorded.
- Claims, method, data, and results are extracted.
- Assumptions and limitations are stated.
- Replication feasibility is checked.
- A Replication Plan is written for the targeted claims.
- A run happens only with explicit approval.
- Exact commands and outputs are recorded for a run.
- Deviations from the paper are stated.
- The verdict is matched, partial, failed, or inconclusive.
- No replication claim is made without a run.
- The user confirms the output.

## Modes

| Mode | Job | Output |
| --- | --- | --- |
| Read | Extract claims, method, data, and results | Paper Brief |
| Plan | Design the replication | Replication Plan |
| Run | Execute and compare | Replication Report |

## Steps

1. Choose the mode.
2. Read the paper and record the citation.
3. Extract the claims, method, data, results, assumptions, and limitations.
4. Check code, data, environment, and compute availability.
5. For plan, define the targeted claims and replication steps.
6. For plan, define success, fail, and stop criteria.
7. For run, ask for explicit approval before downloading, installing, or running.
8. Run the replication in a sandbox or approved environment.
9. Record exact commands, versions, seeds, and outputs.
10. Compare the results to the paper.
11. State deviations and gaps.
12. Give the verdict.
13. Write the output.
14. Wait for confirmation.

## Paper Brief

- Citation, DOI, or link
- Problem
- Claims
- Method
- Data
- Results
- Assumptions
- Limitations
- Replication feasibility
- What to read next

## Replication Plan

- Claims to replicate
- Code and data availability
- Environment and dependencies
- Steps
- Success and fail criteria
- Planned deviations
- Cost
- Risks
- What will not be replicated

## Replication Report

- What ran
- Exact commands and versions
- Results versus the paper
- Deviations
- Verdict: matched, partial, failed, or inconclusive
- What was not run
- What to read next

## Replication gate

| Check | Pass when |
| --- | --- |
| Claims | Each targeted claim is mapped to a test or result. |
| Code | Code is available, or the reimplementation is specified. |
| Data | Data is available, or the substitute is specified. |
| Environment | Versions, hardware, seeds, and settings are recorded. |
| Cost | Time, money, and compute are stated. |
| Run | There is actual command and output evidence. |
| Deviations | Every difference from the paper is stated. |
| Verdict | The result is matched, partial, failed, or inconclusive. |

No run, no replication claim.

## Evidence

- The citation.
- The claims table.
- The method and data.
- The results.
- The Replication Plan or Report.
- Exact commands and outputs for a run.
- The deviations.
- The verdict.
- What was not run.
- No invented results or claims.

## Constraints

- Never claim replication without running the replication.
- Never invent paper claims, code, data, or results.
- Reading is not replication.
- Running requires explicit approval because it may download, install, or consume compute.
- Use a sandbox or approved environment.
- Record deviations. Do not hide them.
- If code, data, or compute is unavailable, mark the plan incomplete or the report inconclusive.
- Do not write the paper.
- Do not generalize beyond the claims tested.
- Do not use `proof` as a substitute. `proof` verifies code; `paper` verifies a replication.
- No fixed question list. Every question must reference the paper, a claim, a number, or a named assumption.
- Ask one dynamic question at a time when planning.
- Wait for confirmation.

## Handoff

- New question: `lens`.
- New thesis: `thesis`.
- Red-team the current thesis with new evidence: `roast`.
- Replication experiment needs design: `drag`.
- Data access missing: `source`.
- Code review: `lint`.
- Code verification: `proof`.
