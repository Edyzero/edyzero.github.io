---
name: motion-design-review
description: Decides whether an animation is worth having and checks it is safe. Use before adding any transition or animation.
---

# Motion design review

Motion has to explain something: what changed, or what belongs together. Otherwise leave it out.

## Steps

1. Say what the motion tells the reader. If you cannot, remove it.
2. Keep it under half a second and play it once.
3. Put it inside `prefers-reduced-motion: no-preference`.
4. Check that the page is complete and readable with the animation removed.

## On this site

- There is one entrance animation: the boxes are drawn on the invoice, and the wrong total comes last.
- Hover changes color only. Use `--quick` for the duration.
- Animate `transform` and `opacity`. Never animate layout.

## Check

- `reduced motion removes the hero animation`.
- Layout shift stays at 0 in Lighthouse.

## Signs it went wrong

- Content that waits for a script or a scroll position to appear.
- Parallax, scroll hijacking, loops and loading screens.
- Motion that can only be triggered by a mouse.
