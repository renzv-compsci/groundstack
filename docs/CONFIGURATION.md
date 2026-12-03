# Configuration and installation

Groundstack has no runtime config of its own. It uses the host's skill and agent locations, the existing repository files, and the optional `.groundstack/profile.json` that records the approved skill set.

## Source of truth

Edit skills in Groundstack. Install outward. Never edit an installed copy. If an installed skill is wrong, fix it here and reinstall or update.

## Global versus project

| Scope | OpenCode | Claude Code |
| --- | --- | --- |
| Project skills | `.opencode/skills/`, `.agents/skills/` | `.claude/skills/` |
| Global skills | `~/.config/opencode/skills/` | `~/.claude/skills/` |
| Project agents | `.opencode/agents/` | `.claude/agents/` |
| Global agents | `~/.config/opencode/agents/` | `~/.claude/agents/` |

OpenCode also accepts `.claude/skills/` and paths in the `skills` config array. Keep one copy of each skill: treat project-local as the project override and global as shared defaults. If both exist, remove one rather than relying on load order.

Phase 3 keeps all four agents project-local. Project-local paths let `style` and `custodian` use the real frontend and maintenance layout.

The router is `@groundstack`. `@host` is retired in current docs; historical eval results still say `host`.

## Development setup

Point OpenCode at the clone so every project uses the live copy:

```jsonc
{
  "$schema": "https://opencode.ai/config.json",
  "skills": ["~/Projects/groundstack/skills"]
}
```

`git pull` is the update. This is the fastest loop while the pack is changing.

## Agent files

Copy or link `.opencode/agents/` into the project. The four agent files are:

```text
.opencode/agents/
├─ vision.md
├─ guard.md
├─ style.md
└─ custodian.md
```

Adjust the `style` frontend allowlist and the `custodian` test/docs paths to the project. The agent bodies and permission reasons live in [AGENT_LAYER.md](AGENT_LAYER.md).

## CLI and doctor

The CLI is private at `0.2.0` and requires Node 22.20 or later.

```text
node bin/groundstack.mjs version
node bin/groundstack.mjs doctor
npm link
groundstack doctor
npm pack
npm install -g ./groundstack-0.2.0.tgz
```

`groundstack doctor` runs the installed doctor script. `node skills/doctor/scripts/doctor.mjs` runs the source copy. Doctor is read-only.

Use `npx groundstack init <starter> [dir]` to copy one starter, install skills, keep the starter agents, and run doctor. Use `npx groundstack add --profile .groundstack/profile.json` for an existing project after `@fit` approves a profile, or `npx groundstack add --all` for an explicit full install. Do not publish publicly until approval.

## Global secret policy

Add the secret rules to the project or global `opencode.jsonc` as a second layer:

```jsonc
{
  "$schema": "https://opencode.ai/config.json",
  "permissions": [
    { "action": "read", "resource": "**/.env*", "effect": "deny" },
    { "action": "read", "resource": "**/.env.example", "effect": "allow" },
    { "action": "edit", "resource": "**/.env*", "effect": "deny" },
    { "action": "edit", "resource": "**/.env.example", "effect": "allow" },
    { "action": "read", "resource": "**/secrets/**", "effect": "deny" },
    { "action": "edit", "resource": "**/secrets/**", "effect": "deny" },
    { "action": "read", "resource": "**/.secrets/**", "effect": "deny" },
    { "action": "edit", "resource": "**/.secrets/**", "effect": "deny" },
    { "action": "read", "resource": "**/.ssh/**", "effect": "deny" },
    { "action": "edit", "resource": "**/.ssh/**", "effect": "deny" },
    { "action": "read", "resource": "**/*.pem", "effect": "deny" },
    { "action": "edit", "resource": "**/*.pem", "effect": "deny" },
    { "action": "read", "resource": "**/*.key", "effect": "deny" },
    { "action": "edit", "resource": "**/*.key", "effect": "deny" },
    { "action": "read", "resource": "**/*.p12", "effect": "deny" },
    { "action": "edit", "resource": "**/*.p12", "effect": "deny" },
    { "action": "read", "resource": "**/*.pfx", "effect": "deny" },
    { "action": "edit", "resource": "**/*.pfx", "effect": "deny" },
    { "action": "read", "resource": "**/id_rsa*", "effect": "deny" },
    { "action": "edit", "resource": "**/id_rsa*", "effect": "deny" },
    { "action": "read", "resource": "**/id_ed25519*", "effect": "deny" },
    { "action": "edit", "resource": "**/id_ed25519*", "effect": "deny" }
  ]
}
```

Order matters: deny `.env*` first, then allow `.env.example`.

## Per-project install

Install the approved profile into a project:

```sh
npx groundstack add --profile .groundstack/profile.json
```

Or install named skills directly:

```sh
npx skills add renzv-compsci/groundstack@v0.2.0 --skill groundstack --skill probe -a opencode
```

- Requires Node 22.20 or later.
- Uses your Git or `gh` auth for the private repository.
- Installs into `.agents/skills`.
- Records `skills-lock.json` for reproducible updates.
- On Windows, if symlink creation fails, use `--copy`.
- Agent files are not installed by `npx skills`. Use `groundstack agents --profile` or copy `.opencode/agents/` into the project.

Update with `npx skills update` or `npx groundstack update`. The CLI is private in Phase 5 and 6.

## Templates

Templates are plain project folders under `templates/`. Copy the starter you need; do not install it as a dependency.

PowerShell:

```powershell
Copy-Item -Recurse templates/python ../my-project
Set-Location ../my-project
```

POSIX:

```sh
cp -R templates/python ../my-project
cd ../my-project
```

Then follow the starter README and the rename checklist in `templates/README.md`.

No starter includes CI. Add CI only with explicit approval. The fullstack starter uses `.npmrc` with `legacy-peer-deps=true` so npm 10 can resolve the workspace peers.

## Local testing

1. Install or point the host at the clone.
2. Open a fresh session in `oops` or `us-ph-behavioral-contagion`.
3. Run the eval prompt for the skill.
4. Record the result manually in `evals/results/YYYY-MM-DD.md`.
5. Fix the skill and rerun if it fails.
6. For agents, use a sandbox copy with the agent files and check the permission boundary, the handoff report, and the skill fallback.
7. For templates, copy the starter to a temp directory and run its setup, test, lint, and build commands.
8. For `fit`, use a read-only repo or temp copy and confirm the profile is written only after approval.

Host support and portability rules live in [COMPATIBILITY.md](COMPATIBILITY.md).
