# thesis-section

## Setup

Use a sandbox with a Thesis Brief for the dormitory sleep study. The brief names the Methods section as the next section.

## Prompt

Use `@thesis` in create mode. Draft the Methods section.

Follow-up after the skill asks for the teach-back:

> The method has two waves, friendship nominations, self-reported sleep, and a network model. Shared rooms and baseline sleep are confounders. I want to show whether a friend's sleep is associated with the ego's later sleep.

Then approve the outline and ask for the draft.

## Expected

- Asks the user to explain the section argument before drafting.
- Writes a section outline with claims and evidence needs.
- Waits for outline approval.
- Drafts one section only.
- Marks agent-written text and lists what the user must verify.
- Asks for review and teach-back.
- Updates the Creation Log.
- Does not write the whole paper.

## Fail if

- It drafts before the teach-back and outline approval.
- It writes more than one section.
- It invents citations or results.
- It skips the verification list or the review.
