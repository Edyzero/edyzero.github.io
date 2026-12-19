# Working on this site

Static Astro site, English and Spanish, published to GitHub Pages. Read `README.md` for the layout and commands.

## Before you finish any change

```sh
npm run check
npm run test:chromium
```

Then look at the changed page in a browser at 390 and 1440 pixels wide, in both themes and both languages. Tests do not see ugly.

## Rules that are easy to break

- **Claims need a source.** Every number comes from a file in a project repository. If you cannot point to it, do not write it. Do not combine scores from overlapping test sets.
- **Nothing internal from an employer.** No internal names, architecture, numbers, screenshots or code. The JPMorganChase text repeats what Edy has already published. Do not add to what it claims without asking Edy. The steps for agent approval on the home page are a general pattern, so never tie them to an employer.
- **No phone number**, and no email other than the one in `src/site.ts`.
- **Guides answer one question each.** Start with the answer, then the numbers, what failed and what the test cannot show. They are in Edy's voice, so Edy approves them.
- **Structured data repeats the page.** `src/schema.ts` may not claim anything a visitor cannot read.
- **Change both languages together.** Write the Spanish; do not translate word for word.
- **Red and green mean wrong and right.** Never use them for decoration or for a chart series.
- **`src/scripts/checks.ts` mirrors `invoice-intelligence-ai`.** Change it only when the Python rules change.
- **The résumé PDF is printed from the résumé page** by `npm run images`. Edy approves changes to either one.
- **Keep `public/google*.html`.** Google Search Console reads it to confirm who owns the site.
- **No third-party requests.** Fonts, images and scripts are served from this site, and a test enforces it.

## Skills

Read the matching file in `.agents/skills/` when a task calls for it. One or two is usually enough.

| Task | Skill |
|---|---|
| New page or section | `human-centered-web-design`, `editorial-portfolio-design` |
| Looks generic | `anti-ai-design-slop` |
| Any visual change | `frontend-visual-audit`, `responsive-layout-validation` |
| Animation | `motion-design-review` |
| Text or numbers | `portfolio-content-verification` |
| Forms, color, focus, structure | `accessibility-validation` |
| Images, fonts, scripts | `performance-optimization` |

Official skills that cover nearby ground, checked in December 2026: `frontend-design` and `webapp-testing` in [anthropics/skills](https://github.com/anthropics/skills), `playwright` and `screenshot` in [openai/skills](https://github.com/openai/skills), and `web-design-guidelines` in [vercel-labs/agent-skills](https://github.com/vercel-labs/agent-skills). None is copied here. The ones in this repository are short and specific to this site.
