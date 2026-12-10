# TaxoSort — Learning Content Classification & Analytics

TaxoSort is a portfolio application for organizing course catalogs into structured learning taxonomies. It helps learning and development teams explore consistent metadata, review classification suggestions and prepare data for LMS import workflows.

**[Launch TaxoSort](https://taxosort-v3.vercel.app)** — free local demo, no API key required.

**Current release:** v3 — React, TypeScript and Vite. Previous iterations are documented in [CHANGELOG.md](CHANGELOG.md).

## Features

- Three taxonomy frameworks: Standard L&D, revised Bloom's Taxonomy-inspired classification, and Skills & Competency.
- Free local keyword-based classification with deduplication, input limits and uncertainty handling.
- Human review: inspect, edit and approve taxonomy fields before exporting.
- Filtered CSV and JSON exports with review provenance and common spreadsheet formula-prefix safeguards.
- An optional private server-side AI endpoint with bounded batches and response validation.
- An evaluation lab comparing local first-level classifications with synthetic reference labels.

## Try it

1. Open the v3 demo.
2. Load the synthetic sample or enter one course title per line.
3. Select a taxonomy and classify using the free local engine.
4. Review the suggestions, correct fields and approve rows.
5. Filter and export the results. Open the Evaluation Lab to inspect benchmark results.

## Development

Requires Node.js 22.12 or newer.

```bash
git clone https://github.com/rafiasimran/taxosort1.git
cd taxosort1
npm ci
npm run dev          # local dev server
npm run build        # type check, unit tests, production build
npm run format:check # Prettier
```

Browser tests (Playwright) run against the production preview:

```bash
npm run build && npm run preview &
npx playwright test tests/browser.spec.cjs
```

### Layout

```
src/core.ts            taxonomy frameworks, local classifier, CSV export, benchmark
src/main.tsx           app shell and the classify / review workspace
src/components/        evaluation lab and architecture pages
api/classify.ts        optional server-side AI endpoint (Vercel function)
tests/core.test.ts     unit tests (node:test)
tests/browser.spec.cjs end-to-end tests (Playwright)
```

See [V3.md](V3.md) for server configuration and known limitations.

## Verified v3 build results

- TypeScript check and Vite production build passed.
- 10/10 unit tests and 2/2 Playwright browser tests pass in CI.
- Local classifier matched 15 of 18 authored synthetic first-level reference labels (83.3%).

This small development fixture is not an independent evaluation dataset or a measure of LLM accuracy. Live provider testing is still pending.

## Privacy and limitations

Local v3 mode does not send course titles to an AI provider. The optional private AI endpoint is disabled until server credentials and access control are configured. Provider policies and charges apply when enabled. Do not enter secrets or confidential course data into the legacy browser-key versions. Title-only classifications are suggestions; confidence is not measured accuracy. Exports require mapping to the target LMS; there are no verified direct LMS integrations or persistent storage.

## License

MIT, see [LICENSE](LICENSE).

Project maintained by [rafiasimran](https://github.com/rafiasimran).
