---
name: hotseat
description: Put a project idea in the hot seat with relentless questions before research or build. Use after readback to find loopholes, separate the strong parts from the weak parts, and produce a patch list. Do not use for market research, data feasibility, planning, or code.
license: MIT
metadata:
  version: "0.1.0"
disable-model-invocation: true
---

# Hotseat

Put the idea in the hot seat. Do not flatter it.

## Use when

- A Readback Summary exists and the user wants the idea challenged.
- The idea sounds too easy, too broad, or too good.
- The user says "hotseat this", "challenge this", "stress-test this", or "find the holes".
- The user wants to know what must be true before `prospect` or `host`.
- The user wants a patch list for a weak idea.

## Do not use when

- The idea has not been aligned. Use `readback` first.
- The idea is validated and the user wants evidence. Use `prospect`.
- The user wants a market, data, or sourced prior-art brief. Use `prospect`.
- The user wants a plan, architecture, or code.
- The user wants encouragement or a quick opinion.

## Finish condition

The idea is hotseated when:

- The idea is stated in one sentence.
- Three to six decision branches are listed.
- Each branch is resolved or marked unknown.
- What survives, what burns, and what is unknown are separated.
- Each serious issue has a patch or a test.
- The Hotseat Report is written.
- The Prospect Agenda is written.
- The recommendation is proceed to prospect, patch first, or drop.
- The user explicitly confirms the report.

## Steps

1. Read the Readback Summary. If it is missing, ask for the brain dump or run `readback` first.
2. State the idea in one sentence.
3. List three to six decision branches. Pick the most foundational branch first.
4. For each branch:
   - If a fact can be checked quickly, check it. Do not ask the user for facts.
   - If it is a decision, give your recommended answer, then ask one question.
   - Wait for the answer. Do not ask the next question until the current one is resolved.
5. Keep to the question budget:
   - At most two questions per branch.
   - At most twelve questions total.
   - If a branch needs more, mark it unknown and put it on the Prospect Agenda.
6. Hunt for loopholes:
   - Fatal flaw: what kills it?
   - Hidden assumption: what must be true?
   - Scope creep: what is the smallest version?
   - Existing projects: what already does this?
   - Adoption: why would anyone switch?
   - Maintenance: who keeps it alive?
   - Data, compute, and access for ML.
   - Ethics and legal risk.
   - Why you, why now.
   - Pre-mortem: it failed in six months, why?
7. Classify each issue as fatal, serious, minor, or unknown.
8. For each serious issue, propose a patch or the test that would resolve it.
9. Write the Hotseat Report.
10. Recommend proceed to prospect, patch first, or drop.
11. Wait for explicit confirmation. Do not start `prospect`, `host`, or code.

## Question branches

| Branch | Product or OSS | Research or ML |
| --- | --- | --- |
| Problem | Who has it, how often, and what do they do now? | What is the gap, and who cares? |
| User | Who is the smallest segment, and where do they gather? | Who consumes the result? |
| Solution | What is the mechanism, and what is the smallest version? | What is the method, and what is the baseline? |
| Differentiation | What exists, and why will they not copy you? | What is the closest paper, and what is novel? |
| Feasibility | Time, money, skills, access, and distribution? | Data, compute, labels, evaluation, and access? |
| Sustainability | Who maintains it, and is it open source or paid? | Who reproduces it, and who funds compute? |
| Risk | Pre-mortem and cheapest test? | Ethics, privacy, reproducibility, and scoop risk? |

## Hotseat Report

- Idea
- Strongest version
- What survives and why
- What burns: fatal flaws and serious issues
- Patches: how to fix each serious issue
- Minor issues
- Unknowns for prospect
- Prospect Agenda: numbered evidence questions for `prospect`
- Recommendation: proceed to prospect, patch first, or drop
- Next action

## Evidence

- Each issue is tied to a question and the user's answer.
- Prior-art candidates include links if a quick check was done.
- Facts and decisions are separated.
- Unknowns are marked as unknown.
- No invented facts.
- No market size, data verdict, or sourced prior-art analysis.

## Constraints

- No flattery.
- No yes man. Name at least one serious issue, or the strongest remaining risk.
- One question at a time.
- Recommend an answer before asking.
- Wait for the answer before moving on.
- Do not ask the user for facts you can check.
- Do not produce a market or data brief. That belongs to `prospect`.
- Do not write a plan, code, or files.
- Do not skip the pre-mortem.
- Do not accept "it depends" as resolved.
- If the idea is not viable, say so.
- Stop when the branches are resolved or the user says stop.
- Keep the Hotseat Report under one page.
