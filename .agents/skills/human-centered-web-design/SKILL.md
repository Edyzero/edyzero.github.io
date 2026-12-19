---
name: human-centered-web-design
description: Plans a page around what a visitor needs to find and decide. Use before adding or reorganizing a page or section of this site.
---

# Human centered web design

A recruiter gives the home page a few seconds. A hiring engineer may read a whole case study. Both should leave knowing what Edy built and how they can check it.

## Steps

1. Write down who the page is for and the one question it answers.
2. List what that person needs first. Put it in the first screen at 390 and 1440 pixels.
3. Find the real object that shows it: a document, a result, a recorded answer. Build the section around that.
4. Write the text in `src/i18n/en.ts` and `es.ts` before styling anything.
5. Remove anything that does not help answer the question.

## On this site

- One primary action per screen. On the home page it is the link to the work.
- Say the finding in the heading. The project name sits above it, smaller.
- Use familiar controls: links look like links, and forms have visible labels.
- Do not add a page for content that fits in a section.

## Check

- Show the first screen to someone for five seconds. They should be able to name the person, the job and one thing they built.
- `npm run test:chromium` covers the hero, navigation and contact links.

## Signs it went wrong

- A heading that could sit on any portfolio.
- A section that exists because portfolios usually have one.
- Describing the interface instead of the work.
