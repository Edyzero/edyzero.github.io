---
name: responsive-layout-validation
description: Checks layouts from 320 to 1920 pixels, with zoom and large text. Use when changing a grid, table, figure, form or the header.
---

# Responsive layout validation

Content decides where a layout changes. Nothing should be cut off, and nothing should need sideways scrolling except a wide table in its own region.

## Steps

1. Test 320, 360, 390, 768, 1024, 1280, 1440 and 1920 pixels, then 844 by 390 for a phone on its side.
2. Set the root font size to 200% at 390 pixels. Then test 640 by 400, which is 200% zoom on a laptop.
3. Repeat in Spanish.

## On this site

- Breakpoints are 44rem for phones and 62rem for two columns. Avoid adding more.
- One-column grids use `minmax(0, 1fr)` so long words cannot widen the page.
- Label and value rows use `flex-wrap`, so the value drops below when space runs out.
- On phones the hero invoice is cropped to its totals. Keep the crop on row boundaries.

## Check

- `no page scrolls sideways at any supported size` and `text at 200% still fits`.
- Check by eye that tables keep all their columns at 390 pixels.

## Signs it went wrong

- Hiding overflow instead of fixing it.
- Shrinking text below 14 pixels to make it fit.
- Words broken into pieces in a narrow column.
