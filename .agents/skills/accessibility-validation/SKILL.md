---
name: accessibility-validation
description: Checks pages against WCAG 2.2 AA with tools and by hand. Use when changing structure, color, forms, focus or interaction.
---

# Accessibility validation

Tools find only part of the problems. Passing them is the start, so do not claim compliance from an automated result.

## Steps

1. Run the axe tests in both themes.
2. Put the mouse away. Reach and use every control with the keyboard, and watch the focus ring.
3. Turn on high contrast (forced colors). Meaning should survive without background colors.
4. Read the page with VoiceOver or NVDA, in both languages.

## On this site

- Meaning never depends on color alone. Failed checks say Failed, and chart lines carry names.
- Charts have a text alternative, and the data is available as text or a table.
- Text in another language has its own `lang`, including quoted English on Spanish pages.
- The result of the demo is announced once, through `role="status"`.
- Contrast is at least 4.5 to 1 for text and 3 to 1 for controls and chart lines.

## Check

- `npm run test:chromium` runs axe on every page in both themes, plus the keyboard and no-script tests.
- Record what was and was not checked by hand in `docs/quality.md`.

## Signs it went wrong

- Turning off an axe rule to get a pass.
- Adding ARIA where a normal element would do.
- Claiming a screen reader works when nobody has used one.
