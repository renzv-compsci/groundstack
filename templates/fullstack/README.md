# Fullstack starter

A minimal TypeScript fullstack project with React + Vite, Fastify, SQLite, Vitest, and Biome.

## Prerequisites

- Node 22 or later
- npm 10 or later

## Setup

```sh
npm install
```

`.npmrc` sets `legacy-peer-deps=true` so npm 10 can resolve the workspace peers without the `edgesOut` bug. Remove it if your npm version resolves the tree cleanly.

## Dev

```sh
npm run dev
```

The web app runs through Vite and proxies `/api` to the Fastify server on port 3001.

## Test, typecheck, lint, and format

```sh
npm test
npm run typecheck
npm run lint
npm run format
```

## Build

```sh
npm run build
```

## Structure

```text
apps/web/       React + Vite frontend
apps/api/       Fastify + SQLite API
packages/shared shared TypeScript types
tests/          Vitest smoke tests
docs/decisions/ decision log
.opencode/agents/ project-local agents
```

## Recommended loop

```text
@dose -> stylist or @taste -> critic -> checker -> @lastpack
```

Run `@fit` after init to choose the profile. Read `AGENTS.md` for the full skill and agent list.

## CI

CI is intentionally omitted. Add it only with explicit approval.

## Rename

1. Change the package names in the root and workspace `package.json` files.
2. Update the title in this README and `AGENTS.md`.
3. Update the database URL in `.env.example` if needed.
4. Delete this README and write your own.
