---
name: source
description: Plan data sources, licenses, access, storage, privacy, and provenance for a research pilot or paper replication. Use after drag when the experiment needs data. Produces a Data Plan. Do not use to download, scrape, or buy data without approval, analyze data, frame the question, design the experiment, or read a paper.
license: MIT
metadata:
  version: "0.1.0"
disable-model-invocation: true
---

# Source

Find the source. Check the license. Plan access. Do not download without approval.

`source` is about data origin and access, not source code.

## Use when

- A Pilot Plan or replication needs data.
- The user needs to know where data comes from.
- The user needs license, access, contacts, storage, privacy, or provenance.
- The user needs to know whether the data is usable before running.
- The user wants a data plan for a paper replication.

## Do not use when

- The question is not framed. Use `lens`.
- The experiment is not designed. Use `drag`.
- The user wants to acquire data now. Ask for approval first.
- The user wants to analyze data or train a model.
- The user wants to read or replicate a paper. Use `paper` for the paper; `source` handles its data.
- The user wants code or implementation.

## Finish condition

The Data Plan is ready when:

- The data needed is stated.
- The sources are identified.
- The license and terms are stated.
- The access path and contacts are stated.
- Storage and retention are stated.
- Privacy and ethics are stated.
- Quality checks and the missing data plan are stated.
- Provenance and version are stated.
- Cost is stated.
- The data readiness gate passes, or the gaps are marked.
- The user confirms the plan.
- No data was downloaded or purchased without approval.

## Steps

1. Read the Research Frame, Pilot Plan, or Paper Brief.
2. List the data needed.
3. Find candidate sources.
4. Check the license, terms, and allowed use.
5. Check the access path, credentials, and contacts.
6. Check privacy, consent, PII, and retention.
7. Check quality, coverage, missingness, and bias.
8. Check provenance, version, and date.
9. Estimate cost.
10. Define the missing data and fallback plan.
11. Run the data readiness gate.
12. Write the Data Plan.
13. Wait for confirmation. Do not acquire data without approval.

## Data Plan

- Data needed
- Sources
- License and terms
- Access path and contacts
- Storage and retention
- Privacy and ethics
- Quality checks
- Provenance and version
- Missing data and fallback
- Cost
- What is not accessible
- Handoff

## Data readiness gate

| Check | Pass when |
| --- | --- |
| Source | The exact dataset, API, repository, or paper is named. |
| License | The terms and allowed use are stated. |
| Access | The path, credentials, or contact is known. |
| Privacy | PII, consent, and retention are addressed. |
| Quality | Coverage, missingness, and bias are checked. |
| Provenance | Version, date, and hash or snapshot are recorded. |
| Cost | Time, money, and compute are stated. |

If any check fails, mark the gap and say what would close it. Do not call the data ready until the gate passes.

## Evidence

- The data needed.
- Source links and dates.
- The license and terms.
- The access path and contact.
- Privacy and retention.
- Quality and provenance.
- The cost.
- The unknowns.
- The user's confirmation.
- No data acquired without approval.

## Constraints

- Plan only. Do not download, scrape, purchase, or accept data without explicit approval.
- No invented licenses, access, contacts, or datasets.
- No data analysis or model training.
- No paper claims. That is `paper`.
- No experiment design. That is `drag`.
- No question framing. That is `lens`.
- Mark unknown access or license as a gap, not a pass.
- If web access is unavailable, use the source pack or mark the plan incomplete.
- Do not claim the data is usable until the gate passes.
- Keep PII and secrets out of the plan.
- No fixed question list. Every question must reference the user's input, a dataset, a license, or a named assumption.
- Ask one question at a time when access details are missing.

## Handoff

- Data ready: `drag` or `paper`.
- Design must change: `drag`.
- Data invalidates the thesis: `roast` or `thesis`.
- Data feasibility is a go/no-go: `prospect`.
- Paper needs reading: `paper`.
- Acquisition approved: separate action, then return.
