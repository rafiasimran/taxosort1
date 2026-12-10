# TaxoSort

Sort a list of course titles into a learning taxonomy, check the suggestions by hand, and export clean metadata for an LMS.

**[Try the demo](https://taxosort-v3.vercel.app)** (runs entirely in the browser, no API key)

## Why I built it

Course catalogs grow fast and the metadata rarely keeps up. One team tags a course "Data", another "Analytics", a third leaves it empty, and after a few years nobody can answer simple questions like "how much leadership training do we actually offer?". Fixing that by hand in a spreadsheet is slow and inconsistent.

I wanted a small tool that does the first pass automatically but never pretends to be sure. Every suggestion stays editable, and nothing is exported until someone has looked at it.

## How it works

1. **Paste titles**, one per line. Duplicates (case-insensitive) are removed, and input is capped at 100 titles of up to 300 characters.
2. **Pick a taxonomy.** There are three, each with four levels:
   - Standard L&D: domain, category, subcategory, topic
   - Bloom's-style: cognitive level, learning domain, skill area, proposed outcome
   - Skills & competency: function, competency, skill, proficiency
3. **Classify.** The default engine is a set of keyword rules in [`src/core.ts`](src/core.ts). If exactly one rule matches, the row gets `medium` confidence; if several match, `low`. If nothing matches, the title is marked *Unclassified* instead of being forced into the closest bucket.
4. **Review.** Open any row, correct the four fields, and approve it. Approved and pending rows can be filtered separately.
5. **Export** the current view as CSV or JSON. Each row records whether it came from the local rules or the AI endpoint and whether a person approved it.

## Design decisions

- **Local first.** The rules run in the browser, so the demo works offline and course titles never leave the machine. An LLM is useful but shouldn't be required to get value from the tool.
- **The AI path is opt-in and fenced off.** [`api/classify.ts`](api/classify.ts) is a serverless function that needs a private access token and explicit consent from the user. It takes at most 8 titles per request, times out after 20 seconds, and validates the model's JSON (titles, IDs, allowed confidence values) before anything reaches the UI. The provider key only lives in server environment variables.
- **Abstaining is a feature.** For catalog cleanup, a wrong label is worse than no label, so the classifier says *Unclassified* when it has no evidence.
- **Safe exports.** CSV cells starting with `=`, `+`, `-` or `@` are escaped so a course title can't turn into a spreadsheet formula.

## How well it works

The Evaluation Lab tab runs the local classifier against 18 titles I labelled myself. It agrees on the first-level domain for 15 of them (83%). Two of the misses come from rule order. "AI governance compliance" hits the AI rule before the compliance rule, and "Data governance and security" hits security before data. The third is a false positive: "Annual learning event" should stay unclassified, but the word "learning" pulls it into Knowledge Management.

That benchmark is a sanity check rather than a real evaluation. The labels are mine and the set is small. A proper evaluation would need a few hundred titles labelled by someone else.

## Running it locally

Node.js 22.12 or newer.

```bash
git clone https://github.com/rafiasimran/taxosort1.git
cd taxosort1
npm ci
npm run dev           # http://localhost:5173
npm run build         # type check + unit tests + production build
npm run format:check
```

End-to-end tests use Playwright against the production preview:

```bash
npm run build && npm run preview &
npx playwright test tests/browser.spec.cjs
```

CI ([`.github/workflows/quality.yml`](.github/workflows/quality.yml)) runs formatting, type check, 10 unit tests, the build, both browser tests and `npm audit` on every push.

To try the AI endpoint, see [V3.md](V3.md) for the three environment variables it needs.

## Project layout

```
src/core.ts            taxonomies, input parsing, rules, AI response validation, CSV export, benchmark
src/main.tsx           app shell and the classify / review workspace
src/components/        Evaluation Lab and architecture pages
api/classify.ts        optional serverless AI endpoint
tests/core.test.ts     unit tests (node:test)
tests/browser.spec.cjs browser tests (Playwright)
docs/                  architecture notes and product brief
taxosort1.html         the original single-file version (v1/v2), kept for reference
```

## Limitations and next steps

- Titles alone are thin input. Course descriptions would make classification much more reliable, and that's the first thing I'd add.
- First-match rules can't weigh competing keywords. A scoring approach, or an embedding model, would fix most of the current misses.
- Rows only live in browser memory, so export before closing the tab.
- Exports are generic CSV/JSON and still need mapping to a specific LMS schema.

## History

TaxoSort started as a single HTML file that called an LLM directly with a key the user pasted in. v2 added local rules and a review step. v3 is a rewrite in React and TypeScript that moved the AI call behind a server function. Details are in [CHANGELOG.md](CHANGELOG.md).

## License

MIT, see [LICENSE](LICENSE).
