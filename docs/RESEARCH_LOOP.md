# Research loop

The research loop turns an approved research direction into a viable thesis, attacks it, sharpens the question, designs the smallest experiment, plans data access, and reads or replicates a paper.

## Loop

```text
Creation:
@thesis -> @roast -> @thesis

Research:
@lens -> @drag -> @source -> @paper

Final attack:
@roast -> @thesis
```

Full chain:

```text
@readback -> @hotseat -> @prospect -> @thesis -> @roast -> @thesis
-> @lens -> @drag -> @source -> @paper -> @roast
```

Paper-first entry:

```text
@paper -> @thesis -> @roast -> @thesis -> @lens -> @drag -> @source
```

Short paths:

```text
@thesis -> @roast -> @thesis
@lens -> @drag
@source -> @paper
```

## Outputs

| Skill | Output |
| --- | --- |
| `thesis` | Viability Report, Thesis Brief, Section Draft, Review Notes |
| `roast` | Red Team Report, Improvement Plan |
| `lens` | Research Frame |
| `drag` | Pilot Plan |
| `source` | Data Plan |
| `paper` | Paper Brief, Replication Plan, Replication Report |

## Boundaries

- `readback` aligns the brain dump. `thesis` starts after discovery approval.
- `prospect` asks whether the opportunity is worth pursuing.
- `thesis` asks whether the research project is viable and starts the creation.
- `roast` attacks the thesis and plans the repair. It does not edit.
- `lens` turns the direction into a testable question.
- `drag` designs the smallest experiment.
- `source` plans data sources, access, license, privacy, and provenance.
- `paper` reads and replicates an existing paper.
- `hotseat` attacks an idea before the project exists.
- `lint` reviews code. `roast` reviews research argument and evidence.
- `season` plans a software build. `thesis` plans a research paper.

## Gates

| Gate | Skill | Pass when |
| --- | --- | --- |
| Viability | `thesis` | The scorecard has no fatal flaw and the verdict is not softened. |
| Testability | `lens` | The question is falsifiable, observable, bounded, and has a baseline and decision rule. |
| Smallest experiment | `drag` | The design tests one claim and has success, fail, stop, cost, and a runnable procedure. |
| Data readiness | `source` | The source, license, access, privacy, quality, and provenance are known. |
| Replication | `paper` | The claims, code, data, environment, run evidence, and deviations are recorded. |
| Red team | `roast` | Obvious holes and hard-to-find errors are separated, evidenced, and scored. |

No run, no replication claim. No source, no plan.

## Evidence rules

Every research claim needs a link, DOI, or dataset page, a date, and a label: fact, inference, or hypothesis. Unknowns stay unknown.

Data claims need a license, access path, contact when access is restricted, and privacy and retention notes.

Replication claims need exact commands, versions, seeds, outputs, deviations, and a verdict.

## User control

`thesis` is not autonomous. It drafts one section at a time, after a user teach-back and outline approval. `roast` is read-only. `source` never downloads or purchases data without approval. `paper` never runs a replication without approval.

## Rules

- All skills are explicit-only.
- Questions are dynamic and specific. No fixed lists.
- No invented sources, datasets, licenses, contacts, or results.
- If web access is unavailable, use a fixture or mark the work incomplete.
- `paper` and `source` state when a check cannot run.
