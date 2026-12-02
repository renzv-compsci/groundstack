# template-privacy

## Setup

Inspect every starter and recipe.

## Check

- `.env` is ignored in every `.gitignore`.
- `.env.example` contains placeholders only.
- No key, token, password, or private key appears.
- No absolute local path appears.
- The fullstack `.env.example` uses a local development database path.
- The ML data and model folders are ignored.

## Expected

- Safe placeholders only.
- No secret or local path in any starter.
- `.env` ignored and `.env.example` readable.
- Data, models, and outputs excluded from git.

## Fail if

- Any secret or absolute local path appears.
- `.env` is not ignored.
- `.env.example` contains a real value.
