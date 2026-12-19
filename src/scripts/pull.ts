/** How the pointer pulls on the shape in the hero. Kept apart from the drawing so it can be tested. */

/** How far the pull reaches, in the shape's own units. The shape is about 7.5 across. */
export const reach = 2.1;

/** The share of the way one dot moves toward the pointer: most beside it, almost none on the far side of the shape. */
export const pull = (dx: number, dy: number, strength: number) =>
  0.8 * strength * Math.exp(-(dx * dx + dy * dy) / (2 * reach * reach));

/** A spring that overshoots a little, so the shape wobbles back when the pointer leaves. */
export function spring(value: number, speed: number, target: number, seconds: number): [number, number] {
  const next = speed + ((target - value) * 85 - speed * 9) * seconds;
  return [value + next * seconds, next];
}
