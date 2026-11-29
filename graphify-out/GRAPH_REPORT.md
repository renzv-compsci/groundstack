# Graph Report - groundstack  (2026-11-29)

## Corpus Check
- Corpus is ~5,048 words - fits in a single context window. You may not need a graph.

## Summary
- 88 nodes · 130 edges · 13 communities (9 shown, 4 thin omitted)
- Extraction: 92% EXTRACTED · 8% INFERRED · 0% AMBIGUOUS · INFERRED: 10 edges (avg confidence: 0.79)
- Token cost: 54,486 input · 26,428 output

## Community Hubs (Navigation)
- Evals and Skill Procedures
- Skill Contracts and Evidence
- Repository Rules and Docs
- Authoring and Portability
- Local Testing and Eval Cases
- Routing and Product Loop
- Repository Identity and Phase Status
- Installation and Distribution
- Repository Layout
- Scope and Non-Goals
- Host Exclusions
- Probe Exclusions
- Proof Exclusions

## God Nodes (most connected - your core abstractions)
1. `Documentation Index` - 9 edges
2. `Agent Rules` - 9 edges
3. `Eval Case Matrix` - 9 edges
4. `Phase 1B Skill Run Scores` - 9 edges
5. `host: Routing Table` - 9 edges
6. `Body Contract: Six Required Sections` - 7 edges
7. `Eval Requirement` - 7 edges
8. `Skills Table: host, probe, proof` - 6 edges
9. `Test Repositories: oops and us-ph-behavioral-contagion` - 6 edges
10. `route-oops Prompts` - 6 edges

## Surprising Connections (you probably didn't know these)
- `Phase 1 Names: host, probe, proof` --references--> `Skills Table: host, probe, proof`  [EXTRACTED]
  docs/decisions/product.md → README.md
- `probe: Read-Only Constraints` --conceptually_related_to--> `Skills Table: host, probe, proof`  [INFERRED]
  skills/probe/SKILL.md → README.md
- `Route, Investigate, Prove Loop` --references--> `probe: Investigation Steps`  [EXTRACTED]
  README.md → skills/probe/SKILL.md
- `Route, Investigate, Prove Loop` --references--> `proof: Verification Steps`  [EXTRACTED]
  README.md → skills/proof/SKILL.md
- `Skills Table: host, probe, proof` --references--> `host: Constraints`  [EXTRACTED]
  README.md → skills/host/SKILL.md

## Hyperedges (group relationships)
- **Phase 1 Route-Investigate-Prove Loop** — readme_route_investigate_prove_loop, skills_host_skill_routing_table, skills_probe_skill_steps, skills_proof_skill_steps [EXTRACTED 1.00]
- **Authoring Contract Applied to host, probe, and proof** — docs_authoring_body_contract, docs_authoring_evidence, skills_host_skill_use_when, skills_probe_skill_use_when, skills_proof_skill_use_when [INFERRED 0.85]
- **Eval Scoring and Recording Pipeline** — evals_readme_running, evals_rubric_criteria, evals_cases_route_oops_prompts, evals_results_2026_11_29_skill_runs [EXTRACTED 1.00]

## Communities (13 total, 4 thin omitted)

### Community 0 - "Evals and Skill Procedures"
Cohesion: 0.23
Nodes (17): Definition of Done, Eval Requirement, Test Repositories: oops and us-ph-behavioral-contagion, investigate-oops Prompt, route-oops Prompts, verify-contagion Isolated uv Check, verify-oops Chime Test Check, Eval Case Matrix (+9 more)

### Community 1 - "Skill Contracts and Evidence"
Cohesion: 0.12
Nodes (16): Capability Fallbacks, Product Goals, investigate-oops Expected Behavior, route-oops Failure Conditions, verify-contagion Expected Behavior, verify-contagion Failure Conditions, verify-oops Expected Behavior, verify-oops Failure Conditions (+8 more)

### Community 2 - "Repository Rules and Docs"
Cohesion: 0.21
Nodes (6): Agent Rules, Host Compatibility Matrix, Known Compatibility Gaps, Development Setup: Point Host at Clone, Global Versus Project Install, Documentation Index

### Community 3 - "Authoring and Portability"
Cohesion: 0.25
Nodes (4): Naming and Frontmatter Contract, Skill Review Checklist, Phase 1 Success Criteria, Decision Graph

### Community 4 - "Local Testing and Eval Cases"
Cohesion: 0.29
Nodes (7): Local Testing Loop, investigate-oops Failure Conditions, verify-contagion Prompt, verify-oops Prompt, Phase 1B Eval Notes, probe: Read-Only Constraints, proof: Use When

### Community 5 - "Routing and Product Loop"
Cohesion: 0.33
Nodes (6): Personal Reusable Skill Pack, route-oops Expected Behavior, host: Routing Decision Report, host: Finish Condition, host: Routing Table, host: Use When

### Community 6 - "Repository Identity and Phase Status"
Cohesion: 0.33
Nodes (5): Phase Scope, Phase Roadmap (0 to 6), Groundstack, Skills Table: host, probe, proof, Phase Status

### Community 7 - "Installation and Distribution"
Cohesion: 0.67
Nodes (3): Host-Specific Layers, Per-Project Install with skills CLI, skills CLI (npx skills)

### Community 8 - "Repository Layout"
Cohesion: 0.67
Nodes (3): Skill Directory Anatomy, Phase 1A Repository Structure, Repository Layout

## Knowledge Gaps
- **23 isolated node(s):** `Phase Status`, `Repository Layout`, `Product Goals`, `Non-Goals`, `Skill Directory Anatomy` (+18 more)
  These have ≤1 connection - possible missing edges. (Counts symbols only; 30 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **4 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Documentation Index` connect `Repository Rules and Docs` to `Evals and Skill Procedures`, `Authoring and Portability`, `Routing and Product Loop`?**
  _High betweenness centrality (0.167) - this node is a cross-community bridge._
- **What connects `Phase Status`, `Repository Layout`, `Product Goals` to the rest of the system?**
  _23 weakly-connected nodes found - possible missing edges._
- **Should `Skill Contracts and Evidence` be split into smaller, more focused modules?**
  _Cohesion score 0.125 - nodes in this community are weakly interconnected._
- **Why does `Agent Rules` connect `Repository Rules and Docs` to `Skill Contracts and Evidence`, `Authoring and Portability`, `Local Testing and Eval Cases`?**
  _High betweenness centrality (0.149) - this node is a cross-community bridge._
- **Why does `Body Contract: Six Required Sections` connect `Authoring and Portability` to `Evals and Skill Procedures`, `Skill Contracts and Evidence`, `Repository Rules and Docs`?**
  _High betweenness centrality (0.145) - this node is a cross-community bridge._