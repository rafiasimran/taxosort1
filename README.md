# TaxoSort: AI Learning Content Classifier

Companies have thousands of courses in their learning platforms, and most of them are tagged badly or not at all. TaxoSort is my attempt at fixing that. You paste in a list of course titles, pick a framework, and local keyword rules or an optional LLM suggest a structured taxonomy for human review and generic LMS-oriented export.

**Legacy development iteration.** [Launch the current TaxoSort application](https://taxosort-v3.vercel.app).

This branch contains the v2 single-file implementation. The React and TypeScript version is maintained on the v3 branch.

## What it does

- **Three classification frameworks**
  - Standard L&D: Domain → Category → Subcategory → Topic
  - Bloom's Taxonomy: Level → Domain → Skill → Learning Outcome
  - Skills & Competency: Function → Competency → Skill → Proficiency
- **Three AI providers in one UI:** Anthropic Claude, Google Gemini and OpenAI, switchable from the settings panel
- **Analytics as you go:** a high-confidence share, the confidence distribution and the top domains
- **LMS-ready export:** filtered results as generic CSV (LMS-specific mapping required) or as JSON
- **Demo mode** with local keyword rules and synthetic SAP, technology, business, data science and HR content, so anyone can try it

## How it's built

I kept it deliberately small: **one HTML file, no build step, no backend.**

- HTML5 and CSS3 with a responsive grid and a dark theme
- Vanilla JavaScript with `async`/`await`, sending one request per title
- Requests go straight from the browser to the AI provider over HTTPS

## Privacy

TaxoSort uses a "bring your own key" model. Your API key and your course data go directly from your browser to the provider you chose. There's no server in between, no database and no tracking.

## Run it yourself

1. Download `taxosort1.html` (or clone the repo).
2. Open it in any modern browser.
3. Paste an API key for Claude, Gemini or OpenAI into the settings panel, or just use demo mode.
4. Paste your course titles, one per line, and click **Classify Now**.

## V2 review workflow

- Enter up to 100 unique titles (300 characters each).
- Local classification uses transparent keyword rules for all three frameworks; unknown titles remain unclassified. No model is called in local mode.
- Live AI results are validated for required fields and confidence labels. This is structural validation, not proof of semantic accuracy.
- Review and edit the four taxonomy fields before marking a row approved. Filter by review state and export the visible rows in CSV or JSON.
- Run metadata stays attached to the selected framework/provider even if configuration changes later.
- Cancel in-progress requests. Already-submitted requests may still incur provider charges.
- CSV exports neutralize common spreadsheet formula prefixes.

## Security and limitations

This remains a static browser prototype. Live mode uses browser-entered credentials and sends course titles directly to the selected provider. Use only restricted credentials and approved non-sensitive data. Provider retention policies and charges apply. Do not use production secrets. A server-side credential architecture, rate limits, independent security testing, measured classification accuracy, persistent storage, batching and verified LMS integrations remain future work. Confidence is not measured accuracy. Local rules are intentionally simple and may misclassify ambiguous titles. Human review is recommended before export.

## Verification

The changes have been inspected in the committed source. Browser end-to-end and live API testing are not yet completed.

The original project documentation identifies the license as MIT; a standalone LICENSE file has not been added.
