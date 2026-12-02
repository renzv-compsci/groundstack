---
name: thesis
description: Check whether a research project or thesis is viable, then create the proposal, paper outline, and section drafts with the user in control. Use after prospect or readback when a research direction is approved. Produces a Viability Report, Thesis Brief, Section Draft, or Review Notes. Do not use to validate an unapproved idea, read or replicate an existing paper, design a pilot, plan data access, or write the whole thesis autonomously.
license: MIT
metadata:
  version: "0.1.0"
disable-model-invocation: true
---

# Thesis

Check the research. Build the proposal. Draft with the user, not for the user.

`thesis` creates a new research project or paper. `paper` reads and replicates an existing one.

The user owns the thesis. The skill asks, outlines, drafts, and checks. It does not replace the user's voice.

## Use when

- The discovery loop approved a research direction.
- A `readback` or `prospect` output exists and the user wants to turn it into a research project.
- The user needs a viability check for a thesis or paper.
- The user needs a research proposal, paper outline, or creation plan.
- The user wants to draft one section with help and review.
- The user wants to review an existing draft for argument and evidence.

## Do not use when

- The idea is still unvalidated. Use `prospect`.
- The user wants only a testable question. Use `lens`.
- The user wants only a pilot. Use `lens` and `drag`.
- The user wants data access. Use `source`.
- The user wants to read or replicate an existing paper. Use `paper`.
- The user wants code or a software build.
- The user wants the whole thesis written autonomously.

## Finish condition

The thesis work is ready when:

- The mode is chosen: viability, proposal, create, or review.
- The discovery output or research brief is read.
- The viability scorecard is filled.
- The verdict is proceed, narrow, research more, or stop.
- If the verdict is proceed or narrow, the Thesis Brief is written.
- The paper outline is written.
- The creation plan is written.
- For create, the current section outline is approved.
- For create, the user explained the section argument in their own words.
- For create, the draft is written and the user reviewed it.
- No citation, data, or result is invented.
- No submission or file creation happened without approval.
- The user confirms the output.

A proceed verdict is provisional until `roast` attacks the thesis.

## Modes

| Mode | Job | Output |
| --- | --- | --- |
| Viability | Check whether the research or thesis is viable | Viability Report |
| Proposal | Write the proposal and paper outline | Thesis Brief |
| Create | Draft one section at a time | Section Draft |
| Review | Check argument, evidence, and flow | Review Notes |

## Steps

1. Read the discovery output: `readback`, `hotseat`, and `prospect`. If one is missing, say so.
2. Choose the mode.
3. For viability, fill the scorecard and give a verdict.
4. For proposal, write the Thesis Brief and paper outline.
5. For create, choose the next section and ask the user to explain its argument in two or three sentences.
6. If the user cannot explain it, outline the argument and ask again.
7. Write the section outline with claims and evidence needs.
8. Wait for approval of the outline.
9. Draft the section.
10. Mark agent-written text and list what the user must verify.
11. Ask the user to review and explain the section back.
12. Revise only after feedback.
13. Update the Creation Log.
14. Hand off to `roast` before deeper research.
15. Hand off to `lens`, `drag`, `source`, or `paper` when specific research work is needed.
16. Stop. Do not submit or publish.

## Viability scorecard

| Area | 0 | 1 | 2 |
| --- | --- | --- | --- |
| Significance | No clear problem | Real but narrow | Important and timely |
| Novelty | Already solved | Incremental | Clear contribution |
| Feasibility | Beyond skills or time | Stretch | Within reach |
| Data | No access | Partial access | Direct access |
| Methods | Not defined | Plausible | Clear and testable |
| Scope | Too broad | Needs narrowing | Fits the time and format |
| Ethics | Blocked | Needs review | Clear |
| Writing | No argument | Partial outline | Clear paper structure |

## Verdict rules

- Proceed: no zero on Feasibility, Data, or Ethics; Significance and Novelty at least 1; Scope at least 1.
- Narrow: strong significance or novelty, but the scope is too broad or the methods are too heavy.
- Research more: evidence, data, or prior-work gaps.
- Stop: a fatal flaw, no contribution, no access, or an ethics block.
- Do not soften a stop.

## Viability Report

- Research direction
- Scorecard
- Verdict
- Fatal risks
- Evidence gaps
- What would change the verdict
- Next action

## Thesis Brief

- Working title
- Problem and significance
- Contribution
- Research questions
- Hypothesis
- Related work
- Method
- Data
- Evaluation
- Timeline and milestones
- Support: advisor, collaborators, access
- Risks and fallbacks
- Ethics
- Paper outline
- Reading list
- Decision gates
- Open questions

## Paper outline

- Title
- Abstract
- Introduction
- Related work
- Method
- Data
- Results
- Discussion
- Limitations
- Conclusion
- References

Adapt the sections to the paper type: empirical, systems, review, or theoretical.

## Creation plan

- Section order
- Purpose
- Claims
- Evidence needed
- Word budget
- Dependencies
- Approval gate
- Status

## Section draft

- Section
- Purpose
- Argument in the user's words
- Claims and evidence
- Draft
- What the user must verify
- Open questions
- Approval

## Review Notes

- Argument
- Evidence
- Flow
- Gaps
- Contradictions
- Next action

## Evidence

- The discovery output or research brief.
- The viability score with reasons.
- The Thesis Brief.
- The paper outline.
- The creation plan.
- The section draft and the user's approval.
- The Creation Log.
- Sources with links and dates.
- No invented citations, data, or results.

## Constraints

- Not autonomous. Never write the whole thesis in one pass.
- Never draft a section without an approved outline and a user teach-back.
- If the user cannot provide a teach-back or approve the outline, stop and report the missing approval. Do not draft from assumptions.
- Never submit, upload, publish, email, or create files without explicit approval.
- Never invent citations, data, results, or prior work.
- Never claim viability without evidence.
- If the verdict is stop, stop. Do not soften it.
- If `prospect` says drop, do not start unless the user explicitly overrides and records why.
- If `prospect` says research more, mark the evidence gaps in the Viability Report.
- A proceed verdict is provisional until `roast` attacks the thesis.
- The user owns the thesis question and argument. Do not replace the user's voice.
- Mark agent-written text and require user review.
- No unreviewed ghostwriting.
- No fixed question list. Every question must reference the user's input, a section, a claim, or a named assumption.
- Ask one question at a time.
- Keep the user able to explain the thesis and each section.
- No code, build planning, or paper replication. Hand off.
- If the user cannot explain the section, stop and clarify before drafting.

## Handoff

- Red-team the thesis: `roast`.
- Testable question: `lens`.
- Pilot design: `drag`.
- Data access: `source`.
- Existing paper reading or replication: `paper`.
- Opportunity unvalidated: `prospect`.
- Software artifact: `season` or `groundstack`.
- Submission: the user only.
