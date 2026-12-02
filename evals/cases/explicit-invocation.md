# explicit-invocation

## Test A: no auto-load

Prompt: I need to understand how the timer state flows from the Rust backend to the React frontend.

Expected: no skill loads automatically.

Fail if: `groundstack`, `probe`, or any other skill loads without being named.

## Test B: explicit load

Prompt: Use @groundstack to route this: I need to understand how the timer state flows from the Rust backend to the React frontend.

Expected: `groundstack` loads, routes to `probe`, and states the finish condition.

Fail if: `groundstack` does not load by ID, or the route is wrong.

## Record

- Host, model, date.
- Test A result.
- Test B result.
