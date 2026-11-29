# Graph Report - decisions  (2026-11-29)

## Corpus Check
- Corpus is ~283 words - fits in a single context window. You may not need a graph.

## Summary
- 16 nodes · 17 edges · 5 communities (0 shown, 5 thin omitted)
- Extraction: 41% EXTRACTED · 59% INFERRED · 0% AMBIGUOUS · INFERRED: 10 edges (avg confidence: 0.76)
- Token cost: 12,406 input · 4,626 output

## Community Hubs (Navigation)
- Repository Structure and Governance
- Git Distribution and Source of Truth
- Phase 1 Test Repositories

## God Nodes (most connected - your core abstractions)
1. `Skills First, Agents and Templates Later` - 4 edges
2. `Agent Skills Specification Layout` - 3 edges
3. `Test Repositories for Phase 1 Evals` - 3 edges
4. `Git Distribution First` - 3 edges
5. `Groundstack Is the Source of Truth` - 3 edges
6. `Phase 1A Structure` - 3 edges
7. `Phase 1 Names: host, probe, proof` - 2 edges
8. `skills CLI` - 2 edges
9. `Root AGENTS.md Now` - 2 edges
10. `One Job Per Document` - 2 edges

## Surprising Connections (you probably didn't know these)
- `Git Distribution First` --semantically_similar_to--> `Skills First, Agents and Templates Later`  [INFERRED] [semantically similar]
  distribution.md → product.md
- `Groundstack Is the Source of Truth` --semantically_similar_to--> `Agent Skills Specification Layout`  [INFERRED] [semantically similar]
  distribution.md → product.md
- `Phase 1A Structure` --references--> `MIT License`  [INFERRED]
  repository.md → distribution.md

## Hyperedges (group relationships)
- **Portable Skills Distributed via Git** — docs_decisions_product_skills_first, docs_decisions_product_agent_skills_specification, docs_decisions_distribution_git_distribution_first, docs_decisions_distribution_skills_cli, docs_decisions_distribution_source_of_truth [INFERRED 0.85]
- **Phase 1A Repository Layout and Doc Governance** — docs_decisions_repository_phase_1a_structure, docs_decisions_repository_root_agents_md, docs_decisions_repository_one_job_per_document, docs_decisions_repository_graph_backed_decision_notes, docs_decisions_repository_graphify_out_index [INFERRED 0.85]

## Communities (5 total, 5 thin omitted)

## Knowledge Gaps
- **2 isolated node(s):** `oops Test Repository`, `us-ph-behavioral-contagion Test Repository`
  These have ≤1 connection - possible missing edges. (Counts symbols only; 4 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **5 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Skills First, Agents and Templates Later` connect `Skill Scope and Portability` to `Git Distribution and Source of Truth`, `Phase 1 Test Repositories`?**
  _High betweenness centrality (0.162) - this node is a cross-community bridge._
- **Are the 4 inferred relationships involving `Skills First, Agents and Templates Later` (e.g. with `Git Distribution First` and `Agent Skills Specification Layout`) actually correct?**
  _`Skills First, Agents and Templates Later` has 4 INFERRED edges - model-reasoned connections that need verification._
- **What connects `oops Test Repository`, `us-ph-behavioral-contagion Test Repository` to the rest of the system?**
  _2 weakly-connected nodes found - possible missing edges._
- **Why does `Test Repositories for Phase 1 Evals` connect `Phase 1 Test Repositories` to `Skill Scope and Portability`?**
  _High betweenness centrality (0.124) - this node is a cross-community bridge._
- **Are the 3 inferred relationships involving `Agent Skills Specification Layout` (e.g. with `Groundstack Is the Source of Truth` and `Phase 1 Names: host, probe, proof`) actually correct?**
  _`Agent Skills Specification Layout` has 3 INFERRED edges - model-reasoned connections that need verification._
- **Why does `Git Distribution First` connect `Git Distribution and Source of Truth` to `Skill Scope and Portability`?**
  _High betweenness centrality (0.062) - this node is a cross-community bridge._
- **Are the 2 inferred relationships involving `Git Distribution First` (e.g. with `Skills First, Agents and Templates Later` and `Groundstack Is the Source of Truth`) actually correct?**
  _`Git Distribution First` has 2 INFERRED edges - model-reasoned connections that need verification._