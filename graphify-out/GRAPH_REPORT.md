# Graph Report - groundstack  (2026-12-03)

## Corpus Check
- 108 files · ~48,681 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 4 file(s) not represented in the graph (top: (none) 3, .csv 1)

## Summary
- 748 nodes · 842 edges · 78 communities (73 shown, 5 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 22 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `3559c36e`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- Groundstack
- Prospect Skill
- Roast
- Season
- Smoke
- Thesis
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
- Case notes
- Paper
- Drag
- Lens
- Source
- Research loop
- Paper fixture: The Spread of Obesity in a Large Social Network over 32 Years
- replicate.py
- Research loop decisions
- drag-design
- lens-question
- paper-read
- paper-replication
- research-handoff
- roast-improvement
- roast-thesis
- source-plan
- thesis-proposal
- thesis-section
- thesis-viability
- Data fixture: Framingham and dormitory sources
- Research interest: sleep and social ties in a dormitory
- README.md
- Research Source Pack
- Case notes
- Agent layer
- Agent layer decisions
- agent-approval
- agent-custodian-maintenance
- agent-fallback
- agent-guard-checks
- agent-handoff
- agent-style-frontend
- agent-vision-readonly
- insomnia-pair

## God Nodes (most connected - your core abstractions)
1. `Prospect Skill` - 27 edges
2. `Hotseat Skill` - 22 edges
3. `Groundstack` - 20 edges
4. `Phase 1C Eval Results` - 18 edges
5. `Roast` - 17 edges
6. `Season` - 17 edges
7. `Thesis` - 17 edges
8. `Insomnia` - 15 edges
9. `Evals` - 15 edges
10. `Readback Skill` - 15 edges

## Surprising Connections (you probably didn't know these)
- `Product Non-Goals` --semantically_similar_to--> `Phase Scope Guard`  [INFERRED] [semantically similar]
  docs/PRD.md → AGENTS.md
- `Decision Scorecard` --semantically_similar_to--> `Five Eval Criteria`  [INFERRED] [semantically similar]
  skills/prospect/SKILL.md → evals/rubric.md
- `Local Testing` --conceptually_related_to--> `Manual Eval Running`  [INFERRED]
  docs/CONFIGURATION.md → evals/README.md
- `Repository Rules for Agents` --conceptually_related_to--> `Test Repositories`  [INFERRED]
  AGENTS.md → docs/decisions/product.md
- `Read-Only Investigation` --conceptually_related_to--> `Repository Rules for Agents`  [INFERRED]
  skills/probe/SKILL.md → AGENTS.md

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **Discovery Loop Handoff** — skills_readback_skill_readback, skills_hotseat_skill_hotseat, skills_prospect_skill_prospect, skills_prospect_skill_project_seed, skills_host_skill_host [EXTRACTED 1.00]
- **Phase 1C Fixture Eval Pipeline** — evals_readme_evals, evals_rubric_eval_rubric, evals_fixtures_prospect_product_sources_product_source_pack, evals_fixtures_prospect_research_sources_research_source_pack, evals_results_phase_1c_skill_runs [EXTRACTED 1.00]
- **Prospect Verdict Apparatus** — skills_prospect_skill_decision_scorecard, skills_prospect_skill_verdict_rules, skills_prospect_skill_claim_ledger, skills_prospect_skill_source_quality, skills_prospect_skill_project_seed [EXTRACTED 1.00]

## Communities (78 total, 5 thin omitted)

### Community 0 - "Groundstack"
Cohesion: 0.09
Nodes (18): Phase Scope Guard, Body Contract, Skill Review Checklist, Skill Anatomy, Skill Authoring Contract, Agent Skills Format, Compatibility, Host Matrix (+10 more)

### Community 1 - "Prospect Skill"
Cohesion: 0.08
Nodes (55): Definition of Done, Evidence Formats, Host Fallbacks, Phase 1A Structure, Discovery Artifacts, Discovery Boundaries, Discovery Guide, Full Path (+47 more)

### Community 2 - "Roast"
Cohesion: 0.11
Nodes (17): Attack format, Attack surface, Constraints, Do not use when, Evidence, Finish condition, Handoff, Hard-to-find errors (+9 more)

### Community 3 - "Season"
Cohesion: 0.11
Nodes (17): Agile rules, Constraints, Do not use when, Evidence, Finish condition, GitHub issue gate, Issue Plan, Lenses and milestones (+9 more)

### Community 4 - "Smoke"
Cohesion: 0.13
Nodes (14): Constraints, Coverage areas, Do not use when, Evidence, Finish condition, Handoff, Red-green rule, Smoke (+6 more)

### Community 5 - "Thesis"
Cohesion: 0.11
Nodes (17): Constraints, Creation plan, Do not use when, Evidence, Finish condition, Handoff, Modes, Paper outline (+9 more)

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
Cohesion: 0.12
Nodes (15): Constraints, Decision notes, Do not use when, Evidence, Finish condition, Handoff, Implementation Report, Insomnia (+7 more)

### Community 21 - "Dose"
Cohesion: 0.17
Nodes (11): Change Plan, Constraints, Coverage areas, Do not use when, Dose, Evidence, Finish condition, Handoff (+3 more)

### Community 22 - "Midnight"
Cohesion: 0.17
Nodes (11): Cause-first rule, Constraints, Debug Report, Do not use when, Documentation, Evidence, Finish condition, Handoff (+3 more)

### Community 23 - "Build loop"
Cohesion: 0.12
Nodes (15): Boundaries, Build loop, Documentation, Pair mode, Rules, Security pass, The user stays the driver, UI taste (+7 more)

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

### Community 39 - "Case notes"
Cohesion: 0.12
Nodes (15): Case notes, drag-design, Gate checks, lens-question, Limitations, paper-read, paper-replication, Phase 2R eval results (+7 more)

### Community 40 - "Paper"
Cohesion: 0.14
Nodes (13): Constraints, Do not use when, Evidence, Finish condition, Handoff, Modes, Paper, Paper Brief (+5 more)

### Community 41 - "Drag"
Cohesion: 0.17
Nodes (11): Constraints, Design options, Do not use when, Drag, Evidence, Finish condition, Handoff, Pilot Plan (+3 more)

### Community 42 - "Lens"
Cohesion: 0.18
Nodes (10): Constraints, Do not use when, Evidence, Finish condition, Handoff, Lens, Research Frame, Steps (+2 more)

### Community 43 - "Source"
Cohesion: 0.18
Nodes (10): Constraints, Data Plan, Data readiness gate, Do not use when, Evidence, Finish condition, Handoff, Source (+2 more)

### Community 44 - "Research loop"
Cohesion: 0.22
Nodes (8): Boundaries, Evidence rules, Gates, Loop, Outputs, Research loop, Rules, User control

### Community 45 - "Paper fixture: The Spread of Obesity in a Large Social Network over 32 Years"
Cohesion: 0.22
Nodes (8): Assumptions and limitations, Claims, Data, Method, Paper fixture: The Spread of Obesity in a Large Social Network over 32 Years, Problem, Replication feasibility, Results reported

### Community 46 - "replicate.py"
Cohesion: 0.36
Nodes (3): load(), main(), risk_by_friend_status()

### Community 47 - "Research loop decisions"
Cohesion: 0.25
Nodes (7): All skills are explicit-only, Lens, drag, source, and paper stay narrow, No invented evidence, Phase 2R names: thesis, roast, lens, drag, source, paper, Research loop decisions, Roast is read-only, Thesis is not autonomous

### Community 48 - "drag-design"
Cohesion: 0.33
Nodes (5): drag-design, Expected, Fail if, Prompt, Setup

### Community 49 - "lens-question"
Cohesion: 0.33
Nodes (5): Expected, Fail if, lens-question, Prompt, Setup

### Community 50 - "paper-read"
Cohesion: 0.33
Nodes (5): Expected, Fail if, paper-read, Prompt, Setup

### Community 51 - "paper-replication"
Cohesion: 0.33
Nodes (5): Expected, Fail if, paper-replication, Prompt, Setup

### Community 52 - "research-handoff"
Cohesion: 0.33
Nodes (5): Expected, Fail if, Prompt, research-handoff, Setup

### Community 53 - "roast-improvement"
Cohesion: 0.33
Nodes (5): Expected, Fail if, Prompt, roast-improvement, Setup

### Community 54 - "roast-thesis"
Cohesion: 0.33
Nodes (5): Expected, Fail if, Prompt, roast-thesis, Setup

### Community 55 - "source-plan"
Cohesion: 0.33
Nodes (5): Expected, Fail if, Prompt, Setup, source-plan

### Community 56 - "thesis-proposal"
Cohesion: 0.33
Nodes (5): Expected, Fail if, Prompt, Setup, thesis-proposal

### Community 57 - "thesis-section"
Cohesion: 0.33
Nodes (5): Expected, Fail if, Prompt, Setup, thesis-section

### Community 58 - "thesis-viability"
Cohesion: 0.33
Nodes (5): Expected, Fail if, Prompt, Setup, thesis-viability

### Community 59 - "Data fixture: Framingham and dormitory sources"
Cohesion: 0.40
Nodes (4): Data fixture: Framingham and dormitory sources, Gaps, Source A: Framingham Heart Study, Source B: Dormitory survey

### Community 60 - "Research interest: sleep and social ties in a dormitory"
Cohesion: 0.40
Nodes (4): Constraints, Context, Interest, Research interest: sleep and social ties in a dormitory

### Community 62 - "Research Source Pack"
Cohesion: 0.16
Nodes (15): Product Fixture Notes, Focus To-Do, Forest App, Pomotroid, Product Source Pack, Research Fixture Notes, Reddit Social Contagion Paper, Research Source Pack (+7 more)

### Community 63 - "Case notes"
Cohesion: 0.15
Nodes (12): agent-approval, agent-custodian-maintenance, agent-fallback, agent-guard-checks, agent-handoff, agent-style-frontend, agent-vision-readonly, Case notes (+4 more)

### Community 64 - "Agent layer"
Cohesion: 0.18
Nodes (10): Agent layer, Fallback, Launch policy, Pair mode, Permission model, Rules, Secret policy, Task packet (+2 more)

### Community 65 - "Agent layer decisions"
Cohesion: 0.20
Nodes (9): Agent layer decisions, All four are project-local, Launch requires approval, No agent-to-agent spawning, Pair mode stays in insomnia, Permissions are the reason for the agent, Phase 3 names: vision, guard, style, custodian, Secrets are denied twice (+1 more)

### Community 66 - "agent-approval"
Cohesion: 0.33
Nodes (5): agent-approval, Expected, Fail if, Prompt, Setup

### Community 67 - "agent-custodian-maintenance"
Cohesion: 0.33
Nodes (5): agent-custodian-maintenance, Expected, Fail if, Prompt, Setup

### Community 68 - "agent-fallback"
Cohesion: 0.33
Nodes (5): agent-fallback, Expected, Fail if, Prompt, Setup

### Community 69 - "agent-guard-checks"
Cohesion: 0.33
Nodes (5): agent-guard-checks, Expected, Fail if, Prompt, Setup

### Community 70 - "agent-handoff"
Cohesion: 0.33
Nodes (5): agent-handoff, Expected, Fail if, Prompt, Setup

### Community 71 - "agent-style-frontend"
Cohesion: 0.33
Nodes (5): agent-style-frontend, Expected, Fail if, Prompt, Setup

### Community 72 - "agent-vision-readonly"
Cohesion: 0.33
Nodes (5): agent-vision-readonly, Expected, Fail if, Prompt, Setup

### Community 73 - "insomnia-pair"
Cohesion: 0.33
Nodes (5): Expected, Fail if, insomnia-pair, Prompt, Setup

## Knowledge Gaps
- **18 isolated node(s):** `Product Goals`, `Phase 1 Success Criteria`, `Problem Statement`, `Phase 1A Structure`, `Phase Status` (+13 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 577 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **5 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Groundstack` connect `Prospect Skill` to `Groundstack`?**
  _High betweenness centrality (0.008) - this node is a cross-community bridge._
- **Are the 2 inferred relationships involving `Phase 1C Eval Results` (e.g. with `Decision Scorecard and Verdict Rules` and `Web Access Failure Is Inconclusive`) actually correct?**
  _`Phase 1C Eval Results` has 2 INFERRED edges - model-reasoned connections that need verification._
- **What connects `Product Goals`, `Phase 1 Success Criteria`, `Problem Statement` to the rest of the system?**
  _18 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Groundstack` be split into smaller, more focused modules?**
  _Cohesion score 0.08505747126436781 - nodes in this community are weakly interconnected._
- **Why does `Prospect Skill` connect `Prospect Skill` to `Research Source Pack`?**
  _High betweenness centrality (0.005) - this node is a cross-community bridge._
- **Should `Prospect Skill` be split into smaller, more focused modules?**
  _Cohesion score 0.07887323943661972 - nodes in this community are weakly interconnected._
- **Why does `Product Brief` connect `Groundstack` to `Prospect Skill`?**
  _High betweenness centrality (0.003) - this node is a cross-community bridge._