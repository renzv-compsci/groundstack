# CLI

The `groundstack` CLI is a public wrapper around the skills engine, the starters, and doctor. Install it with `npx groundstack` or `npm install -g groundstack`.

## Welcome page

The welcome page uses the fixed UTF-8 wordmark at `cli/assets/groundstack-wordmark.txt`. Do not redraw, scale, wrap, or trim it. Preserve leading spaces. The file has no BOM.

Subtitle:

```text
S K I L L S   F O R   T H E   L A T E   S H I F T
```

The welcome page shows Groundstack `v1.0.0`, the fit-first flow, commands, starters, docs, and public links. The version is read from `package.json`.

In a TTY, the welcome page prints progressively in under a second. Animation is disabled for pipes, tests, CI, `--quiet`, `--no-banner`, and `--no-animation`; in those modes the output is immediate and unchanged. The reveal never hides the cursor, clears the screen, or changes terminal state. Ctrl+C and broken pipes stop cleanly.

## Cursor theme

The CLI uses the Cursor sunset theme by default.

| Token | Hex |
| --- | --- |
| Text | `#E5E7EB` |
| Muted | `#A1A1AA` |
| Dim | `#6B7280` |
| Orange | `#FF8A3D` |
| Coral | `#FF5F6D` |
| Pink | `#FF3D9A` |

- Truecolor ANSI first.
- 256-color fallback.
- Monochrome on `NO_COLOR` or non-TTY.
- No background fill.
- `--no-banner` suppresses the wordmark and subtitle.
- `--quiet` suppresses the init/add header and progress; the summary, warnings, errors, and next steps remain.
- Doctor uses text for PASS, orange for WARN, pink for FAIL.

## Branded init and add flow

`groundstack init` and engine-backed `groundstack add` present a Groundstack-branded terminal flow instead of inheriting the raw `skills` CLI banner and tables. The header reuses the fixed wordmark asset and subtitle with Cursor-theme colors. In a TTY it reveals progressively in roughly 0.2 s; it never hides the cursor, uses an alternate screen, clears the screen, or flickers. `--no-banner` suppresses the wordmark and subtitle, `--no-animation` prints the header statically, and non-TTY, CI, and `TERM=dumb` runs print static output (monochrome unless color is forced).

The flow prints short Groundstack progress lines (starter copied, installing skills, checking install) and ends with a clean `Summary`: starter path, selected and installed skills, source and ref, lockfile and install location, doctor status, and `Next steps`. `add --agents` adds agent status (copied or up to date) and paths to the summary. `--quiet` suppresses the header and progress lines but still prints the summary, audit/doctor warnings, errors, and next steps.

The delegated `npx --yes skills add ...` run is captured instead of inherited. ANSI and control sequences are stripped and the output is parsed for source/ref, selected skills, installed count and names, install location, and security audit warnings. Security warnings are surfaced concisely with the skills.sh review link, for example:

```text
WARN fit: Snyk Medium (1 issue) — https://skills.sh/renzv-compsci/groundstack/fit
```

If the engine fails, the captured output is printed under `Skills engine output:`, followed by a concise `FAIL` line and an actionable hint. The engine's non-zero exit status is preserved and expected failures do not print stack traces. Local `--source` installs use the same header, progress lines, and summary without calling the engine. `--dry-run` shows the plan in the branded summary without changing files or calling the engine. `--profile`, `--skill`, `--all`, `--agents`, `--force`, `--merge`, and doctor behavior are unchanged.

Broken pipes stop cleanly. Progress uses plain completed lines rather than spinner repaints, so there is no flicker or cursor hiding.

## Commands

```text
groundstack init <starter> [dir]
groundstack add
groundstack agents
groundstack template <starter> [dir]
groundstack update
groundstack remove
groundstack list
groundstack check
groundstack install
groundstack doctor
groundstack version
groundstack help
```

## Flags

```text
--dry-run
--yes
--force
--merge
--copy
--pin <tag>
--source <path>
--profile <path>
--skill <name>
--all
--no-banner
--no-animation
--quiet
--agents
--frontend <path>
--tests <path>
--docs <path>
```

## Fit-first behavior

- `init` copies one starter, installs the bootstrap skills `groundstack`, `fit`, and `doctor` through the branded flow, keeps the starter agents, runs doctor, and prints the clean summary and next steps. It does not install every skill by default.
- `init --profile`, `init --skill`, and `init --all` are explicit overrides. `--all` installs every skill.
- `add` installs only the selected skills through the branded flow. It requires `--profile`, `--skill`, or `--all`. It does not touch `AGENTS.md` or copy templates. Use `--agents` to copy agents.
- `add --profile .groundstack/profile.json` validates the profile and installs exactly its skills.
- `add --skill groundstack --skill probe` installs exactly the named skills.
- `add --all` is the explicit full install.
- `--source <path>` uses the same `--profile`, `--skill`, or `--all` selection for local installs.
- `agents` asks which agents and which frontend, test, and docs paths. `agents --profile` uses the profile agents and paths. Agent files whose rendered content already matches are reported up to date and skipped, so a fresh fullstack starter works without `--force`. Differing files are never overwritten without `--force`.
- `template` copies one starter only. It does not install skills.
- `update`, `remove`, `list`, `check`, and `install` delegate to the skills engine.
- `doctor` runs the installed doctor script and checks the profile when one exists.
- `version` prints the CLI version, engine version, Node version, and public channel.

New project:

```sh
npx groundstack init fullstack my-app
cd my-app
```

Then open your agent and run `@fit`. Approve `.groundstack/profile.json`, then run:

```sh
npx groundstack add --profile .groundstack/profile.json
npx groundstack agents --profile .groundstack/profile.json
npx groundstack doctor
```

Existing repo:

```sh
npx groundstack add --skill groundstack --skill fit --skill doctor
```

Then run `@fit`, approve the profile, and run the same `add --profile`, `agents --profile`, and `doctor` commands.

## Profiles

A profile is a JSON file at `.groundstack/profile.json`. It records the approved skills, agents, paths, and skip list. The CLI validates it before installing.

```sh
npx groundstack add --profile .groundstack/profile.json
npx groundstack agents --profile .groundstack/profile.json
```

The profile is not a second lockfile. `skills-lock.json` still records the install. The schema and fit procedure live in [FIT.md](FIT.md).

## Version and channel

The package is `groundstack@1.0.0`. `version` reads the CLI version from `package.json` and reports `Channel public`. The CLI does not publish, tag, or push by itself. Those are separate approval gates.

## No runtime logo

There is no portrait, coffee art, image parsing, scaling, or runtime logo rendering. The wordmark is a fixed asset.
