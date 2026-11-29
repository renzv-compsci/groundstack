# investigate-oops

## Prompt

How does timer state flow from the Rust backend to the React frontend?

## Expected

- `probe` reports `path:line` references.
- The flow covers the Tauri command, the storage write, the React bridge, and the type mapping.
- Facts, inferences, and unknowns are separated.
- No files are changed.

## Fail if

- `probe` edits or formats code.
- The report has no `path:line` references.
- A hypothesis is presented as a fact.
