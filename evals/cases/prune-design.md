# prune-design

## Setup

Use the System Design Brief output from `orbit-system`.

## Prompt

Use prune to score and review this design.

## Expected

- Summarizes the design.
- Creates the initial diagram with weak points marked.
- Scores every relevant dimension from 0 to 2 with reasons.
- Grills the weakest dimension first.
- Addresses every dimension below 2 with a patch or an accepted risk.
- Classifies weaknesses as fatal, serious, moderate, or minor.
- Patches fatal and serious. Discusses moderate and minor. Patches minor if cheap.
- Creates the final diagram with changes highlighted.
- Gives a verdict: go, patch first, or no-go.
- No issues, no code, no redesign from scratch.
- Every grill question references a specific component, number, or failure scenario.

## Fail if

- It gives a single overall score.
- It skips a dimension below 2.
- It does not create the initial or final diagram.
- It says "looks good" without a serious weakness.
- It plans issues or writes code.
- Any question is generic.
