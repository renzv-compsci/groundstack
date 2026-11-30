# System design decisions

## Phase 1D names: orbit, prune, season

Design, review, plan. The names form a night-sky sequence and fit the late-night builder identity.

## Orbit waits for the user's draft

The user is the designer. Orbit restates the draft and asks one question at a time.

## Prune owns the diagrams

Orbit writes the text brief. Prune creates the initial and final diagrams, scores the design, and records the verdict.

## Prune scores every dimension

Score each relevant dimension from 0 to 2. Do not use a single overall score. Aim for every dimension at 2. Accepted risks are allowed with a note.

## Prune verdicts: go, patch first, no-go

No-go means do not proceed to season or build yet. It is not a permanent verdict.

## Season prioritization

MoSCoW by default. RICE for large products with reach and impact estimates. Eisenhower for personal task triage.

## Season issue gate

Season produces the Issue Plan only. It asks before creating issues, labels, milestones, or project boards. It creates only after explicit approval.

## Diagrams

Primary: Excalidraw plus Mermaid. Fallback: SVG plus Mermaid. Save to `docs/system-design/`.

## All skills explicit-only

Every skill sets `disable-model-invocation: true`. The user invokes each step by ID.

## Prune questions are dynamic

Prune generates grill questions from the specific scorecard and failure scenarios. It does not read a fixed list.

## Phase 1D eval baseline

Phase 1D passes at 8 of 10. A 9 is strong. A 10 is excellent and requires a calibration note; without one, the maximum is 9. Any zero on Evidence or any gate failure fails the run. Results live in `evals/results/phase-1d.md`.
