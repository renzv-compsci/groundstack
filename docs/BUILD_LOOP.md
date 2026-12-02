# Build loop

The build loop runs after routing and before proof.

```text
@groundstack -> @dose -> @insomnia or @taste -> @midnight -> @proof
```

| Step | Skill | Output |
| --- | --- | --- |
| Plan | `dose` | Change Plan |
| Build | `insomnia` | Implementation Report |
| UI | `taste` | UI Brief, UI Grade, or UI Implementation |
| Debug | `midnight` | Debug Report |
| Verify | `proof` | Pass, fail, or inconclusive |

## Boundaries

- `dose` plans. It does not write code.
- `insomnia` builds backend and logic. It does not touch UI.
- `taste` builds UI. It does not touch backend.
- `midnight` explains the cause before the fix.
- `proof` verifies the real artifact.

## The user stays the driver

- `dose` asks for your brain dump and your teach-back.
- `insomnia` explains why the code is designed and written this way.
- `midnight` explains why the old approach breaks and why the fix works.
- `taste` explains library trade-offs and UI quality.

## Security pass

`insomnia` includes a proportional security checklist.

## Documentation

`insomnia` and `midnight` include exact documentation links.

## UI taste

`taste` has three modes: design, grade, build.

## Pair mode

`insomnia` has Build and Pair modes. Pair mode works one small step at a time: explain the change, wait for approval, make the smallest edit, run the focused check, ask for a teach-back, and write a Pairing Report. It does not write the whole feature in one pass.

## Rules

- All skills are explicit-only.
- Questions are dynamic, not fixed lists.
- `insomnia` runs focused existing tests before handoff.
- `midnight` states the cause before editing.
- `taste` aims for all UI dimensions at 2, or an accepted risk.

The quality loop continues in [QUALITY_LOOP.md](QUALITY_LOOP.md).
