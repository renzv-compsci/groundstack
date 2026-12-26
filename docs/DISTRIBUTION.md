# Distribution

Groundstack 1.0.0 is a public npm package named `groundstack` and a public GitHub repository at `renzv-compsci/groundstack`. Public installs need no special authentication, local clone, or special npm access.

## One engine, one lockfile

Use the `skills` CLI for git fetching, symlink or copy mode, updates, restore, checks, and the lockfile.

Do not add a second installer. Do not add a second lockfile. The lockfile is `skills-lock.json`.

## Skills engine

```text
npx skills add renzv-compsci/groundstack@v1.0.0 --skill '*' -a opencode -y
npx skills add renzv-compsci/groundstack@v1.0.0 --skill groundstack --skill fit --skill doctor -a opencode -y
npx skills list
npx skills check
npx skills update -p -y
npx skills remove --all
npx skills install
```

The CLI delegates `add`, `update`, `remove`, `list`, `check`, and `install` to this engine. `add` requires an explicit `--profile`, `--skill`, or `--all`.

## Fit-first install

New project:

```sh
npx groundstack init fullstack my-app
cd my-app
```

The default `init` installs only the bootstrap skills `groundstack`, `fit`, and `doctor`. Open your agent, run `@fit`, approve `.groundstack/profile.json`, then install the approved profile:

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

Use `--profile`, `--skill`, or `--all` on `init` to override the bootstrap. `--all` is the explicit full install.

## Skill profiles

`fit` recommends a small profile and writes it to `.groundstack/profile.json` after approval. Install it with:

```sh
npx groundstack add --profile .groundstack/profile.json
npx groundstack agents --profile .groundstack/profile.json
```

The profile is not a second lockfile. `skills-lock.json` remains the only install lockfile. The profile records the approved intent, and the lockfile records what the engine installed.

## Public install

```text
npx groundstack@latest
npx groundstack@1.0.0 init fullstack my-app
npm install -g groundstack
```

Public installs need no GitHub auth or special npm auth. If the host cannot fetch the `skills` engine, install the CLI from npm and use `--source` only for local development.

## Local release checks

Test the package before publishing:

```text
node bin/groundstack.mjs
npm link
groundstack
npm pack
npm install -g ./groundstack-1.0.0.tgz
```

`npm link` makes the local package available as `groundstack`. `npm pack` creates the tarball used for a clean global install. Publishing and tagging are separate approval gates.

## Release order

Publish the npm package first and verify a clean install in a temp project. Then complete the public GitHub release. Neither step changes the engine or lockfile.

## Doctor

```text
node bin/groundstack.mjs doctor
npx groundstack doctor
```

Doctor checks Node, the skills CLI, source and installed skills, duplicates, the lockfile, links, agents, templates, and the optional profile. It is read-only.

## Fallback

If the CLI is unavailable, use `npx skills` directly. Skills remain the source of truth.
