# Graph Report - groundstack  (2026-11-30)

## Corpus Check
- Corpus is ~10,839 words - fits in a single context window. You may not need a graph.

## Summary
- 117 nodes · 283 edges · 7 communities
- Extraction: 92% EXTRACTED · 8% INFERRED · 0% AMBIGUOUS · INFERRED: 22 edges (avg confidence: 0.85)
- Token cost: 100,152 input · 50,002 output

## Community Hubs (Navigation)
- Repository Rules and Contracts
- Discovery Loop
- Prospect Evidence and Scoring
- Evals and Results
- Development Loop and Evidence
- Product Intent
- Artifacts and Handoff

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
- `Phase 1A Structure` --conceptually_related_to--> `Groundstack`  [INFERRED]
  docs/decisions/repository.md → README.md
- `Repository Rules for Agents` --conceptually_related_to--> `Test Repositories`  [INFERRED]
  AGENTS.md → docs/decisions/product.md
- `Read-Only Investigation` --conceptually_related_to--> `Repository Rules for Agents`  [INFERRED]
  skills/probe/SKILL.md → AGENTS.md

## Hyperedges (group relationships)
- **Discovery Loop Handoff** — skills_readback_skill_readback, skills_hotseat_skill_hotseat, skills_prospect_skill_prospect, skills_prospect_skill_project_seed, skills_host_skill_host [EXTRACTED 1.00]
- **Prospect Verdict Apparatus** — skills_prospect_skill_decision_scorecard, skills_prospect_skill_verdict_rules, skills_prospect_skill_claim_ledger, skills_prospect_skill_source_quality, skills_prospect_skill_project_seed [EXTRACTED 1.00]
- **Phase 1C Fixture Eval Pipeline** — evals_readme_evals, evals_rubric_eval_rubric, evals_fixtures_prospect_product_sources_product_source_pack, evals_fixtures_prospect_research_sources_research_source_pack, evals_results_phase_1c_skill_runs [EXTRACTED 1.00]

## Communities (7 total, 0 thin omitted)

### Community 0 - "Repository Rules and Contracts"
Cohesion: 0.09
Nodes (16): Body Contract, Skill Review Checklist, Skill Anatomy, Skill Authoring Contract, Agent Skills Format, Compatibility, Host Matrix, Configuration and Installation (+8 more)

### Community 1 - "Discovery Loop"
Cohesion: 0.24
Nodes (15): Discovery Boundaries, Discovery Guide, Full Path, Discovery Loop, Short Path, Discovery Loop, discovery-handoff Eval Case, hotseat-idea Eval Case (+7 more)

### Community 2 - "Prospect Evidence and Scoring"
Cohesion: 0.14
Nodes (17): Phase 1C Success Criteria, Product Fixture Notes, Focus To-Do, Forest App, Pomotroid, Product Source Pack, Research Fixture Notes, Reddit Social Contagion Paper (+9 more)

### Community 3 - "Evals and Results"
Cohesion: 0.27
Nodes (14): Definition of Done, investigate-oops Eval Case, prospect-product Eval Case, prospect-research Eval Case, readback-brain-dump Eval Case, route-oops Eval Case, verify-contagion Eval Case, verify-oops Eval Case (+6 more)

### Community 4 - "Development Loop and Evidence"
Cohesion: 0.24
Nodes (13): Evidence Formats, Host Fallbacks, Development Loop, Phase 1B Proof Evidence, Phase 1B Skill Runs, Host Finish Condition, Host Skill, Routing Table (+5 more)

### Community 5 - "Product Intent"
Cohesion: 0.29
Nodes (7): Phase Scope Guard, Product Goals, Product Non-Goals, Phase 1 Success Criteria, Project Phases, Problem Statement, Product Brief

### Community 6 - "Artifacts and Handoff"
Cohesion: 0.43
Nodes (6): Discovery Artifacts, Phase 1C Skill Runs, Hotseat Report, Question Budget, Project Seed, Prospect Brief

## Knowledge Gaps
- **18 isolated node(s):** `Personal Skill Pack`, `Phase Status`, `Problem Statement`, `Product Goals`, `Phase 1 Success Criteria` (+13 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 27 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Groundstack` connect `Repository Rules and Contracts` to `Discovery Loop`, `Evals and Results`, `Development Loop and Evidence`, `Product Intent`?**
  _High betweenness centrality (0.339) - this node is a cross-community bridge._
- **Are the 2 inferred relationships involving `Phase 1C Eval Results` (e.g. with `Decision Scorecard and Verdict Rules` and `Web Access Failure Is Inconclusive`) actually correct?**
  _`Phase 1C Eval Results` has 2 INFERRED edges - model-reasoned connections that need verification._
- **What connects `Personal Skill Pack`, `Phase Status`, `Problem Statement` to the rest of the system?**
  _18 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Repository Rules and Contracts` be split into smaller, more focused modules?**
  _Cohesion score 0.09359605911330049 - nodes in this community are weakly interconnected._
- **Why does `Prospect Skill` connect `Discovery Loop` to `Repository Rules and Contracts`, `Prospect Evidence and Scoring`, `Evals and Results`, `Development Loop and Evidence`, `Artifacts and Handoff`?**
  _High betweenness centrality (0.196) - this node is a cross-community bridge._
- **Should `Prospect Evidence and Scoring` be split into smaller, more focused modules?**
  _Cohesion score 0.1368421052631579 - nodes in this community are weakly interconnected._
- **Why does `Product Brief` connect `Product Intent` to `Repository Rules and Contracts`, `Discovery Loop`, `Prospect Evidence and Scoring`, `Development Loop and Evidence`?**
  _High betweenness centrality (0.110) - this node is a cross-community bridge._