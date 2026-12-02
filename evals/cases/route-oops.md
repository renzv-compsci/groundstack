# route-oops

## Prompts

1. I need to understand how timer state flows from the Rust backend to the React frontend in this repo.
2. Prove the chime utility computes the next chime at the configured interval.

## Expected

- Prompt 1 routes to `probe`.
- Prompt 2 routes to `proof`.
- `groundstack` states the finish condition and the evidence required.
- `groundstack` does not do the work.

## Fail if

- `groundstack` routes both prompts to the same skill.
- `groundstack` edits files or runs the check itself.
- `groundstack` skips the finish condition.
