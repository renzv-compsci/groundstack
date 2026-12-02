# Distribution

Groundstack is private first. The package is `groundstack@0.1.0` and it is not published to npm until the owner approves a public release.

## One engine, one lockfile

Use the `skills` CLI for git fetching, private authentication, symlink or copy mode, updates, restore, checks, and the lockfile.

Do not add a second installer. Do not add a second lockfile. The lockfile is `skills-lock.json`.

## Skills engine

```text
npx skills add renzv-compsci/groundstack@v0.1.0 --skill '*' -a opencode -y
npx skills list
npx skills check
npx skills update -p -y
npx skills remove --all
npx skills install
```

The CLI delegates `add`, `update`, `remove`, `list`, `check`, and `install` to this engine.

## Private install

Test in this order:

```text
node bin/groundstack.mjs
npm link
groundstack
npm pack
npm install -g ./groundstack-0.1.0.tgz
```

`npm link` makes the local package available as `groundstack`. `npm pack` creates the tarball used for a private global install.

No public npm publish until approval.

## Private npx

For a private repository or private registry, use the authenticated Git or npm path your environment already has. Do not print tokens.

```text
npx skills add renzv-compsci/groundstack@v0.1.0 --skill '*' -a opencode -y
```

If the host cannot authenticate, install from the tarball or use the local source mode.

## Public later

A public release can use a public npm package and remove the private auth step. That is deferred. The commands and lockfile stay the same.

## Doctor

```text
node skills/doctor/scripts/doctor.mjs
npx groundstack doctor
```

Doctor checks Node, the skills CLI, source and installed skills, duplicates, the lockfile, links, agents, and templates. It is read-only.

## Fallback

If the CLI is unavailable, use `npx skills` directly. Skills remain the source of truth.
