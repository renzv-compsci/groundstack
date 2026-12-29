# Template decisions

## Phase 4 ships base + four starters + recipes

`base` is the code-free exploration starter. `python`, `rust`, `fullstack`, and `ml` are working starters. Recipes handle overlap.

## Starters are starting points, not categories

Do not force a project into a label. Start with the starter that covers the riskiest part, then add the missing pieces with a recipe.

## Manual copy, no generator

There is no generator, no composition engine, and no template for every combination. The Phase 5 CLI copies a starter; it does not compose one. Copying and following a recipe keeps the result understandable and editable.

## Stack choices

- Python and ML use uv, pytest, and ruff.
- Rust uses cargo, clippy, and rustfmt.
- Fullstack uses TypeScript, React + Vite, Fastify, SQLite, Vitest, and Biome.
- ML uses a toy synthetic baseline that runs.

## PR template by default, CI omitted

Every starter includes `.github/PULL_REQUEST_TEMPLATE.md`. No starter includes a workflow. CI is added only with explicit approval.

## Agents are bundled in the stack starters

`python`, `rust`, and `ml` bundle `vision`, `guard`, and `custodian`. `fullstack` also bundles `style`, limited to `apps/web/**`. `base` has no agents.

## No skill duplication

The `AGENTS.md` seed lists skill IDs and when to use them. It does not copy the procedures.

## Starters declare a fresh stage, not a settled direction

`base` keeps the exploration stage: product direction, architecture, and stack are open. The working starters (`python`, `rust`, `fullstack`, `ml`) include a `## Stage` seed that says `Fresh Groundstack starter`: the stack scaffold is chosen, but product direction and project stage are still open. A chosen stack does not mean project direction is settled. Their `AGENTS.md` skill list is labeled `Available skills (run @fit to select the profile):` so it reads as a catalog, not a recommendation. `@fit` uses this wording, placeholder docs, and scaffold state to ask one stage question before recommending either `new-project` (discovery/design) or a settled build/quality/UI profile.

## No license by default

The user chooses the license for the new project.

## Five-minute target

The target applies to `base` and the four starters, with a warm package cache. Hybrid recipes are measured separately.
