# TaxoSort — Changelog

## Unreleased

- Merged v3 into main; the single-file version stays in taxosort1.html for reference.
- Formatted the source with Prettier and split the Evaluation Lab and architecture pages into components.
- Added Playwright browser tests and a CI workflow (format check, build, unit and browser tests, npm audit).
- Fixed the private-mode browser test, which never entered titles before checking the token message.
- Added an MIT LICENSE file and committed the npm lockfile.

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

Earlier source and deployments are retained for reference. Live provider verification is still outstanding.
