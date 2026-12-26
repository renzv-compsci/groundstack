---
name: orbit
description: Design the system foundation from the user's draft before building. Use after prospect for open-source, paid product, or ML research projects. Produces a full System Design Brief with data flow, components, interfaces, stack, build-versus-buy, threat model, and open questions. Do not use to score the design, create diagrams, plan issues, or write code.
license: MIT
metadata:
  version: "1.0.0"
disable-model-invocation: true
---

# Orbit

Design the system from the user's draft. Do not write the draft for them.

## Use when

- A Prospect Brief and Project Seed exist.
- The project is open source, a paid product, or ML research.
- The user has an initial design draft or can explain the system.
- The user needs to define data flow, components, interfaces, stack, or user benefit.
- The design must be reviewed before planning the build.

## Do not use when

- The idea has not been validated. Use `prospect` first.
- The user wants a design review or score. Use `prune`.
- The user wants diagrams. `prune` owns them.
- The user wants phases, estimates, or issues. Use `season`.
- The user wants code.

## Finish condition

The System Design Brief is ready when:

- The user's initial draft is restated.
- The goal and non-goals are stated.
- The lens is chosen.
- The data flow is explicit from source to feedback.
- Components and responsibilities are named.
- Interfaces and contracts are defined.
- The tech stack and rationale are stated.
- The user or researcher benefit is concrete.
- Deployment, observability, security, and privacy are addressed.
- Build-versus-buy and the threat model are included where relevant.
- Failure modes and open questions are listed.
- The user confirms the brief.

## Steps

1. Read the Prospect Brief and Project Seed. If either is missing, run `prospect` first or ask for the brief.
2. Ask the user for their initial design draft. Do not generate it for them.
3. Restate the draft in one sentence.
4. Choose the lens.
5. Ask one question at a time to fill gaps. Generate each question from the draft and the previous answer.
6. Write the full System Design Brief.
7. Hand off to `prune` for scoring and diagrams.
8. Wait for confirmation. Do not score, diagram, plan issues, or code.

## Lenses

| Lens | Focus |
| --- | --- |
| Open source | Contributors, license, governance, maintenance, distribution, community |
| Paid product | Buyer, pricing, onboarding, support, retention, unit economics |
| Research or ML | Data, labels, training, evaluation, reproducibility, compute |
| Hybrid | Which part is research, which part is product, which part is open source |

### Open source

- Contributors and incentives
- License and governance
- Maintenance and ownership
- Distribution and installation
- Support burden

### Paid product

- Buyer and willingness to pay
- Pricing model
- Onboarding
- Support and retention
- Unit economics

### Research or ML

- Data, labels, and splits
- Training and evaluation loop
- Baseline
- Reproducibility
- Compute and storage

Use the lens coverage to find gaps. Generate the actual question from the user's draft.

## System Design Brief

- Goal and non-goals
- Users or researchers and the benefit
- Constraints
- Data flow
- Components and responsibilities
- Interfaces and contracts
- Tech stack and rationale
- Build versus buy
- Threat model
- Deployment and runtime
- Observability
- Security and privacy
- Failure modes
- Open questions
- Decisions and alternatives

## Build versus buy

| Component | Build | Buy | Open source | Cost | Control | Time | Lock-in | Recommendation |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |

Use this for auth, payments, hosting, storage, queues, annotation tools, and other major components.

## Threat model

| Asset | Actor | Entry point | Risk | Mitigation |
| --- | --- | --- | --- | --- |

Keep it lightweight. It is a decision aid, not a full audit.

## Evidence

- Data flow as a numbered sequence.
- Components with responsibilities.
- Interfaces with inputs, outputs, and errors.
- Stack choices with reasons.
- Build-versus-buy and threat model where relevant.
- User or researcher benefit with a concrete example.
- Open questions marked as unknown.
- No invented constraints or requirements.

## Constraints

- Do not write the first draft. The user is the designer.
- One design, not three.
- Name trade-offs explicitly.
- Do not write code.
- Do not score the design. That is `prune`.
- Do not create diagrams. That is `prune`.
- Do not plan issues. That is `season`.
- Ask one design question at a time.
- No fixed question list. Every question must be specific to this draft.
- For open source, include license and governance.
- For paid, include pricing and support.
- For research, include data and evaluation.
- Wait for confirmation before `prune`.
