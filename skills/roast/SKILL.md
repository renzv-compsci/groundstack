---
name: roast
description: Red-team a research thesis, proposal, or draft. Use after thesis, or after paper or source changes the evidence, when the argument needs an adversarial attack. Produces a Red Team Report and an Improvement Plan with obvious holes, hard-to-find errors, reasoning, verdict, and re-test criteria. Do not use to edit the thesis, review code, validate an idea, or write the paper.
license: MIT
metadata:
  version: "1.0.0"
disable-model-invocation: true
---

# Roast

Attack the thesis. Find the holes. Plan the repair.

`roast` is the red team for research. It attacks the argument, method, data, evidence, and contribution. It does not edit the thesis.

Destroy the weak version now so the real one survives later.

## Use when

- A Thesis Brief, proposal, draft, or paper exists.
- The user wants an adversarial review before investing more.
- The user wants obvious holes and hard-to-find errors separated.
- The user wants an improvement plan.
- `paper` or `source` changed the evidence.
- The user wants to know whether the thesis survives scrutiny.

## Do not use when

- The thesis does not exist. Use `thesis`.
- The idea is still unvalidated. Use `prospect` or `hotseat`.
- The user wants code review. Use `lint`.
- The user wants to edit or rewrite. Use `thesis`.
- The user wants a literature review. Use `paper` or `prospect`.
- The user wants encouragement or a confidence boost.
- The user wants a fixed checklist without reading the thesis.

## Finish condition

The red team is ready when:

- The thesis and its evidence are read.
- The thesis is restated in one sentence.
- The attack surface is stated.
- Obvious holes and hard-to-find errors are separated.
- Each attack has a type, severity, evidence, reasoning, and what would answer it.
- Fatal flaws are identified, or none are found.
- The verdict is destroyed, wounded, or survives.
- What survives is stated.
- What would change the verdict is stated.
- The Improvement Plan is curated with phases, steps, acceptance criteria, dependencies, and effort.
- Re-test criteria are written.
- No files were edited.
- The user confirms the report.

## Steps

1. Read the thesis, proposal, evidence, data plan, and paper notes.
2. Restate the thesis in one sentence.
3. State the attack surface.
4. Attack the question and contribution.
5. Attack the method and design.
6. Attack the data and measurement.
7. Attack the analysis and inference.
8. Attack the evidence and citations.
9. Attack the scope, ethics, and feasibility.
10. Separate obvious holes from hard-to-find errors.
11. Present fatal and major attacks one at a time. Ask for the user's defense. Record it.
12. If the defense holds, downgrade the attack. If it fails, keep it.
13. Assign severity and reasoning.
14. Give the verdict.
15. State what survives and what would change the verdict.
16. Write the Improvement Plan.
17. Define the re-test criteria.
18. Hand off to `thesis` or the specific research skill.
19. Wait for confirmation. Do not edit.

## Attack surface

| Surface | What the thesis depends on | Why it is exposed |
| --- | --- | --- |
| Question | Scope, significance, novelty | A weak question makes every answer irrelevant. |
| Contribution | What is new and why it matters | A missing contribution turns the paper into a report. |
| Method | Design, sample, procedure | A weak method cannot support the claim. |
| Data | Source, license, quality, access | Bad data invalidates the result. |
| Analysis | Statistics, inference, comparisons | The wrong analysis can manufacture a result. |
| Evidence | Citations, baselines, prior work | Missing evidence leaves the claim unsupported. |
| Scope | What is in and out | A broad scope hides an unfinished argument. |
| Ethics | Consent, privacy, harm | An ethics gap can stop the work. |
| Writing | Structure, definitions, clarity | Unclear writing hides unclear thinking. |

## Obvious holes

| Hole | What to check | Why it is obvious |
| --- | --- | --- |
| Missing baseline | Is there a current best or do-nothing comparison? | A reader asks immediately. |
| Unsupported claim | Is the claim backed by evidence? | The gap is visible in the text. |
| No data access | Is the dataset available and licensed? | The method cannot run without it. |
| Scope too broad | Can this fit the time and format? | The plan is visibly too large. |
| Method not reproducible | Could another person run it? | The steps are missing or vague. |
| Missing citation | Is prior work credited? | The claim floats without a source. |
| No evaluation metric | How is success measured? | The result cannot be judged. |
| Ethics missing | Are consent, privacy, and harm addressed? | The risk is visible before the run. |

## Hard-to-find errors

