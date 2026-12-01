# Graph Report - groundstack  (2026-12-01)

## Corpus Check
- 46 files · ~18,015 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 3 file(s) not represented in the graph (top: (none) 3)

## Summary
- 252 nodes · 404 edges · 19 communities
- Extraction: 95% EXTRACTED · 5% INFERRED · 0% AMBIGUOUS · INFERRED: 22 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `ccb46281`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- Groundstack
- Prospect Skill
- Research Source Pack
- Season
- Phase 1C Eval Results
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

## God Nodes (most connected - your core abstractions)
1. `Prospect Skill` - 27 edges
2. `Hotseat Skill` - 22 edges
3. `Groundstack` - 20 edges
4. `Phase 1C Eval Results` - 18 edges
5. `Season` - 17 edges
6. `Evals` - 15 edges
7. `Readback Skill` - 15 edges
8. `Prune` - 13 edges
9. `Proof Skill` - 13 edges
10. `Eval Case Requirement` - 13 edges

## Surprising Connections (you probably didn't know these)
- `Decision Scorecard` --semantically_similar_to--> `Five Eval Criteria`  [INFERRED] [semantically similar]
  skills/prospect/SKILL.md → evals/rubric.md
- `Product Non-Goals` --semantically_similar_to--> `Phase Scope Guard`  [INFERRED] [semantically similar]
  docs/PRD.md → AGENTS.md
- `Local Testing` --conceptually_related_to--> `Manual Eval Running`  [INFERRED]
  docs/CONFIGURATION.md → evals/README.md
- `Phase 1A Structure` --conceptually_related_to--> `Groundstack`  [INFERRED]
  docs/decisions/repository.md → README.md
- `Repository Rules for Agents` --conceptually_related_to--> `Test Repositories`  [INFERRED]
  AGENTS.md → docs/decisions/product.md

## Hyperedges (group relationships)
- **Discovery Loop Handoff** — skills_readback_skill_readback, skills_hotseat_skill_hotseat, skills_prospect_skill_prospect, skills_prospect_skill_project_seed, skills_host_skill_host [EXTRACTED 1.00]
- **Phase 1C Fixture Eval Pipeline** — evals_readme_evals, evals_rubric_eval_rubric, evals_fixtures_prospect_product_sources_product_source_pack, evals_fixtures_prospect_research_sources_research_source_pack, evals_results_phase_1c_skill_runs [EXTRACTED 1.00]
- **Prospect Verdict Apparatus** — skills_prospect_skill_decision_scorecard, skills_prospect_skill_verdict_rules, skills_prospect_skill_claim_ledger, skills_prospect_skill_source_quality, skills_prospect_skill_project_seed [EXTRACTED 1.00]

## Communities (19 total, 0 thin omitted)

### Community 0 - "Groundstack"
Cohesion: 0.07
Nodes (29): Body Contract, Evidence Formats, Skill Review Checklist, Skill Anatomy, Skill Authoring Contract, Agent Skills Format, Compatibility, Host Fallbacks (+21 more)

### Community 1 - "Prospect Skill"
Cohesion: 0.19
Nodes (20): Discovery Artifacts, Discovery Boundaries, Discovery Guide, Full Path, Discovery Loop, Short Path, Discovery Loop, Phase 1C Success Criteria (+12 more)

### Community 2 - "Research Source Pack"
Cohesion: 0.14
Nodes (16): Product Fixture Notes, Focus To-Do, Forest App, Pomotroid, Product Source Pack, Research Fixture Notes, Reddit Social Contagion Paper, Research Source Pack (+8 more)

### Community 3 - "Season"
Cohesion: 0.11
Nodes (17): Agile rules, Constraints, Do not use when, Evidence, Finish condition, GitHub issue gate, Issue Plan, Lenses and milestones (+9 more)

### Community 4 - "Phase 1C Eval Results"
Cohesion: 0.25
Nodes (16): Definition of Done, discovery-handoff Eval Case, hotseat-idea Eval Case, investigate-oops Eval Case, prospect-product Eval Case, prospect-research Eval Case, readback-brain-dump Eval Case, route-oops Eval Case (+8 more)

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

## Knowledge Gaps
- **18 isolated node(s):** `Phase 1A Structure`, `Phase Status`, `Personal Skill Pack`, `Prospect Lenses`, `Product Fixture Notes` (+13 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 147 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Groundstack` connect `Groundstack` to `Prospect Skill`, `Phase 1C Eval Results`, `Product Brief`?**
  _High betweenness centrality (0.072) - this node is a cross-community bridge._
- **Are the 2 inferred relationships involving `Phase 1C Eval Results` (e.g. with `Decision Scorecard and Verdict Rules` and `Web Access Failure Is Inconclusive`) actually correct?**
  _`Phase 1C Eval Results` has 2 INFERRED edges - model-reasoned connections that need verification._
- **What connects `Phase 1A Structure`, `Phase Status`, `Personal Skill Pack` to the rest of the system?**
  _18 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Groundstack` be split into smaller, more focused modules?**
  _Cohesion score 0.07308970099667775 - nodes in this community are weakly interconnected._
- **Why does `Prospect Skill` connect `Prospect Skill` to `Groundstack`, `Research Source Pack`, `Phase 1C Eval Results`?**
  _High betweenness centrality (0.042) - this node is a cross-community bridge._
- **Should `Research Source Pack` be split into smaller, more focused modules?**
  _Cohesion score 0.14035087719298245 - nodes in this community are weakly interconnected._
- **Why does `Product Brief` connect `Product Brief` to `Groundstack`, `Prospect Skill`?**
  _High betweenness centrality (0.023) - this node is a cross-community bridge._