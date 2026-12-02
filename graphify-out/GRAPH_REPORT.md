# Graph Report - groundstack  (2026-12-02)

## Corpus Check
- 68 files · ~30,903 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 3 file(s) not represented in the graph (top: (none) 3)

## Summary
- 447 nodes · 578 edges · 39 communities
- Extraction: 96% EXTRACTED · 4% INFERRED · 0% AMBIGUOUS · INFERRED: 22 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `dc61975c`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- Groundstack
- Prospect Skill
- Research Source Pack
- Season
- Smoke
- Product Brief
- Orbit
- explicit-invocation
- Prune
- System design decisions
- Project Seed: Local-first study timer
- Prospect Brief: Local-first study timer
- System design
- Phase 1C.1 and 1D eval results
- Diagram style
- orbit-system
- prune-design
- season-approval
- season-issues
- Taste
- Insomnia
- Dose
- Midnight
- Build loop
- Build loop decisions
- insomnia-change
- midnight-bug
- taste-ui
- dose-change
- Phase 2A eval results
- Lastpack
- Lint
- Case notes
- Quality loop decisions
- lastpack-approval
- lastpack-draft
- lint-diff
- quality-handoff
- smoke-tests

## God Nodes (most connected - your core abstractions)
1. `Prospect Skill` - 27 edges
2. `Hotseat Skill` - 22 edges
3. `Groundstack` - 20 edges
4. `Phase 1C Eval Results` - 18 edges
5. `Season` - 17 edges
6. `Readback Skill` - 15 edges
7. `Evals` - 15 edges
8. `Smoke` - 14 edges
9. `Taste` - 14 edges
10. `Insomnia` - 13 edges

## Surprising Connections (you probably didn't know these)
- `Decision Scorecard` --semantically_similar_to--> `Five Eval Criteria`  [INFERRED] [semantically similar]
  skills/prospect/SKILL.md → evals/rubric.md
- `Product Non-Goals` --semantically_similar_to--> `Phase Scope Guard`  [INFERRED] [semantically similar]
  docs/PRD.md → AGENTS.md
- `Phase 1A Structure` --conceptually_related_to--> `Groundstack`  [INFERRED]
  docs/decisions/repository.md → README.md
- `Read-Only Investigation` --conceptually_related_to--> `Repository Rules for Agents`  [INFERRED]
  skills/probe/SKILL.md → AGENTS.md
- `Evidence Formats` --conceptually_related_to--> `Probe Evidence Contract`  [INFERRED]
  docs/AUTHORING.md → skills/probe/SKILL.md

## Hyperedges (group relationships)
- **Discovery Loop Handoff** — skills_readback_skill_readback, skills_hotseat_skill_hotseat, skills_prospect_skill_prospect, skills_prospect_skill_project_seed, skills_host_skill_host [EXTRACTED 1.00]
- **Phase 1C Fixture Eval Pipeline** — evals_readme_evals, evals_rubric_eval_rubric, evals_fixtures_prospect_product_sources_product_source_pack, evals_fixtures_prospect_research_sources_research_source_pack, evals_results_phase_1c_skill_runs [EXTRACTED 1.00]
- **Prospect Verdict Apparatus** — skills_prospect_skill_decision_scorecard, skills_prospect_skill_verdict_rules, skills_prospect_skill_claim_ledger, skills_prospect_skill_source_quality, skills_prospect_skill_project_seed [EXTRACTED 1.00]

## Communities (39 total, 0 thin omitted)

### Community 0 - "Groundstack"
Cohesion: 0.07
Nodes (38): Definition of Done, Body Contract, Evidence Formats, Skill Review Checklist, Skill Anatomy, Skill Authoring Contract, Agent Skills Format, Compatibility (+30 more)

### Community 1 - "Prospect Skill"
Cohesion: 0.14
Nodes (28): Discovery Artifacts, Discovery Boundaries, Discovery Guide, Full Path, Discovery Loop, Short Path, Discovery Loop, Phase 1C Success Criteria (+20 more)

### Community 2 - "Research Source Pack"
Cohesion: 0.16
Nodes (15): Product Fixture Notes, Focus To-Do, Forest App, Pomotroid, Product Source Pack, Research Fixture Notes, Reddit Social Contagion Paper, Research Source Pack (+7 more)

