# Test results and known gaps

## Strata and the updated case studies

On Windows, Astro reported no errors, warnings or hints. All 95 Chromium tests passed. The three Strata checks also passed in Firefox and WebKit. The tests exercise policy selection, recorded traces, both languages and keyboard use in high contrast.

The visual review covered English and Spanish at 390 and 1440 pixels in light and dark themes.

1. Checked the project order and the Strata chart on the home page. The title now names the result, and the caption gives the 76-task denominator and the failure on math.
2. Checked the comparison table and waterfall. The controls distinguish simulated prices from measured latency. The trace labels identify retries and the backup call. The case study now links to the separate 12-task follow-up.
3. Checked the full case studies, guide, home page and résumé after updating the evidence links. The invoice case distinguishes the baseline from the full OCR rerun. The evidence case identifies the assistant review. No further layout changes were needed.

## Earlier measurements

The following Mac checks and performance figures predate the Strata page.

## Automated tests

All 86 pass in Chromium on a Mac. GitHub runs them in Chromium, Firefox and WebKit on every pull request. One keyboard test is skipped in WebKit, because Safari leaves links out of the Tab order by default.

They cover page metadata, the author record on every project and guide, the figures in the guides, navigation, both languages, the theme, contact links, the résumé download, both demos, the moving shape, keyboard use, pages without JavaScript, internal links, the 404 page, and layout at eight widths from 320 to 1920 pixels plus a phone on its side.

## Speed

Lighthouse 13.9.1, with its standard simulated phone and desktop. A local server compressed files the way GitHub Pages does.

| Page | Scores, phone and desktop | Largest paint, phone | Largest paint, desktop | Size, phone | Size, desktop |
|---|---|---|---|---|---|
| Home | 100 in all four categories | 0.9 s | 0.3 s | 51 KB | 51 KB |
| Invoice case study | 100 in all four categories | 0.9 s | 0.2 s | 40 KB | 82 KB |
| Evidence case study | 100 in all four categories | 0.8 s | 0.2 s | 39 KB | 99 KB |
| Guide to rules and models | 100 in all four categories | 0.8 s | 0.2 s | 35 KB | 35 KB |
| Guide to citations, Spanish | 100 in all four categories | 0.8 s | 0.2 s | 35 KB | 35 KB |
| Résumé | 100 in all four categories | 0.8 s | 0.2 s | 34 KB | 34 KB |
| Home, Spanish | 100 in all four categories | 0.9 s | 0.2 s | 51 KB | 51 KB |

Both home pages were measured with the moving shape running. The other pages were measured before it was added, and they do not load it.

Layout shift and blocking time were 0 everywhere. With the processor slowed four times, the slowest click or key press in the demos took 40 ms.

These are lab numbers. Real visits will vary.

## Accessibility

Checked against WCAG 2.2 AA where a tool or a person could check it here:

- axe finds nothing on any page in either theme.
- Every control can be reached and used from the keyboard, with a visible outline.
- Text at 200% and browser zoom at 200% do not cut anything off.
- In high-contrast mode the demo keeps its meaning without color.
- Failed and passed checks say so in words. The population chart has a full table.

Nobody has tested it with a screen reader yet, so I am not claiming compliance.

## Design reviews

The guides were added and reviewed after these three passes. That review fixed words that broke without a hyphen in narrow tables.

1. The first pass fixed how my name broke across lines, chart labels that collided on phones, and an invoice crop that cut through a row.
2. The second fixed tables that lost their last column on phones, a clipped chart label and demo labels that broke mid-word at 320 pixels. It also put the problem before the demo in each case study.
3. The third fixed large-text overflow, a missing focus outline on the date fields, and the typeface. The first one could not line up columns of numbers.

## Known gaps

- The step that tells search engines about changed pages has only run against a local stand-in.
- No screen reader test, and no test on a physical phone.
- Firefox and Safari have not been checked by eye.
- The moving shape ran at 59 frames a second here, and at 31 with the processor slowed four times.
- On a 320 pixel screen, the Spanish results table in the evidence case study scrolls sideways inside its own box.
- The invoice demo is a small copy of the Python rules. If those change, `src/scripts/checks.ts` has to change too.
- The invoice comparison table preserves the original version 1 run. The [follow-up](https://github.com/Edyzero/invoice-intelligence-ai/blob/main/reports/hybrid.json) uses updated rules on 100 re-rendered cases.
