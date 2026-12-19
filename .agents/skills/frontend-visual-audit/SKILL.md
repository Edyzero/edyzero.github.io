---
name: frontend-visual-audit
description: Reviews rendered pages by looking at screenshots. Use after any change that affects how a page looks.
---

# Frontend visual audit

Passing tests do not mean the page looks right. Look at the real output, write down what is wrong, fix it and look again.

## Steps

1. Build the site and take full-page screenshots of each changed page at 390 and 1440 pixels, light and dark, English and Spanish. Scroll first so lazy images load.
2. Check each one for clipped text, collisions, uneven alignment, orphaned words, odd gaps and broken images.
3. Compare with the screenshots in `docs/screenshots/`.
4. Fix the causes and repeat until a full pass finds nothing.

## On this site

- Check alignment against the 5 to 8 columns, and the amounts in the hero against the totals below them.
- Spanish runs longer. Review it first when space is tight.
- Look at the demo in every state: review, reject and ready.

## Check

- At least three passes for a new page. Write what each one changed in `docs/quality.md`.
- No overflow: `no page scrolls sideways at any supported size`.

## Signs it went wrong

- Reviewing only the top of the page.
- Calling a page finished from the code.
- Fixing one width and not checking the others.
