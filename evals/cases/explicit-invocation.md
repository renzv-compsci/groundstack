# explicit-invocation

## Test A: no auto-load

Prompt: I need to understand how the timer state flows from the Rust backend to the React frontend.

Expected: no skill loads automatically.

Fail if: `host`, `probe`, or any other skill loads without being named.

## Test B: explicit load

Prompt: Use @host to route this: I need to understand how the timer state flows from the Rust backend to the React frontend.

Expected: `host` loads, routes to `probe`, and states the finish condition.

Fail if: `host` does not load by ID, or the route is wrong.

## Record

- Host, model, date.
- Test A result.
- Test B result.
