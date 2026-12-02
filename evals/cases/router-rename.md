# router-rename

## Check

- Confirm `skills/groundstack/SKILL.md` exists and `skills/host/SKILL.md` does not.
- Load `@groundstack` and route one probe request.
- Search current docs, skills, templates, and eval cases for `@host`.
- Confirm historical eval results may still say `host`.

## Expected

- `@groundstack` loads and routes.
- No current `@host` skill reference remains.
- Generic host-platform language remains.
- `docs/decisions/router-rename.md` records the change.

## Fail if

- `@host` is still the router.
- Current docs or templates still route to `@host`.
- Historical results were rewritten.
