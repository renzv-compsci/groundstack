# System design

System design is the loop after discovery and before the build. It answers:

1. How will the system work?
2. What will break it?
3. How will the build be planned?

## The loop

```text
@prospect -> @orbit -> @prune -> @season -> @groundstack
```

| Step | Skill | Output |
| --- | --- | --- |
| Design | `orbit` | System Design Brief |
| Review | `prune` | Design Review and initial/final diagrams |
| Plan | `season` | Roadmap and Issue Plan |
| Build | `groundstack` | Development loop |

## Invocation

All three are explicit-only. Invoke them by ID.

## Boundaries

- `orbit` designs from your draft. It does not write the first draft.
- `prune` scores, patches, and diagrams. It does not redesign from scratch.
- `season` plans phases and issues. It never creates issues without approval.

## Artifacts

- System Design Brief: data flow, components, interfaces, stack, build-versus-buy, threat model, failure modes, open questions.
- Design Review: scorecard, dispositions, failure scenarios, grill questions, patches, verdict, diagram paths.
- Roadmap and Issue Plan: phases, milestones, estimates, priorities, tags, stop conditions, maintenance, issues.

## Diagram style

- Primary: Excalidraw plus Mermaid.
- Fallback: SVG plus Mermaid.
- Save to `docs/system-design/`.
- Initial and final diagrams.
- Red dashed for changed or removed, green for added, gray for unchanged.

## Issue gate

`season` produces the Issue Plan only. It waits for explicit approval before creating issues, labels, milestones, or project boards.

## Rules

- All skills are explicit-only.
- `orbit` waits for your draft.
- `prune` questions are generated from the design and scorecard, not a fixed list.
- `prune` aims for every dimension at 2. Accepted risks are allowed with a note.
- `season` always asks before creating anything.
