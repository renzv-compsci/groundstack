# Router rename

## `host` became `groundstack`

The front-door router is now `@groundstack`. The skill directory is `skills/groundstack/SKILL.md`, and the frontmatter name is `groundstack`.

## Why

`host` is overloaded. It means the platform that runs the skill, the machine, and the router itself. Renaming the router removes that ambiguity. “Host-specific” and “host platform” still describe the platform, not the skill.

## What changed

- `skills/host/` moved to `skills/groundstack/`.
- Current references use `@groundstack`.
- Templates start with `@groundstack`.
- Current docs, skills, and templates use `@groundstack`.

## What did not change

- Generic host-platform language, such as “host-specific” and “Host: OpenCode”.
- Older notes may still say `host`.
- Historical decision notes that describe the old name.

## Compatibility

The skill fallback is unchanged. If a host or installation still has `host`, the user can invoke `@groundstack` after updating the skill pack.
