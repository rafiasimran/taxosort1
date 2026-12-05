# TaxoSort — Learning Content Classification & Analytics

TaxoSort is a portfolio application for organizing course catalogs into structured learning taxonomies. It helps learning and development teams explore consistent metadata, review classification suggestions and prepare data for LMS import workflows.

**[Try TaxoSort v3](https://taxosort-v3.vercel.app)** — free local demo, no API key required.

## Versions

| Version | Implementation | Demo | Source |
| --- | --- | --- | --- |
| v3 (latest demo) | React, TypeScript, Vite, serverless API, evaluation lab | [Open v3](https://taxosort-v3.vercel.app) | [v3 branch](https://github.com/rafiasimran/taxosort1/tree/enhancement/taxosort-v3) |
| v2 | Local classification, editable review, validated responses, filtered exports | [Open v2](https://taxosort-v2.vercel.app) | [v2 branch](https://github.com/rafiasimran/taxosort1/tree/enhancement/taxosort-v2) |
| v1 (legacy) | Single-file browser prototype | [Open legacy demo](https://rafiasimran.github.io/taxosort1/taxosort1.html) | main |

The modern source is being reviewed in draft pull requests [#1](https://github.com/rafiasimran/taxosort1/pull/1) and [#2](https://github.com/rafiasimran/taxosort1/pull/2). The main branch retains the legacy HTML application.

## What v3 does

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

For the modern implementation:

```bash
git clone https://github.com/rafiasimran/taxosort1.git
cd taxosort1
git switch enhancement/taxosort-v3
npm install
npm run build
npm run dev
```

See [v3 setup and limitations](https://github.com/rafiasimran/taxosort1/blob/enhancement/taxosort-v3/V3.md) for server configuration.

## Verified v3 build results

- TypeScript check and Vite production build passed.
- 10/10 automated unit tests passed.
- Local classifier matched 15 of 18 authored synthetic first-level reference labels (83.3%).

This small development fixture is not an independent evaluation dataset or a measure of LLM accuracy. Browser end-to-end testing and live provider testing remain pending.

## Privacy and limitations

Local v3 mode does not send course titles to an AI provider. The optional private AI endpoint is disabled until server credentials and access control are configured. Provider policies and charges apply when enabled. Do not enter secrets or confidential course data into the legacy browser-key versions. Title-only classifications are suggestions; confidence is not measured accuracy. Exports require mapping to the target LMS; there are no verified direct LMS integrations or persistent storage.

## License

The original project documentation identifies the license as MIT. A standalone LICENSE file has not been added.

Project maintained by [rafiasimran](https://github.com/rafiasimran).
