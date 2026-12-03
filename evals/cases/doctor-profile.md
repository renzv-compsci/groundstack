# doctor-profile

## Setup

Use a temp project with an installed profile and a deliberately missing or extra skill.

## Check

Run `groundstack doctor` and `node skills/doctor/scripts/doctor.mjs`.

## Expected

- WARN when profile skills are missing.
- WARN when installed Groundstack skills are outside the profile.
- PASS when the profile and install match.
- FAIL when the profile is invalid.
- No files are removed or changed.

## Fail if

- Drift is hidden.
- Doctor removes a skill or edits the profile.
- An invalid profile is treated as healthy.
