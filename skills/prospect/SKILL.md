---
name: prospect
description: Prospect a new project idea before building. Use for product, open-source, or ML research ideas after a Hotseat Report exists. Produces a sourced brief with prior art, market signals or data feasibility, risks, a decision scorecard, and a Project Seed. Do not use to build, plan implementation, or write code.
license: MIT
metadata:
  version: "1.0.0"
disable-model-invocation: true
---

# Prospect

Test the idea before the project exists.

## Use when

- A Hotseat Report exists and needs external evidence.
- The user has a new product, open-source, or research idea.
- The user wants to know whether something already exists.
- The user wants market, data, or feasibility evidence before building.
- The user wants a go, research-more, or drop decision.

## Do not use when

- The idea has not been challenged yet. Use `hotseat` first unless the user explicitly skips it.
- The idea is validated and the user wants to build.
- The user wants implementation planning.
- The user wants a summary of one paper or one repository.
- The user wants a code review, debugging, or verification.
- The user only wants encouragement or a quick opinion.

## Finish condition

The idea is prospected when:

- The idea is stated in one sentence.
- The lens is chosen: product/OSS, research/ML, or hybrid.
- The Prospect Agenda from `hotseat` is addressed or explicitly marked unresolved.
- Prior art is checked with sources, or marked unknown.
- Market signals or data feasibility are assessed.
- The decision scorecard is filled.
- The claim ledger is filled.
- The verdict follows the verdict rules.
- The Project Seed is written.
- The user explicitly confirms the brief.

## Steps

1. Restate the idea in one sentence.
2. Read the Hotseat Report. Use the Prospect Agenda.
3. Do not re-interview decisions already resolved in `hotseat`.
4. Choose the lens.
5. Search prior art:
   - Products, GitHub, communities, Product Hunt, issue threads.
   - Papers, benchmarks, datasets, papers-with-code, repositories.
   - Cite links and dates. Mark what you could not verify.
6. Apply the lens.
7. Red-team the idea.
8. Fill the claim ledger and the decision scorecard.
9. Write the Prospect Brief and Project Seed.
10. Apply the verdict rules.
11. Stop. Do not build. Ask before creating files.

## Lenses

| Lens | Questions |
| --- | --- |
| Product or OSS | Who has the pain? Where do they gather? What do they use now? Would they pay? What is the distribution channel? |
| Research or ML | What is the gap? What papers, benchmarks, and datasets exist? Is the data accessible? What is the baseline? What can you improve? |
| Hybrid | Which part is research and which part is product? What must be true for each? |

### Product or OSS

- Segment the users. Name who feels the pain, how often, and what it costs them today.
- Find where they gather: communities, forums, GitHub issues, Reddit, Discord, Hacker News, local groups.
- List current alternatives, including doing nothing.
- Look for willingness-to-pay signals: paid competitors, budgets, pre-sales, waitlists, hiring, manual workarounds.
- Size the market bottom-up. Show the math and assumptions. Never invent a number.
- Compare open source, dual license, sponsorship, hosted service, and consulting. Do not assume commercial is the goal.

### Research or ML

- Search papers, benchmarks, datasets, and open-source repositories.
- Name the baseline and the current best result.
- Check data availability, license, size, quality, access, cost, and who owns it.
- Identify who to contact for the data.
- Name the improvement axis: performance, cost, latency, robustness, domain, evaluation, or new data.
- Check ethics, privacy, and reproducibility.

## Red-team checks

Turn each check into a question only when it is specific to the evidence you found. Do not use a fixed question list.

- Fatal flaw: what kills it outright.
- Weakest assumption: what must be true.
- Cheapest test: the smallest experiment that could prove it wrong this week.
- Existing alternative: what people use now, including doing nothing.
- Why you, why now: the unfair advantage, if any.
- What would change my mind: the evidence that would flip the verdict.

## Decision scorecard

Use this as a forcing function, not a formula. Score each criterion from 0 to 2.

| Criterion | 0 | 1 | 2 |
| --- | --- | --- | --- |
| Problem severity | Nice to have | Painful but occasional | Painful and frequent |
| Existing alternatives | Good enough | Partial | Missing or broken |
| Access | No access to users or data | Partial access | Direct access |
| Feasibility | Beyond skills or time | Stretch | Within reach |
| Differentiation | Commodity | Some angle | Clear unfair advantage |

## Verdict rules

- Pursue: score 7 or more, no zero on Access or Feasibility, at least 2 primary sources, no fatal flaw.
- Research more: score 4 to 6, evidence gaps, or low confidence on a key claim.
- Drop: score 3 or less, a fatal flaw, or no access to users or data.
- Do not soften a drop verdict.

## Claim ledger

| Claim | Source | Date | Confidence | Fact or inference |
| --- | --- | --- | --- | --- |
| ... | ... | ... | high, medium, low | fact or inference |

- High confidence: primary source, current, directly verified.
- Medium confidence: secondary source or partial verification.
- Low confidence: inference or missing source.
- A low-confidence claim cannot support a pursue verdict.

## Source quality

| Source type | Score |
| --- | --- |
| Primary source: official docs, paper, repository, pricing page, dataset page | 2 |
| Secondary source: reputable analysis or news | 1 |
| Listicle or content farm | 0 |

- At least 2 primary sources for a pursue verdict.
- Date every source.
- Market and product sources within 12 months.
- Research must include the latest benchmark.
- No invented numbers. Show the math.

## Prospect Brief

- Idea
- Problem
- Prior art
- Market or data
- Feasibility
- Differentiation
- Risks
- Smallest next test
- Decision scorecard
- Claim ledger
- What would change my mind
- Recommendation: pursue, research more, or drop
- Handoff: carry this into `groundstack`

## Project Seed

- Working title
- One-sentence pitch
- Target user
- Problem
- First milestone
- Smallest next test
- Non-goals
- Open questions
- AGENTS.md seed: five bullets for the new project's `AGENTS.md`
- First issue: title and body
- Handoff: `groundstack` for code, `prospect` again for more evidence, or stop

## Evidence

- Every factual claim has a source link and date.
- Market size shows the math and assumptions.
- Data claims name the source, license, and access path.
- Papers and benchmarks have links.
- Unknowns are marked as unknown.
- Facts and hypotheses are separate.
- Prefer primary sources. Mark secondary sources. No listicles or content farms.

## Constraints

- Never invent market size, demand, papers, datasets, or contacts.
- Do not build, plan implementation, or write code.
- Do not re-interview decisions already resolved in `hotseat`.
- If a fact contradicts a `hotseat` assumption, mark it as a Hotseat correction.
- If web access is unavailable, use the source pack if provided.
- If no source pack exists, mark the brief incomplete and list the exact sources to check.
- Never mark a brief pass without sources.
- Keep the brief under 800 words unless depth is requested.
- Ask before creating files.
- For the Philippines or SEA, consider low ARPU, e-wallet payments, uneven connectivity, language diversity, and archipelago logistics.