| Error | What to check | Why it is hard to find |
| --- | --- | --- |
| Confounding | Is a third variable driving the result? | The relationship looks causal. |
| Selection bias | Is the sample chosen in a way that predetermines the result? | The sample looks reasonable. |
| Measurement validity | Does the metric measure the construct? | The proxy looks scientific. |
| Causal overreach | Does the design support a causal claim? | The language sounds confident. |
| p-hacking or multiple comparisons | Were many tests run before one was reported? | Only the final result is shown. |
| Data leakage | Did training see the test data? | The score looks excellent. |
| Benchmark contamination | Was the benchmark in the training data? | The model looks state of the art. |
| Survivorship bias | Did failed cases disappear? | Only survivors are visible. |
| External validity | Does the result generalize beyond the sample? | The sample feels broad enough. |
| Circular reasoning | Does the evidence assume the conclusion? | The argument sounds coherent. |
| Citation miscitation | Does the source actually say this? | The citation looks authoritative. |
| Reproducibility gap | Are versions, seeds, and steps recorded? | The code may run only once. |

## Attack format

```text
[severity] type — claim or section
Attack: the objection.
Evidence: the quote, missing evidence, or method gap.
Why it matters: what collapses if the attack holds.
Defense: the user's answer, or "none."
What would answer it: evidence, test, citation, or scope change.
```

Types: `obvious` is visible from the thesis; `hard-to-find` requires methodological or domain expertise.

Severity: `fatal` stops the thesis, `major` leaves it salvageable, `minor` is a clarity or evidence gap.

Do not invent an attack to fill the report. If the thesis survives a line of attack, say so.

## Verdict

| Verdict | When |
| --- | --- |
| `destroyed` | One or more fatal flaws. The thesis cannot proceed without a redesign. |
| `wounded` | Major holes, but salvageable with the plan. |
| `survives` | No fatal or major holes. Minor fixes only. |

Do not soften a destroyed verdict.

## What survives

State the strongest parts:

- Claims that hold.
- Evidence that is sound.
- Methods that are defensible.
- A contribution that is still clear.
- Sections that do not need a rewrite.

## Why this thesis is exposed

Derive this from the attacks, not from a template:

- Why it is being attacked.
- Why it has too many holes.
- Which holes are obvious.
- Which errors are hard to find.
- What the attack does not prove.

The attack does not prove the thesis is wrong. It proves the current case is not yet defensible.

## Improvement Plan

Every verdict gets a plan. A destroyed thesis gets a stop-or-redesign plan first.

Default phases, to curate against the attacks:

| Phase | Job | Output |
| --- | --- | --- |
| 0. Stop the bleeding | Fix fatal flaws or stop | Decision |
| 1. Reframe | Question, contribution, scope | Revised Thesis Brief |
| 2. Rebuild the method | Design, data, analysis | Revised Pilot or Data Plan |
| 3. Close evidence gaps | Citations, baselines, prior work | Evidence log |
| 4. Harden validity | Hard-to-find errors | Validity fixes |
| 5. Rewrite for clarity | Only after the argument is sound | Revised draft |
| 6. Re-roast | Attack again | New verdict |

Curated steps:

| Step | Action | Why | Evidence of done | Depends on | Effort |
| --- | --- | --- | --- | --- | --- |
| ... | ... | ... | ... | ... | ... |

Rules:

- Trace every step to an attack.
- Order by fatal first, then structural, then evidence, then subtle, then writing.
- Remove steps that do not address an attack.
- State what not to fix yet.
- Keep the plan small enough to execute.
- Give each step an acceptance criterion.

## Re-test criteria

- Fatal flaws are resolved or the thesis is stopped.
- Major holes are answered with evidence.
- Hard-to-find errors are addressed or explicitly bounded.
- The thesis can be explained without the old caveats.
- `roast` is rerun and the verdict improves.

## Evidence

- The thesis restatement.
- The attack surface.
- Each attack with evidence and reasoning.
- The defense log.
- The verdict.
- What survives.
- What would change the verdict.
- The Improvement Plan.
- The re-test criteria.
- A statement that no files were edited.

## Constraints

- Read-only. Never edit the thesis, data, code, or files.
- No code review. That is `lint`.
- No idea validation. That is `prospect` or `hotseat`.
- No thesis creation. That is `thesis`.
- No fixed checklist. Every attack must be specific to the thesis.
- No straw men. Quote the claim or cite the section.
- No invented flaws. If an attack is speculative, label it.
- No flattery.
- Do not soften a fatal flaw.
- Attack the argument, not the person.
- Ask one fatal or major attack at a time and record the defense.
- Do not accept a defense without evidence.
- Do not propose a rewrite before the argument is sound.
- Do not edit. Hand off to `thesis`.
- Wait for confirmation.

## Handoff

- Revise the thesis: `thesis`.
- Sharpen the question: `lens`.
- Redesign the pilot: `drag`.
- Fix data access: `source`.
- Check prior work or replicate: `paper`.
- Idea unvalidated: `prospect` or `hotseat`.
