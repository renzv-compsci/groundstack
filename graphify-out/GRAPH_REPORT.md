# Graph Report - groundstack  (2026-12-03)

## Corpus Check
- 268 files · ~75,305 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 18 file(s) not represented in the graph (top: (none) 10, .example 5, .csv 1)

## Summary
- 1726 nodes · 1962 edges · 207 communities (179 shown, 28 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 26 edges (avg confidence: 0.86)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `abe3b7fc`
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
- Groundstack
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
- train.py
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
- index.mjs
- Case notes
- Starters
- Agent layer decisions
- agent-approval
- agent-custodian-maintenance
- agent-fallback
- agent-guard-checks
- agent-handoff
- agent-style-frontend
- agent-vision-readonly
- insomnia-pair
- web/package.json
- api/package.json
- fullstack/package.json
- Research Source Pack
- biome.json
- scripts/doctor.mjs
- compilerOptions
- compilerOptions
- ML starter
- Template decisions
- Templates
- Fullstack starter
- Python starter
- Rust starter
- package.json
- compilerOptions
- baseline.yaml
- base/.github/PULL_REQUEST_TEMPLATE.md
- fullstack/.github/PULL_REQUEST_TEMPLATE.md
- shared/package.json
- ml/.github/PULL_REQUEST_TEMPLATE.md
- python/.github/PULL_REQUEST_TEMPLATE.md
- rust/.github/PULL_REQUEST_TEMPLATE.md
- Agent layer
- lib.rs
- base/AGENTS.md
- Base starter
- fullstack/AGENTS.md
- ml/AGENTS.md
- python/AGENTS.md
- rust/AGENTS.md
- template-agents-seed
- template-base
- template-ci-gate
- template-five-minute
- template-fullstack
- template-hybrid-python-fullstack
- template-hybrid-rust-ml
- template-ml
- template-privacy
- template-promotion
- template-python
- template-rust
- greet
- compilerOptions
- Decisions
- Decisions
- Decisions
- Decisions
- Decisions
- notes/README.md
- research/README.md
- notebooks/README.md
- ml-starter
- python-starter
- rust-starter
- Doctor
- Groundstack
- Skill fit
- Distribution
- CLI decisions
- Router rename
- cli-add
- cli-agents
- cli-doctor
- cli-init
- cli-template
- cli-update-remove
- distribution-add
- distribution-copy-windows
- distribution-pin
- distribution-private-auth
- distribution-remove
- distribution-restore
- distribution-update
- doctor-clean
- doctor-failures
- cli-help-text
- cli-no-banner
- cli-quiet
- cli-safety
- cli-theme-cursor
- cli-version-text
- cli-wordmark-exact
- router-rename
- Phase 1C Eval Results
- Changelog
- Proof Skill
- Distribution and CLI decisions
- Product Brief
- index.mjs
- Fit
- Skill fit decisions
- add-all.md
- add-no-selection.md
- doctor-profile.md
- fit-fullstack.md
- fit-no-graph.md
- fit-oops.md
- fit-overlap.md
- fit-python.md
- profile-add.md
- profile-agents.md
- profile-skip.md
- profile-unknown.md
- Phase 2A eval results
- Phase 4 eval results
- Phase 5 eval results
- Phase 6 eval results
- server.ts
- index.ts
- dependencies
- scripts

## God Nodes (most connected - your core abstractions)
1. `Prospect Skill` - 26 edges
2. `Groundstack` - 23 edges
3. `Hotseat Skill` - 22 edges
4. `Phase 1C Eval Results` - 18 edges
5. `Roast` - 17 edges
6. `Season` - 17 edges
7. `Thesis` - 17 edges
8. `Skill fit` - 15 edges
9. `Insomnia` - 15 edges
10. `Readback Skill` - 15 edges

## Surprising Connections (you probably didn't know these)
- `Product Non-Goals` --semantically_similar_to--> `Phase Scope Guard`  [INFERRED] [semantically similar]
  docs/PRD.md → AGENTS.md
- `Decision Scorecard` --semantically_similar_to--> `Five Eval Criteria`  [INFERRED] [semantically similar]
  skills/prospect/SKILL.md → evals/rubric.md
- `Local Testing` --conceptually_related_to--> `Manual Eval Running`  [INFERRED]
  docs/CONFIGURATION.md → evals/README.md
- `Phase 1C Eval Results` --conceptually_related_to--> `Decision Scorecard and Verdict Rules`  [INFERRED]
  evals/results/phase-1c.md → docs/decisions/discovery.md
- `Five Eval Criteria` --conceptually_related_to--> `Eval Case Requirement`  [INFERRED]
  evals/rubric.md → docs/AUTHORING.md

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **Phase 1C Fixture Eval Pipeline** — evals_readme_evals, evals_rubric_eval_rubric, evals_fixtures_prospect_product_sources_product_source_pack, evals_fixtures_prospect_research_sources_research_source_pack, evals_results_phase_1c_skill_runs [EXTRACTED 1.00]
- **Prospect Verdict Apparatus** — skills_prospect_skill_decision_scorecard, skills_prospect_skill_verdict_rules, skills_prospect_skill_claim_ledger, skills_prospect_skill_source_quality, skills_prospect_skill_project_seed [EXTRACTED 1.00]

## Communities (207 total, 28 thin omitted)

### Community 0 - "Groundstack"
Cohesion: 0.15
Nodes (11): Body Contract, Skill Review Checklist, Skill Anatomy, Skill Authoring Contract, Agent Skills Format, Compatibility, Host Matrix, Configuration and Installation (+3 more)

### Community 1 - "Prospect Skill"
Cohesion: 0.18
Nodes (22): Discovery Artifacts, Discovery Boundaries, Discovery Guide, Full Path, Discovery Loop, Short Path, Discovery Loop, Phase 1C Success Criteria (+14 more)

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

### Community 29 - "Groundstack"
Cohesion: 0.25
Nodes (6): Definition of Done, Phase 1A Structure, Decision Graph, Groundstack, Phase Status, Personal Skill Pack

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

### Community 46 - "train.py"
Cohesion: 0.10
Nodes (16): load(), main(), risk_by_friend_status(), Data, License, Rules for real data, make_synthetic(), evaluate() (+8 more)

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

### Community 62 - "index.mjs"
Cohesion: 0.08
Nodes (46): addCommand(), agentsCommand(), engineCommand(), localSourceSelection(), initCommand(), templateCommand(), canPrompt(), selectAgents() (+38 more)

### Community 63 - "Case notes"
Cohesion: 0.15
Nodes (12): agent-approval, agent-custodian-maintenance, agent-fallback, agent-guard-checks, agent-handoff, agent-style-frontend, agent-vision-readonly, Case notes (+4 more)

### Community 64 - "Starters"
Cohesion: 0.04
Nodes (39): Agent files, CI, Copy a starter, Five-minute checklist, Recipes, Rename checklist, Starters, Starters (+31 more)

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

### Community 78 - "web/package.json"
Cohesion: 0.18
Nodes (13): @types/react, @types/react-dom, vite, @vitejs/plugin-react, devDependencies, @types/react@^19.0.7, @types/react-dom@^19.0.3, vite@^6.4.6 (+5 more)

### Community 79 - "api/package.json"
Cohesion: 0.15
Nodes (16): tsx, @types/better-sqlite3, @types/node, devDependencies, tsx@^4.20.0, @types/better-sqlite3@^7.6.12, @types/node@^22.10.7, typescript@^5.9.0 (+8 more)

### Community 80 - "fullstack/package.json"
Cohesion: 0.11
Nodes (20): @biomejs/biome, concurrently, vitest, devDependencies, @biomejs/biome@^1.9.4, concurrently@^9.2.0, typescript@^5.9.0, vitest@^4.1.11 (+12 more)

### Community 81 - "Research Source Pack"
Cohesion: 0.13
Nodes (17): Product Fixture Notes, Focus To-Do, Forest App, Pomotroid, Product Source Pack, Research Fixture Notes, Reddit Social Contagion Paper, Research Source Pack (+9 more)

### Community 82 - "biome.json"
Cohesion: 0.13
Nodes (14): files, ignore, formatter, enabled, indentStyle, indentWidth, quoteStyle, javascript (+6 more)

### Community 83 - "scripts/doctor.mjs"
Cohesion: 0.08
Nodes (20): agentCount, args, duplicateNames, globalLocation, here, installed, installedCount, installLocation (+12 more)

### Community 84 - "compilerOptions"
Cohesion: 0.17
Nodes (11): compilerOptions, esModuleInterop, module, moduleResolution, outDir, rootDir, target, types (+3 more)

### Community 85 - "compilerOptions"
Cohesion: 0.17
Nodes (11): compilerOptions, jsx, lib, module, moduleResolution, noEmit, target, types (+3 more)

### Community 86 - "ML starter"
Cohesion: 0.17
Nodes (11): CI, Evaluate the baseline, ML starter, Prerequisites, Recommended loop, Rename, Reproducibility, Setup (+3 more)

### Community 87 - "Template decisions"
Cohesion: 0.18
Nodes (10): Agents are bundled in the stack starters, Five-minute target, Manual copy, no generator, No license by default, No skill duplication, Phase 4 ships base + four starters + recipes, PR template by default, CI omitted, Stack choices (+2 more)

### Community 88 - "Templates"
Cohesion: 0.18
Nodes (10): Agent files, AGENTS.md seed, Five-minute flow, PR template and CI, Recipes, Rules, Starters, Template anatomy (+2 more)

### Community 89 - "Fullstack starter"
Cohesion: 0.18
Nodes (10): Build, CI, Dev, Fullstack starter, Prerequisites, Recommended loop, Rename, Setup (+2 more)

### Community 90 - "Python starter"
Cohesion: 0.18
Nodes (10): CI, Lint and format, Prerequisites, Python starter, Recommended loop, Rename, Run, Setup (+2 more)

### Community 91 - "Rust starter"
Cohesion: 0.18
Nodes (10): Build, CI, Lint and format, Prerequisites, Recommended loop, Rename, Run, Rust starter (+2 more)

### Community 92 - "package.json"
Cohesion: 0.14
Nodes (13): bin, groundstack, description, engines, node, files, license, name (+5 more)

### Community 93 - "compilerOptions"
Cohesion: 0.22
Nodes (8): compilerOptions, module, moduleResolution, noEmit, target, extends, include, ../../tsconfig.json

### Community 94 - "baseline.yaml"
Cohesion: 0.22
Nodes (8): model, C, max_iter, model_path, n_samples, output_dir, seed, test_size

### Community 95 - "base/.github/PULL_REQUEST_TEMPLATE.md"
Cohesion: 0.25
Nodes (7): Checklist, Risks and rollback, Screenshots or recordings, Summary, Verification, What changed, Why

### Community 96 - "fullstack/.github/PULL_REQUEST_TEMPLATE.md"
Cohesion: 0.25
Nodes (7): Checklist, Risks and rollback, Screenshots or recordings, Summary, Verification, What changed, Why

### Community 97 - "shared/package.json"
Cohesion: 0.25
Nodes (7): exports, main, name, private, type, types, version

### Community 98 - "ml/.github/PULL_REQUEST_TEMPLATE.md"
Cohesion: 0.25
Nodes (7): Checklist, Risks and rollback, Screenshots or recordings, Summary, Verification, What changed, Why

### Community 99 - "python/.github/PULL_REQUEST_TEMPLATE.md"
Cohesion: 0.25
Nodes (7): Checklist, Risks and rollback, Screenshots or recordings, Summary, Verification, What changed, Why

### Community 100 - "rust/.github/PULL_REQUEST_TEMPLATE.md"
Cohesion: 0.25
Nodes (7): Checklist, Risks and rollback, Screenshots or recordings, Summary, Verification, What changed, Why

### Community 101 - "Agent layer"
Cohesion: 0.20
Nodes (10): Agent layer, Fallback, Launch policy, Pair mode, Permission model, Rules, Secret policy, Task packet (+2 more)

### Community 102 - "lib.rs"
Cohesion: 0.33
Nodes (3): greet(), greets_a_name(), main()

### Community 103 - "base/AGENTS.md"
Cohesion: 0.29
Nodes (5): Commands, Groundstack, Project, Rules, Stage

### Community 104 - "Base starter"
Cohesion: 0.29
Nodes (6): Base starter, CI, Next step, Rename, Use this when, What is here

### Community 105 - "fullstack/AGENTS.md"
Cohesion: 0.29
Nodes (5): Commands, Groundstack, Project, Rules, Stack

### Community 106 - "ml/AGENTS.md"
Cohesion: 0.29
Nodes (5): Commands, Groundstack, Project, Rules, Stack

### Community 107 - "python/AGENTS.md"
Cohesion: 0.29
Nodes (5): Commands, Groundstack, Project, Rules, Stack

### Community 108 - "rust/AGENTS.md"
Cohesion: 0.29
Nodes (5): Commands, Groundstack, Project, Rules, Stack

### Community 109 - "template-agents-seed"
Cohesion: 0.33
Nodes (5): Check, Expected, Fail if, Setup, template-agents-seed

### Community 110 - "template-base"
Cohesion: 0.33
Nodes (5): Check, Expected, Fail if, Setup, template-base

### Community 111 - "template-ci-gate"
Cohesion: 0.33
Nodes (5): Check, Expected, Fail if, Setup, template-ci-gate

### Community 112 - "template-five-minute"
Cohesion: 0.33
Nodes (5): Check, Expected, Fail if, Setup, template-five-minute

### Community 113 - "template-fullstack"
Cohesion: 0.33
Nodes (5): Check, Expected, Fail if, Setup, template-fullstack

### Community 114 - "template-hybrid-python-fullstack"
Cohesion: 0.33
Nodes (5): Check, Expected, Fail if, Setup, template-hybrid-python-fullstack

### Community 115 - "template-hybrid-rust-ml"
Cohesion: 0.33
Nodes (5): Check, Expected, Fail if, Setup, template-hybrid-rust-ml

### Community 116 - "template-ml"
Cohesion: 0.33
Nodes (5): Check, Expected, Fail if, Setup, template-ml

### Community 117 - "template-privacy"
Cohesion: 0.33
Nodes (5): Check, Expected, Fail if, Setup, template-privacy

### Community 118 - "template-promotion"
Cohesion: 0.33
Nodes (5): Check, Expected, Fail if, Setup, template-promotion

### Community 119 - "template-python"
Cohesion: 0.33
Nodes (5): Check, Expected, Fail if, Setup, template-python

### Community 120 - "template-rust"
Cohesion: 0.33
Nodes (5): Check, Expected, Fail if, Setup, template-rust

### Community 122 - "compilerOptions"
Cohesion: 0.40
Nodes (4): compilerOptions, noUncheckedIndexedAccess, skipLibCheck, strict

### Community 123 - "Decisions"
Cohesion: 0.50
Nodes (3): Decisions, Template, YYYY-MM-DD: Decision

### Community 124 - "Decisions"
Cohesion: 0.50
Nodes (3): Decisions, Template, YYYY-MM-DD: Decision

### Community 125 - "Decisions"
Cohesion: 0.50
Nodes (3): Decisions, Template, YYYY-MM-DD: Decision

### Community 126 - "Decisions"
Cohesion: 0.50
Nodes (3): Decisions, Template, YYYY-MM-DD: Decision

### Community 127 - "Decisions"
Cohesion: 0.50
Nodes (3): Decisions, Template, YYYY-MM-DD: Decision

### Community 150 - "Doctor"
Cohesion: 0.20
Nodes (9): Checks, Constraints, Do not use when, Doctor, Evidence, Finish condition, Handoff, Steps (+1 more)

### Community 151 - "Groundstack"
Cohesion: 0.20
Nodes (9): Agent fallback, Constraints, Do not use when, Evidence, Finish condition, Groundstack, Routing table, Steps (+1 more)

### Community 152 - "Skill fit"
Cohesion: 0.08
Nodes (24): Behavior, CLI, Commands, Cursor theme, Flags, No runtime logo, Private preview, Profiles (+16 more)

### Community 153 - "Distribution"
Cohesion: 0.20
Nodes (9): Distribution, Doctor, Fallback, One engine, one lockfile, Private install, Private npx, Public later, Skill profiles (+1 more)

### Community 154 - "CLI decisions"
Cohesion: 0.25
Nodes (7): CLI decisions, Commands keep their behavior, Cursor theme is always on, Fixed wordmark asset, No portrait, coffee art, or runtime logo rendering, One engine and one lockfile, Private preview

### Community 155 - "Router rename"
Cohesion: 0.29
Nodes (6): Compatibility, `host` became `groundstack`, Router rename, What changed, What did not change, Why

### Community 156 - "cli-add"
Cohesion: 0.33
Nodes (5): Check, cli-add, Expected, Fail if, Setup

### Community 157 - "cli-agents"
Cohesion: 0.33
Nodes (5): Check, cli-agents, Expected, Fail if, Setup

### Community 158 - "cli-doctor"
Cohesion: 0.33
Nodes (5): Check, cli-doctor, Expected, Fail if, Setup

### Community 159 - "cli-init"
Cohesion: 0.33
Nodes (5): Check, cli-init, Expected, Fail if, Setup

### Community 160 - "cli-template"
Cohesion: 0.33
Nodes (5): Check, cli-template, Expected, Fail if, Setup

### Community 161 - "cli-update-remove"
Cohesion: 0.33
Nodes (5): Check, cli-update-remove, Expected, Fail if, Setup

### Community 162 - "distribution-add"
Cohesion: 0.33
Nodes (5): Check, distribution-add, Expected, Fail if, Setup

### Community 163 - "distribution-copy-windows"
Cohesion: 0.33
Nodes (5): Check, distribution-copy-windows, Expected, Fail if, Setup

### Community 164 - "distribution-pin"
Cohesion: 0.33
Nodes (5): Check, distribution-pin, Expected, Fail if, Setup

### Community 165 - "distribution-private-auth"
Cohesion: 0.33
Nodes (5): Check, distribution-private-auth, Expected, Fail if, Setup

### Community 166 - "distribution-remove"
Cohesion: 0.33
Nodes (5): Check, distribution-remove, Expected, Fail if, Setup

### Community 167 - "distribution-restore"
Cohesion: 0.33
Nodes (5): Check, distribution-restore, Expected, Fail if, Setup

### Community 168 - "distribution-update"
Cohesion: 0.33
Nodes (5): Check, distribution-update, Expected, Fail if, Setup

### Community 169 - "doctor-clean"
Cohesion: 0.33
Nodes (5): Check, doctor-clean, Expected, Fail if, Setup

### Community 170 - "doctor-failures"
Cohesion: 0.33
Nodes (5): Check, doctor-failures, Expected, Fail if, Setup

### Community 171 - "cli-help-text"
Cohesion: 0.40
Nodes (4): Check, cli-help-text, Expected, Fail if

### Community 172 - "cli-no-banner"
Cohesion: 0.40
Nodes (4): Check, cli-no-banner, Expected, Fail if

### Community 173 - "cli-quiet"
Cohesion: 0.40
Nodes (4): Check, cli-quiet, Expected, Fail if

### Community 174 - "cli-safety"
Cohesion: 0.40
Nodes (4): Check, cli-safety, Expected, Fail if

### Community 175 - "cli-theme-cursor"
Cohesion: 0.40
Nodes (4): Check, cli-theme-cursor, Expected, Fail if

### Community 176 - "cli-version-text"
Cohesion: 0.40
Nodes (4): Check, cli-version-text, Expected, Fail if

### Community 177 - "cli-wordmark-exact"
Cohesion: 0.40
Nodes (4): Check, cli-wordmark-exact, Expected, Fail if

### Community 178 - "router-rename"
Cohesion: 0.40
Nodes (4): Check, Expected, Fail if, router-rename

### Community 179 - "Phase 1C Eval Results"
Cohesion: 0.44
Nodes (7): prospect-product Eval Case, prospect-research Eval Case, readback-brain-dump Eval Case, Evals, Manual Eval Running, Phase 1C Eval Results, Eval Rubric

### Community 180 - "Changelog"
Cohesion: 0.50
Nodes (3): 0.1.0 - private preview, 0.2.0 - private preview, Changelog

### Community 181 - "Proof Skill"
Cohesion: 0.23
Nodes (15): Evidence Formats, Host Fallbacks, Development Loop, investigate-oops Eval Case, route-oops Eval Case, verify-contagion Eval Case, verify-oops Eval Case, Phase 1B Eval Results (+7 more)

### Community 182 - "Distribution and CLI decisions"
Cohesion: 0.20
Nodes (9): Distribution and CLI decisions, Doctor is read-only, Fixed wordmark and Cursor theme, No secrets, No template dump, One engine: the skills CLI, One lockfile: skills-lock.json, Private first (+1 more)

### Community 183 - "Product Brief"
Cohesion: 0.17
Nodes (7): Phase Scope Guard, Product Goals, Product Non-Goals, Phase 1 Success Criteria, Project Phases, Problem Statement, Product Brief

### Community 184 - "index.mjs"
Cohesion: 0.09
Nodes (35): doctorCommand(), helpCommand(), versionCommand(), commandLoaders, main(), options, parseCliArgs(), usage() (+27 more)

### Community 185 - "Fit"
Cohesion: 0.14
Nodes (13): Constraints, Do not use when, Evidence, Finish condition, Fit, Handoff, Overlap report, Profile (+5 more)

### Community 186 - "Skill fit decisions"
Cohesion: 0.22
Nodes (8): Existing skills are reported, never deleted, Explicit selection, fit is a skill, not an agent, Graphify when available, One lockfile still, Profiles are the unit of selective install, Skill fit decisions, Version 0.2.0

### Community 187 - "add-all.md"
Cohesion: 0.40
Nodes (4): Check, Expected, Fail if, Setup

### Community 188 - "add-no-selection.md"
Cohesion: 0.40
Nodes (4): Check, Expected, Fail if, Setup

### Community 189 - "doctor-profile.md"
Cohesion: 0.40
Nodes (4): Check, Expected, Fail if, Setup

### Community 190 - "fit-fullstack.md"
Cohesion: 0.40
Nodes (4): Check, Expected, Fail if, Setup

### Community 191 - "fit-no-graph.md"
Cohesion: 0.40
Nodes (4): Check, Expected, Fail if, Setup

### Community 192 - "fit-oops.md"
Cohesion: 0.40
Nodes (4): Check, Expected, Fail if, Setup

### Community 193 - "fit-overlap.md"
Cohesion: 0.40
Nodes (4): Check, Expected, Fail if, Setup

### Community 194 - "fit-python.md"
Cohesion: 0.40
Nodes (4): Check, Expected, Fail if, Setup

### Community 195 - "profile-add.md"
Cohesion: 0.40
Nodes (4): Check, Expected, Fail if, Setup

### Community 196 - "profile-agents.md"
Cohesion: 0.40
Nodes (4): Check, Expected, Fail if, Setup

### Community 197 - "profile-skip.md"
Cohesion: 0.40
Nodes (4): Check, Expected, Fail if, Setup

### Community 198 - "profile-unknown.md"
Cohesion: 0.40
Nodes (4): Check, Expected, Fail if, Setup

### Community 199 - "Phase 2A eval results"
Cohesion: 0.40
Nodes (4): Notes, Phase 2A eval results, Teaching checks, UI checks

### Community 200 - "Phase 4 eval results"
Cohesion: 0.50
Nodes (3): Notes and limitations, Phase 4 eval results, What was validated end to end

### Community 201 - "Phase 5 eval results"
Cohesion: 0.50
Nodes (3): Notes and gaps, Package checks, Phase 5 eval results

### Community 202 - "Phase 6 eval results"
Cohesion: 0.40
Nodes (4): Additional checks, fit-oops snapshot, Notes and gaps, Phase 6 eval results

### Community 203 - "server.ts"
Cohesion: 0.23
Nodes (10): better-sqlite3, fastify, dependencies, better-sqlite3@^11.8.1, fastify@^5.2.1, @starter/shared@*, @starter/shared, openDb() (+2 more)

### Community 204 - "index.ts"
Cohesion: 0.39
Nodes (4): App(), greet(), Health, health()

### Community 205 - "dependencies"
Cohesion: 0.29
Nodes (7): react, react-dom, dependencies, react@^19.0.0, react-dom@^19.0.0, @starter/shared@*, @starter/shared

### Community 206 - "scripts"
Cohesion: 0.50
Nodes (4): scripts, build, dev, preview

## Knowledge Gaps
- **23 isolated node(s):** `ml-starter`, `python-starter`, `rust-starter`, `../../tsconfig.json`, `../../tsconfig.json` (+18 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 1239 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **28 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Groundstack` connect `Groundstack` to `Groundstack`, `Prospect Skill`, `Phase 1C Eval Results`, `Proof Skill`, `Product Brief`, `Skill fit`, `Distribution`, `Templates`?**
  _High betweenness centrality (0.005) - this node is a cross-community bridge._
- **Are the 2 inferred relationships involving `Phase 1C Eval Results` (e.g. with `Decision Scorecard and Verdict Rules` and `Web Access Failure Is Inconclusive`) actually correct?**
  _`Phase 1C Eval Results` has 2 INFERRED edges - model-reasoned connections that need verification._
- **What connects `ml-starter`, `python-starter`, `rust-starter` to the rest of the system?**
  _23 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Roast` be split into smaller, more focused modules?**
  _Cohesion score 0.1111111111111111 - nodes in this community are weakly interconnected._
- **Why does `fastify` connect `server.ts` to `api/package.json`?**
  _High betweenness centrality (0.002) - this node is a cross-community bridge._
- **Should `Season` be split into smaller, more focused modules?**
  _Cohesion score 0.1111111111111111 - nodes in this community are weakly interconnected._
- **Why does `Configuration and Installation` connect `Groundstack` to `Groundstack`, `Product Brief`?**
  _High betweenness centrality (0.002) - this node is a cross-community bridge._