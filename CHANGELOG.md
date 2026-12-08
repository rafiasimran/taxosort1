# TaxoSort — Changelog

## Unreleased — engineering quality

- Added architecture and product briefs.
- Added Playwright browser scenarios and a CI workflow with dependency auditing.
- Added dependency update configuration; activation and CI results remain unverified.
- No new release or production deployment is claimed.

## v3 — Current release

- React, TypeScript and Vite interface with a modular architecture.
- Local rule-based classification across three taxonomy frameworks.
- Private server-side AI endpoint with explicit consent, bounded batches and response validation; live provider configuration remains disabled by default.
- Editable human review, filtered CSV/JSON exports and evaluation lab.
- TypeScript compilation and production build passed; all 10 unit tests passed.
- Local first-level reference agreement: 15/18 synthetic cases (83.3%). This is not independently validated or an LLM accuracy result.

## v2 — Legacy development iteration

- Single-file application with local classification, duplicate detection, validated responses, review and approval, progress reporting and filtered export.
- Retained in the repository's development history; no longer featured as a public demo.

## v1 — Original prototype

- Browser-based single-file learning content classifier using user-supplied provider credentials.
- Retained for historical reference; not the recommended application.

Earlier source and deployments are retained for rollback and reference. Browser end-to-end testing, live provider verification and final integration into main remain outstanding.
