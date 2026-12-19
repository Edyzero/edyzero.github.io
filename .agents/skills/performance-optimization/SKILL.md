---
name: performance-optimization
description: Keeps pages small and measures loading speed. Use when adding an image, font, script or dependency.
---

# Performance optimization

The fastest code is the code that is not sent. The home page is about 49 KB, and a new feature has to earn its weight.

## Steps

1. Measure first, with Lighthouse on the built site for mobile and desktop.
2. Ask whether HTML and CSS can do it. Add a script only for real interaction.
3. Import screenshots through `Shot.astro`, which makes AVIF and WebP in three sizes.
4. Measure again and record the numbers in `docs/quality.md`.

## On this site

- One variable font, one preload.
- The hero image loads first. Everything below it is lazy.
- Images have a width and height, so nothing moves.
- Serve with compression when measuring, as GitHub Pages does.

## Check

- Targets: largest paint within 2.5 seconds, interaction within 200 milliseconds, layout shift under 0.1, and 95 or more in each Lighthouse category.
- Quote only numbers you measured, with the date and tool version.

## Signs it went wrong

- A library for something the browser already does.
- Reporting a score from the development server.
- Optimizing a score while the page feels slower.