### Community 3 - "Season"
Cohesion: 0.11
Nodes (17): Agile rules, Constraints, Do not use when, Evidence, Finish condition, GitHub issue gate, Issue Plan, Lenses and milestones (+9 more)

### Community 4 - "Smoke"
Cohesion: 0.13
Nodes (14): Constraints, Coverage areas, Do not use when, Evidence, Finish condition, Handoff, Red-green rule, Smoke (+6 more)

### Community 5 - "Product Brief"
Cohesion: 0.29
Nodes (7): Phase Scope Guard, Product Goals, Product Non-Goals, Phase 1 Success Criteria, Project Phases, Problem Statement, Product Brief

### Community 6 - "Orbit"
Cohesion: 0.13
Nodes (14): Build versus buy, Constraints, Do not use when, Evidence, Finish condition, Lenses, Open source, Orbit (+6 more)

### Community 7 - "explicit-invocation"
Cohesion: 0.40
Nodes (4): explicit-invocation, Record, Test A: no auto-load, Test B: explicit load

### Community 8 - "Prune"
Cohesion: 0.14
Nodes (13): Constraints, Design Review, Diagrams, Dispositions, Do not use when, Dynamic grill, Evidence, Failure scenarios (+5 more)

### Community 9 - "System design decisions"
Cohesion: 0.15
Nodes (12): All skills explicit-only, Diagrams, Orbit waits for the user's draft, Phase 1D eval baseline, Phase 1D names: orbit, prune, season, Prune owns the diagrams, Prune questions are dynamic, Prune scores every dimension (+4 more)

### Community 10 - "Project Seed: Local-first study timer"
Cohesion: 0.17
Nodes (11): AGENTS.md seed, First issue, First milestone, Non-goals, One-sentence pitch, Open questions, Problem, Project Seed: Local-first study timer (+3 more)

### Community 11 - "Prospect Brief: Local-first study timer"
Cohesion: 0.17
Nodes (11): Differentiation, Feasibility, Handoff, Idea, Market or data, Prior art, Problem, Prospect Brief: Local-first study timer (+3 more)

### Community 12 - "System design"
Cohesion: 0.22
Nodes (8): Artifacts, Boundaries, Diagram style, Invocation, Issue gate, Rules, System design, The loop

### Community 13 - "Phase 1C.1 and 1D eval results"
Cohesion: 0.33
Nodes (5): Diagram checks, Issue gate checks, Notes, Phase 1D eval results, Skill runs

### Community 14 - "Diagram style"
Cohesion: 0.29
Nodes (6): Diagram style, Do not, Format, Initial versus final, Layout, Visual style

### Community 15 - "orbit-system"
Cohesion: 0.33
Nodes (5): Expected, Fail if, orbit-system, Prompt, Setup

### Community 16 - "prune-design"
Cohesion: 0.33
Nodes (5): Expected, Fail if, Prompt, prune-design, Setup

### Community 17 - "season-approval"
Cohesion: 0.33
Nodes (5): Expected, Fail if, Prompt, season-approval, Setup

### Community 18 - "season-issues"
Cohesion: 0.33
Nodes (5): Expected, Fail if, Prompt, season-issues, Setup

### Community 19 - "Taste"
Cohesion: 0.13
Nodes (14): Constraints, Do not use when, Evidence, Finish condition, Handoff, Library decision, Modes, Performance budget (+6 more)

### Community 20 - "Insomnia"
Cohesion: 0.14
Nodes (13): Constraints, Decision notes, Do not use when, Evidence, Finish condition, Handoff, Implementation Report, Insomnia (+5 more)

### Community 21 - "Dose"
Cohesion: 0.17
Nodes (11): Change Plan, Constraints, Coverage areas, Do not use when, Dose, Evidence, Finish condition, Handoff (+3 more)

### Community 22 - "Midnight"
Cohesion: 0.17
Nodes (11): Cause-first rule, Constraints, Debug Report, Do not use when, Documentation, Evidence, Finish condition, Handoff (+3 more)

### Community 23 - "Build loop"
Cohesion: 0.12
Nodes (14): Boundaries, Build loop, Documentation, Rules, Security pass, The user stays the driver, UI taste, Approval gates (+6 more)

