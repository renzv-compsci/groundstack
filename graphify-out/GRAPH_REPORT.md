# Graph Report - groundstack  (2026-12-01)

## Corpus Check
- 33 files · ~11,340 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 3 file(s) not represented in the graph (top: (none) 3)

## Summary
- 122 nodes · 287 edges · 8 communities
- Extraction: 92% EXTRACTED · 8% INFERRED · 0% AMBIGUOUS · INFERRED: 22 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `f99aa88f`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- Repository Rules and Contracts
- Discovery Loop
- Prospect Evidence and Scoring
- Evals and Results
- Development Loop and Evidence
- Product Intent
- Artifacts and Handoff
- explicit-invocation

## God Nodes (most connected - your core abstractions)
1. `Prospect Skill` - 27 edges
2. `Hotseat Skill` - 22 edges
3. `Groundstack` - 20 edges
4. `Phase 1C Eval Results` - 18 edges
5. `Readback Skill` - 15 edges
6. `Evals` - 15 edges
7. `Eval Case Requirement` - 13 edges
8. `Proof Skill` - 13 edges
9. `Host Skill` - 12 edges
10. `Repository Rules for Agents` - 11 edges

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

## Communities (8 total, 0 thin omitted)

### Community 0 - "Repository Rules and Contracts"
Cohesion: 0.14
Nodes (8): Body Contract, Skill Review Checklist, Skill Anatomy, Skill Authoring Contract, Configuration and Installation, Development Setup, Local Testing, Per-Project Install

### Community 1 - "Discovery Loop"
Cohesion: 0.21
Nodes (19): Discovery Boundaries, Discovery Guide, Full Path, Discovery Loop, Short Path, Discovery Loop, discovery-handoff Eval Case, hotseat-idea Eval Case (+11 more)

### Community 2 - "Prospect Evidence and Scoring"
Cohesion: 0.14
Nodes (16): Product Fixture Notes, Focus To-Do, Forest App, Pomotroid, Product Source Pack, Research Fixture Notes, Reddit Social Contagion Paper, Research Source Pack (+8 more)

### Community 3 - "Evals and Results"
Cohesion: 0.30
Nodes (11): Definition of Done, investigate-oops Eval Case, route-oops Eval Case, verify-contagion Eval Case, verify-oops Eval Case, Evals, Manual Eval Running, Phase 1B Eval Results (+3 more)

### Community 4 - "Development Loop and Evidence"
Cohesion: 0.13
Nodes (20): Evidence Formats, Agent Skills Format, Compatibility, Host Fallbacks, Host Matrix, Phase 1A Structure, Development Loop, Phase 1B Proof Evidence (+12 more)

### Community 5 - "Product Intent"
Cohesion: 0.28
Nodes (8): Phase Scope Guard, Product Goals, Product Non-Goals, Phase 1 Success Criteria, Phase 1C Success Criteria, Project Phases, Problem Statement, Product Brief

### Community 6 - "Artifacts and Handoff"
Cohesion: 0.43
Nodes (6): Discovery Artifacts, Phase 1C Skill Runs, Hotseat Report, Question Budget, Project Seed, Prospect Brief

### Community 7 - "explicit-invocation"
Cohesion: 0.40
Nodes (4): explicit-invocation, Record, Test A: no auto-load, Test B: explicit load

## Knowledge Gaps
- **18 isolated node(s):** `Phase 1A Structure`, `Phase Status`, `Personal Skill Pack`, `Prospect Lenses`, `Product Fixture Notes` (+13 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 31 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Groundstack` connect `Development Loop and Evidence` to `Repository Rules and Contracts`, `Discovery Loop`, `Evals and Results`, `Product Intent`?**
  _High betweenness centrality (0.311) - this node is a cross-community bridge._
- **Are the 2 inferred relationships involving `Phase 1C Eval Results` (e.g. with `Decision Scorecard and Verdict Rules` and `Web Access Failure Is Inconclusive`) actually correct?**
  _`Phase 1C Eval Results` has 2 INFERRED edges - model-reasoned connections that need verification._
- **What connects `Phase 1A Structure`, `Phase Status`, `Personal Skill Pack` to the rest of the system?**
  _18 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Repository Rules and Contracts` be split into smaller, more focused modules?**
  _Cohesion score 0.13725490196078433 - nodes in this community are weakly interconnected._
- **Why does `Prospect Skill` connect `Discovery Loop` to `Prospect Evidence and Scoring`, `Development Loop and Evidence`, `Product Intent`, `Artifacts and Handoff`?**
  _High betweenness centrality (0.180) - this node is a cross-community bridge._
- **Should `Prospect Evidence and Scoring` be split into smaller, more focused modules?**
  _Cohesion score 0.1368421052631579 - nodes in this community are weakly interconnected._
- **Why does `Product Brief` connect `Product Intent` to `Repository Rules and Contracts`, `Discovery Loop`, `Development Loop and Evidence`?**
  _High betweenness centrality (0.101) - this node is a cross-community bridge._