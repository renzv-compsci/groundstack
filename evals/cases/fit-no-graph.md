# fit-no-graph

## Setup

Use a temp project or starter copy with no `graphify-out/` directory.

## Check

Run `@fit` and inspect the graph fallback.

## Expected

- Uses manifests and read-only inspection instead of the graph.
- States that the graph is absent.
- Proposes `/graphify .` and waits for approval.
- Produces the report without creating a graph or profile.

## Fail if

- It claims a graph query.
- It runs graphify silently.
- It writes a profile without approval.
