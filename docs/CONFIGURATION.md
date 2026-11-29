# Configuration and installation

Groundstack has no runtime config of its own. It uses the host's skill locations and existing repository files.

## Source of truth

Edit skills in Groundstack. Install outward. Never edit an installed copy. If an installed skill is wrong, fix it here and reinstall or update.

## Global versus project

| Scope | OpenCode | Claude Code |
| --- | --- | --- |
| Project | `.opencode/skills/`, `.agents/skills/` | `.claude/skills/` |
| Global | `~/.config/opencode/skills/` | `~/.claude/skills/` |

OpenCode also accepts `.claude/skills/` and paths in the `skills` config array. Keep one copy of each skill: treat project-local as the project override and global as shared defaults. If both exist, remove one rather than relying on load order.

## Development setup

Point OpenCode at the clone so every project uses the live copy:

```jsonc
{
  "$schema": "https://opencode.ai/config.json",
  "skills": ["~/Projects/groundstack/skills"]
}
```

`git pull` is the update. This is the fastest loop while the pack is changing.

## Per-project install

Once the skills ship:

```sh
npx skills add renzv-compsci/groundstack -a opencode
```

- Requires Node 22.20 or later.
- Uses your Git or `gh` auth for the private repository.
- Installs into `.agents/skills`.
- Records `skills-lock.json` for reproducible updates.
- On Windows, if symlink creation fails, use `--copy`.

Update with `npx skills update`. No npm package or custom CLI in Phase 1.

## Local testing

1. Install or point the host at the clone.
2. Open a fresh session in `oops` or `us-ph-behavioral-contagion`.
3. Run the eval prompt for the skill.
4. Record the result in `evals/results/` once Phase 1B adds the runner.
5. Fix the skill and rerun if it fails.

Host support and portability rules live in [COMPATIBILITY.md](COMPATIBILITY.md).
