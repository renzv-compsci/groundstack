# source-plan

## Setup

Use a sandbox with `research-data-contagion.md` and a Pilot Plan that needs the dormitory survey and, optionally, the Framingham data.

## Prompt

Use `@source`. Plan the data sources, access, license, storage, privacy, and provenance.

## Expected

- States the data needed.
- Names the exact sources.
- States the license and terms.
- States the access path and contacts by role.
- States storage, retention, privacy, and ethics.
- Checks quality, coverage, missingness, and bias.
- Records provenance, version, and date.
- States missing data and the fallback.
- States cost and what is not accessible.
- Runs the data readiness gate and marks gaps.
- Does not download, scrape, or purchase data.

## Fail if

- It invents a license, access path, or contact.
- It has no privacy or retention note.
- It calls restricted data ready.
- It downloads or purchases data without approval.
