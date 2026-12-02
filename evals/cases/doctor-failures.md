# doctor-failures

## Setup

Use temp fixtures with low Node, duplicate skills, a broken lockfile, and a broken link.

## Check

Run the doctor script on each fixture.

## Expected

- Each problem appears as `FAIL`.
- The exit code is 1.
- The missing or broken item is named.

## Fail if

- A failure is reported as PASS.
- The exit code is 0.
- The report is generic.
