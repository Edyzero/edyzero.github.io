# edyzero.github.io

My portfolio: [edyzero.com](https://edyzero.com/), in English and [Spanish](https://edyzero.com/es/).

![Home page. My name and role are on the left. On the right is a knot drawn in dots, which spins and stretches toward the pointer.](docs/screenshots/home-desktop.webp)

Each case study has something to try:

- [Invoice Intelligence AI](https://edyzero.com/work/invoice-intelligence/) lets you edit an invoice and see which checks catch it.
- [Strata LLMOps Gateway](https://edyzero.com/work/llmops-routing-gateway/) compares four routing policies and replays recorded OpenTelemetry traces for a normal request, a cache hit and a simulated provider outage.
- [Public Evidence Lab](https://edyzero.com/work/public-evidence-lab/) compares population records by year and shows four recorded model answers, three of them flawed.

Three [guides](https://edyzero.com/guides/) answer questions I tested in those projects, such as when rules read an invoice better than a language model.

## How it is built

It is a static [Astro](https://astro.build/) site in TypeScript and plain CSS. There is no UI framework, tracking, cookies or request to another server. The only scripts are the theme button, the moving shape on the home page, the invoice checks, the Strata selectors and the year picker. The pages read fine without them.

| Path | What is there |
|---|---|
| `src/i18n/` | All text. `es.ts` must match the shape of `en.ts`, or the type check fails |
| `src/guides/` | The guides, one Markdown file per language |
| `src/site.ts` | Contact links and page addresses |
| `src/schema.ts` | The record that tells search engines who I am and what I wrote |
| `src/components/` | One file per page, plus the figures and demos |
| `src/scripts/checks.ts` | The invoice rules, copied in behavior from the Python project |
| `src/scripts/sculpture.ts` | The shape on the home page that spins and follows the pointer |
| `src/data/` | Benchmark results and World Bank population records |
| `src/styles/tokens.css` | Colors, type sizes and spacing for both themes |
| `tests/` | Browser, accessibility and rule tests |

More detail: [design system](docs/design-system.md), [design research](docs/design-research.md), [test results and known gaps](docs/quality.md).

## Run it

You need [Node.js](https://nodejs.org/) 22.23.4 or newer. These commands are the same in macOS, Linux and Windows PowerShell:

```sh
git clone https://github.com/Edyzero/edyzero.github.io.git
cd edyzero.github.io
npm ci
npm run dev
```

Open <http://localhost:4321>.

If PowerShell says that running scripts is disabled, use `npm.cmd` in place of `npm`.

## Test it

```sh
npx playwright install
npm run check
npm test
```

`npm test` builds the site and runs every test in Chromium, Firefox and WebKit. `npm run test:chromium` is faster.

To use a Chromium you already have, set `PW_EXE` to its path:

```powershell
$env:PW_EXE = "C:\Program Files\Google\Chrome\Application\chrome.exe"
npm run test:chromium
```

After changing the home page, run `npm run build` and then `npm run images` to redraw the preview images that appear when the site is shared. The same command prints the résumé page to the résumé PDF, so the two always match.

## Reproduce the Strata case study

The benchmark comes from [the original 76 generation tasks](https://github.com/Edyzero/llmops-routing-gateway/blob/6ee0655/reports/pareto_benchmark.md). The policy comparison uses recorded local inference and simulated token costs. [The independent audit](https://github.com/Edyzero/llmops-routing-gateway/blob/6ee0655/research/replication/README.md) documents how formatting affects scores.

The interactive waterfall uses three requests to a separate, in-memory FastAPI instance with a synthetic upstream. No service is contacted while viewing the page. To refresh `src/data/strata.json`, start with a separate gateway checkout at `6ee0655`. From this site's root, replace the path below with the gateway directory.

```sh
uv sync --project ../llmops-routing-gateway/backend --frozen --python 3.12
uv run --project ../llmops-routing-gateway/backend --no-sync python scripts/capture-strata.py ../llmops-routing-gateway
```

The capture records spans with the OS performance counter anchored to wall time for submillisecond resolution. Local durations vary. Check both translations and the résumé before accepting changed benchmark data.

## Add a guide

1. Write `src/guides/en/<name>.md` and `src/guides/es/<name>.md`. Copy the fields at the top of an existing guide. The build fails if one is missing or too long.
2. Put the whole answer in `answer`. It appears first.
3. Add the name to `tests/pages.ts`.

Set `published` to the day it goes live, and add `updated` when the facts change. The sitemap shows search engines the same date.

## Publish it

A push to `main` runs [the workflow](.github/workflows/site.yml), which tests the site and publishes it only if everything passes. The repository must have **Settings, Pages, Source** set to **GitHub Actions**.

After publishing, the workflow sends the addresses of changed pages to [IndexNow](https://www.indexnow.org/documentation), which Bing and other search engines read. The key in `public/` is public by design.

## Credits

- Typeface: [Public Sans](https://public-sans.digital.gov/), SIL Open Font License.
- Population data: World Bank, World Development Indicators, SP.POP.TOTL, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
- The invoice and its vendor are synthetic, from [invoice-intelligence-ai](https://github.com/Edyzero/invoice-intelligence-ai).

I built this with AI coding assistance. The project claims come from results saved in each project's repository.
