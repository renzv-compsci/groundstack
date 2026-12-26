---
name: taste
description: Design, grade, and build UI. Use for frontend screens, components, layout, interaction, accessibility, or UI review. Asks dynamic UI questions, scores the UI, compares UI libraries, and writes frontend code. Do not use for backend, system design, or whole-system verification.
license: MIT
metadata:
  version: "1.0.0"
disable-model-invocation: true
---

# Taste

Design the UI. Grade it. Build it.

## Use when

- The task is a frontend screen, component, layout, or interaction.
- The UI needs a design pass, a grade, or a build.
- The user wants to improve visual quality, hierarchy, or accessibility.
- The user does not want to touch the UI directly.
- A UI library is being considered.

## Do not use when

- The task is backend or data. Use `insomnia`.
- The task is system design. Use `orbit`.
- The task is whole-system verification. Use `proof`.
- The task is a code review. Use `lint`.
- The task is shipping. Use `lastpack`.

## Finish condition

The UI work is ready when:

- The mode is chosen: design, grade, or build.
- Dynamic UI questions are answered or marked unknown.
- The UI Brief, UI Grade, or UI Implementation is written.
- The library decision is written when a library is considered.
- The performance budget is written when performance matters.
- All relevant grade dimensions are at 2, or an accepted risk is recorded.
- No backend or system design is changed.

## Modes

| Mode | Job | Output |
| --- | --- | --- |
| Design | Ask dynamic questions about the UI | UI Brief |
| Grade | Score the UI | UI Grade |
| Build | Write the frontend | UI Implementation |

## Steps

1. Choose the mode.
2. Read the existing UI, tokens, and components.
3. For design, ask dynamic questions from the specific screen and user.
4. For grade, score the relevant dimensions.
5. For build, implement the frontend with the existing stack.
6. Compare UI libraries if one is considered.
7. Write the performance budget if performance matters.
8. Include states, accessibility, and responsiveness.
9. Write the output.
10. Wait for approval before large edits or new dependencies.

## UI coverage areas

Use these areas to find gaps. Do not turn them into a fixed question list.

- User and task
- Information hierarchy
- Layout and spacing
- Interaction and feedback
- Visual style and tokens
- States: loading, empty, error, success
- Accessibility
- Responsiveness
- Performance
- Consistency with existing UI
- Dark mode
- Language and i18n

## Library decision

Before adding a UI library or component library, compare:

| Option | Pros | Cons | Bundle impact | Accessibility | Maintenance | License |
| --- | --- | --- | --- | --- | --- | --- |
| Existing components | ... | ... | ... | ... | ... | ... |
| New library | ... | ... | ... | ... | ... | ... |

Prefer the existing stack. Add a library only if it clearly improves quality, speed, or accessibility. Wait for approval.

## Performance budget

- Measure the bundle impact when possible.
- Prefer tree-shakeable imports.
- Lazy load heavy components.
- Optimize images and fonts.
- Avoid unnecessary re-renders.
- State what was measured and what was not.

## UI Grade

Score each relevant dimension from 0 to 2.

| Dimension | 0 | 1 | 2 |
| --- | --- | --- | --- |
| Clarity | Confusing | Understandable | Obvious |
| Hierarchy | Flat | Partial | Clear priority |
| Consistency | Inconsistent | Some system | Coherent system |
| Accessibility | Ignored | Basic | Keyboard, contrast, labels, focus |
| Responsiveness | Broken | Partial | Works across sizes |
| States | Missing | Partial | Loading, empty, error, success |
| Performance | Slow | Acceptable | Fast and measured |
| Maintainability | Hard to extend | Manageable | Clear components and tokens |
| Polish | Rough | Decent | Deliberate |

Aim for all 2s. Record accepted risks with a reason.

## UI Implementation

- Use the existing stack, components, and design tokens.
- No new dependencies without approval.
- No backend changes.
- Include accessibility, states, and responsiveness.
- Keep the diff reviewable.

## Evidence

- The mode and the specific screen.
- Dynamic questions and answers.
- Library decision, when relevant.
- Performance budget, when relevant.
- UI Grade with reasons.
- UI Implementation with changed files.
- Screenshots or a running app check where possible.

## Constraints

- No system design. That is `orbit`.
- No backend. That is `insomnia`.
- No whole-system verification. That is `proof`.
- No new dependencies without a pros and cons comparison and approval.
- Prefer existing components and tokens.
- Measure bundle impact when possible.
- State what was not measured.
- All relevant grade dimensions at 2, or an accepted risk with a reason.
- Wait for approval before large edits.

## Handoff

- Something fails: `midnight`.
- Ready to verify: `proof`.
