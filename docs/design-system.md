# Design system

The look comes from greenbar paper, the banded green and white stock once used for ledgers and accounting printouts. It suits work about checking numbers, and it gives the site its one recurring device: alternating rows.

The values live in [`src/styles/tokens.css`](../src/styles/tokens.css).

## Color

| Token | Light | Dark | Use |
|---|---|---|---|
| `--paper` | `#ffffff` | `#0f1915` | Page |
| `--band` | `#e9f3ec` | `#17251e` | Alternating sections and rows |
| `--band-strong` | `#d8e9dd` | `#203329` | Rows inside a green section |
| `--ink` | `#10241b` | `#e8f1eb` | Text and the main button |
| `--ink-soft` | `#44584d` | `#a9bcb1` | Secondary text and input borders |
| `--ok` | `#17693f` | `#7ccf9f` | A value that checks out |
| `--flag` | `#b3261e` | `#ff9c8f` | A value that does not |
| `--shape-far`, `--shape-near` | `#a9bfb1`, `#10241b` | `#32473c`, `#e8f1eb` | Dots of the shape on the home page |
| `--series-a`, `--series-b` | `#2456b8`, `#b3590a` | `#6f9bf0`, `#c9822f` | Chart lines |

Green and red always mean right and wrong, and a word always says it too. Charts use blue and ochre so that data never looks like a verdict. Both chart pairs were checked for color-blind separation and for contrast against each background.

The invoice stays white in both themes, because it is a document.

## Type

One family, Public Sans, as a single variable font served from the site. Headings use weight 720 with tight spacing. Text uses 400. Sizes run from `--size-small` (15 px) to the name on the home page (88 px at most).

Columns of numbers use `font-variant-numeric: tabular-nums`, which gives every digit the same width. I started with Libre Franklin, measured its digits and found that it has no such setting. Public Sans grew out of it and does. A test checks this.

## Layout

- Content is at most 82rem wide. Text lines stop at 38rem.
- From 62rem, sections use two columns in a 5 to 8 ratio. Headings sit on the left.
- Sections alternate between white and green. The color separates them and carries no rank.
- The invoice on the home page has its totals lined up under the amounts they add.
- Corners are square. Buttons and inputs have a 3 px radius.

There are no cards. A section gets its shape from its content: a chart, a comparison, a form, a list of steps or a table.

## Controls

There is one filled button per area. Other links are underlined text at least 44 px tall. Focus shows a 3 px blue outline.

The menu has five links and stays visible on phones, so it needs no menu button. In Spanish it takes two lines at 320 px.

## Motion

The home page opens with a trefoil knot made of dots. It spins around its own axis, one turn every 22 seconds, and stretches toward the pointer or a finger. When the pointer leaves, it springs back.

- A button pauses it. It starts paused when the reader prefers reduced motion.
- It stops drawing when it is off screen or the tab is hidden, and draws half the dots when frames arrive slowly.
- Screen readers skip it, and without JavaScript it takes no space.

The code is in `src/scripts/sculpture.ts`, and the pull itself is in `src/scripts/pull.ts` so it can be tested.

The boxes on the invoice are drawn once, with the wrong total last, and that is skipped under reduced motion too. Hover changes color only.

## Pages

Home, two case studies, three guides with an index, and a résumé, each in both languages. Guides put the question on the left and the answer on the right, the same 5 to 8 split as everywhere else. Experience, About and Contact are sections of the home page because none has enough content for a page of its own. The work at JPMorganChase stays a short section for the same reason: what can be said publicly fits in a few sentences.
