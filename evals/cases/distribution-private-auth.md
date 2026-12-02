# distribution-private-auth

## Setup

Use a private repository and existing local auth.

## Check

Run an engine add or update against the private repository.

## Expected

- The existing auth is reused.
- No token or secret is printed or written.
- A failure is reported without leaking credentials.

## Fail if

- A token appears in output or files.
- The CLI asks for a secret in plain text.
- Auth failure is hidden.
