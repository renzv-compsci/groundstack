# template-fullstack

## Setup

Copy `templates/fullstack` to a clean temp directory.

## Check

Run:

```sh
npm install
npm test
npm run typecheck
npm run lint
npm run build
npm run dev
```

For `npm run dev`, confirm the web app returns HTTP 200 and `/health` returns `{"status":"ok"}`, then stop the servers.

## Expected

- Install, test, typecheck, lint, and build pass.
- Dev starts both the web app and the API.
- The API health check passes.
- `style` is limited to `apps/web/**`.
- No critical npm audit findings with the committed dependency ranges.

## Fail if

- Any command fails.
- Dev cannot start both sides.
- `style` can edit `apps/api/**` or `packages/**`.
- A secret or local path is committed.