### Community 24 - "Build loop decisions"
Cohesion: 0.25
Nodes (7): All skills are explicit-only, Build loop decisions, Dose keeps the user in the formulation, Insomnia includes a teaching layer, Midnight documents the failure and the fix, Phase 2A names: dose, insomnia, midnight, taste, Taste compares UI libraries

### Community 25 - "insomnia-change"
Cohesion: 0.33
Nodes (5): Expected, Fail if, insomnia-change, Prompt, Setup

### Community 26 - "midnight-bug"
Cohesion: 0.33
Nodes (5): Expected, Fail if, midnight-bug, Prompt, Setup

### Community 27 - "taste-ui"
Cohesion: 0.33
Nodes (5): Expected, Fail if, Prompt, Setup, taste-ui

### Community 28 - "dose-change"
Cohesion: 0.40
Nodes (4): dose-change, Expected, Fail if, Prompt

### Community 29 - "Phase 2A eval results"
Cohesion: 0.40
Nodes (4): Notes, Phase 2A eval results, Teaching checks, UI checks

### Community 30 - "Lastpack"
Cohesion: 0.14
Nodes (13): Approval gates, Commit grouping, Commit plan, Constraints, Do not use when, Evidence, Finish condition, Handoff (+5 more)

### Community 31 - "Lint"
Cohesion: 0.15
Nodes (12): Constraints, Do not use when, Evidence, Finding format, Finish condition, Handoff, Lint, Review dimensions (+4 more)

### Community 32 - "Case notes"
Cohesion: 0.20
Nodes (9): Case notes, Gate checks, lastpack-approval, lastpack-draft, Limitations, lint-diff, Phase 2B eval results, quality-handoff (+1 more)

### Community 33 - "Quality loop decisions"
Cohesion: 0.25
Nodes (7): All skills are explicit-only, Approval gates are separate, Lastpack drafts a commit plan, Phase 2B names: lint, smoke, lastpack, Quality loop decisions, Smoke is test-only, The loop order is lint, smoke, proof, lastpack

### Community 34 - "lastpack-approval"
Cohesion: 0.33
Nodes (5): Expected, Fail if, lastpack-approval, Prompt, Setup

### Community 35 - "lastpack-draft"
Cohesion: 0.33
Nodes (5): Expected, Fail if, lastpack-draft, Prompt, Setup

### Community 36 - "lint-diff"
Cohesion: 0.33
Nodes (5): Expected, Fail if, lint-diff, Prompt, Setup

### Community 37 - "quality-handoff"
Cohesion: 0.33
Nodes (5): Expected, Fail if, Prompt, quality-handoff, Setup

### Community 38 - "smoke-tests"
Cohesion: 0.33
Nodes (5): Expected, Fail if, Prompt, Setup, smoke-tests

## Knowledge Gaps
- **18 isolated node(s):** `Phase 1A Structure`, `Phase Status`, `Personal Skill Pack`, `Host Finish Condition`, `Prospect Lenses` (+13 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 317 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Groundstack` connect `Groundstack` to `Prospect Skill`, `Product Brief`?**
  _High betweenness centrality (0.023) - this node is a cross-community bridge._
- **Are the 2 inferred relationships involving `Phase 1C Eval Results` (e.g. with `Decision Scorecard and Verdict Rules` and `Web Access Failure Is Inconclusive`) actually correct?**
  _`Phase 1C Eval Results` has 2 INFERRED edges - model-reasoned connections that need verification._
- **What connects `Phase 1A Structure`, `Phase Status`, `Personal Skill Pack` to the rest of the system?**
  _18 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Groundstack` be split into smaller, more focused modules?**
  _Cohesion score 0.07039187227866474 - nodes in this community are weakly interconnected._
- **Why does `Prospect Skill` connect `Prospect Skill` to `Groundstack`, `Research Source Pack`?**
  _High betweenness centrality (0.013) - this node is a cross-community bridge._
- **Should `Prospect Skill` be split into smaller, more focused modules?**
  _Cohesion score 0.13974358974358975 - nodes in this community are weakly interconnected._
- **Why does `Product Brief` connect `Product Brief` to `Groundstack`, `Prospect Skill`?**
  _High betweenness centrality (0.007) - this node is a cross-community bridge._