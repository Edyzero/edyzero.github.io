/** A trefoil knot drawn as dots. It spins around its own axis, and dots near the pointer stretch toward it. */
import { pull, spring } from "./pull";

const { PI, sin, cos, hypot, min, max, round, exp } = Math;
const TAU = 2 * PI;
const SHADES = 18;
const SECONDS_PER_TURN = 22;
const EXTENT = 8.4; // the knot is about 7.5 units across; the rest is room to stretch

/** Points on a tube around the knot: x, y, z and how much each faces forward. */
function knot(rings: number, around: number) {
  const dots = new Float32Array(rings * around * 6);
  let at = 0;
  for (let i = 0; i < rings; i++) {
    const t = (i * TAU) / rings;
    const x = sin(t) + 2 * sin(2 * t), y = cos(t) - 2 * cos(2 * t), z = -sin(3 * t);
    const dx = cos(t) + 4 * cos(2 * t), dy = -sin(t) + 4 * sin(2 * t), dz = -3 * cos(3 * t);
    const flat = hypot(dx, dy), length = hypot(flat, dz);
    for (let j = 0; j < around; j++) {
      const a = (TAU * j) / around + 2 * t;
      const nx = (dy * cos(a) + ((dx * dz) / length) * sin(a)) / flat;
      const ny = (-dx * cos(a) + ((dy * dz) / length) * sin(a)) / flat;
      const nz = (-flat / length) * sin(a);
      dots.set([x + 0.71 * nx, y + 0.71 * ny, z + 0.71 * nz, nx, ny, nz], at);
      at += 6;
    }
  }
  return dots;
}

const rgb = (hex: string) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));

export function sculpture(figure: HTMLElement) {
  const canvas = figure.querySelector("canvas")!;
  const button = figure.querySelector("button")!;
  const context = canvas.getContext("2d");
  if (!context) return;
  const ctx = context;
  const still = matchMedia("(prefers-reduced-motion: reduce)");

  let dots = new Float32Array(0);
  let width = 0, height = 0, unit = 1;
  let shades: string[] = [];
  const rows: number[][] = Array.from({ length: SHADES }, () => []);

  let turn = 0.35;
  let playing = !still.matches, visible = false, frame = 0, last = 0;
  let pointer: { x: number; y: number } | null = null; // in page pixels
  let step = 1, pace = 16; // draw every second dot when frames arrive slowly
  let px = 0, py = 0, strength = 0, speed = 0; // the pull, in the shape's units

  function readColors() {
    const style = getComputedStyle(figure);
    const far = rgb(style.getPropertyValue("--shape-far").trim());
    const near = rgb(style.getPropertyValue("--shape-near").trim());
    shades = rows.map((_, i) => {
      const f = i / (SHADES - 1);
      return `rgb(${far.map((c, k) => round(c + (near[k]! - c) * f ** 1.25)).join(" ")} / ${(0.35 + 0.65 * f).toFixed(2)})`;
    });
  }

  function paint() {
    // The axis leans away from the viewer and drifts a little, so the knot has depth but never turns edge-on.
    // It also leans toward the pointer, so the whole shape follows and not only the dots beside it.
    const yaw = 0.5 + 0.14 * sin(turn * 2) + 0.06 * px * strength, tilt = -0.42 + 0.1 * cos(turn) - 0.06 * py * strength;
    const cr = cos(turn), sr = sin(turn), cy = cos(yaw), sy = sin(yaw), ct = cos(tilt), st = sin(tilt);
    const leanX = px * 0.1 * strength, leanY = py * 0.1 * strength;
    const size = max(0.55, unit * 0.0185) * (step > 1 ? 1.25 : 1);

    for (const row of rows) row.length = 0;
    for (let i = 0; i < dots.length; i += 6 * step) {
      const xa = dots[i]!, ya = dots[i + 1]!, z0 = dots[i + 2]!, na = dots[i + 3]!, nb = dots[i + 4]!;
      const x0 = cr * xa - sr * ya, y0 = sr * xa + cr * ya;
      const z1 = cy * z0 - sy * x0;
      const depth = ct * z1 + st * y0;
      const facing = ct * (cy * dots[i + 5]! - sy * (cr * na - sr * nb)) + st * (sr * na + cr * nb);
      const near = 1 + depth * 0.035;
      let x = (cy * x0 + sy * z0) * near + leanX;
      let y = (ct * y0 - st * z1) * near + leanY;
      if (strength > 0.002 || strength < -0.002) {
        const dx = px - x, dy = py - y;
        const share = pull(dx, dy, strength) * (0.9 + depth * 0.04);
        x += dx * share;
        y += dy * share;
      }
      const shade = 0.47 + 0.1 * depth + 0.3 * facing;
      rows[max(0, min(SHADES - 1, round(shade * (SHADES - 1))))]!.push(x * unit, y * unit);
    }

    ctx.clearRect(0, 0, width, height);
    ctx.save();
    ctx.translate(width / 2, height / 2);
    for (let i = 0; i < SHADES; i++) {
      const row = rows[i]!, r = size * (0.62 + 0.72 * (i / (SHADES - 1)));
      ctx.fillStyle = shades[i]!;
      ctx.beginPath();
      for (let j = 0; j < row.length; j += 2) {
        ctx.moveTo(row[j]! + r, row[j + 1]!);
        ctx.arc(row[j]!, row[j + 1]!, r, 0, TAU);
      }
      ctx.fill();
    }
    ctx.restore();
  }

  function tick(now: number) {
    const seconds = min(0.04, (now - last) / 1000);
    pace += (min(100, now - last) - pace) * 0.06;
    if (pace > 30) step = 2;
    last = now;
    turn = (turn + (TAU * seconds) / SECONDS_PER_TURN) % TAU;

    let target = 0;
    if (pointer) {
      const box = canvas.getBoundingClientRect();
      const x = (pointer.x - box.left - box.width / 2) / unit, y = (pointer.y - box.top - box.height / 2) / unit;
      const away = hypot(x, y);
      target = away < 5 ? 1 : max(0, 1 - (away - 5) / 2);
      // Start from where the pointer is, so the shape never lurches across from an old position.
      const follow = strength < 0.02 ? 1 : 1 - exp(-11 * seconds);
      if (target > 0) {
        px += (x - px) * follow;
        py += (y - py) * follow;
      }
    }
    [strength, speed] = spring(strength, speed, target, seconds);
    paint();
    frame = requestAnimationFrame(tick);
  }

  function sync() {
    cancelAnimationFrame(frame);
    const label = playing ? button.dataset.pause! : button.dataset.play!;
    button.setAttribute("aria-label", label);
    button.title = label;
    button.dataset.state = playing ? "playing" : "paused";
    if (!playing || !visible || document.hidden) return;
    last = performance.now();
    frame = requestAnimationFrame(tick);
  }

  function resize() {
    const ratio = min(devicePixelRatio || 1, 2);
    width = canvas.clientWidth;
    height = canvas.clientHeight;
    if (!width || !height) return;
    canvas.width = round(width * ratio);
    canvas.height = round(height * ratio);
    ctx.setTransform(canvas.width / width, 0, 0, canvas.height / height, 0, 0);
    unit = min(width, height) / EXTENT;
    const small = min(width, height) < 400;
    const wanted = small ? 190 * 32 : 280 * 42;
    if (dots.length !== wanted * 6) dots = small ? knot(190, 32) : knot(280, 42);
    paint();
  }

  readColors();
  new ResizeObserver(resize).observe(canvas);
  new IntersectionObserver(([entry]) => { visible = entry!.isIntersecting; sync(); }).observe(canvas);
  new MutationObserver(() => { readColors(); paint(); }).observe(document.documentElement, { attributeFilter: ["data-theme"] });
  document.addEventListener("visibilitychange", sync);
  still.addEventListener("change", () => { playing = !still.matches; sync(); });
  button.addEventListener("click", () => { playing = !playing; sync(); });

  // A mouse pulls from anywhere near the shape. A finger pulls while it touches the shape.
  const move = (e: PointerEvent) => { pointer = { x: e.clientX, y: e.clientY }; };
  const release = () => { pointer = null; };
  addEventListener("pointermove", (e) => { if (e.pointerType !== "touch" || pointer) move(e); }, { passive: true });
  canvas.addEventListener("pointerdown", move);
  for (const end of ["pointerup", "pointercancel"] as const) addEventListener(end, (e) => { if (e.pointerType === "touch") release(); });
  document.documentElement.addEventListener("pointerleave", release);
  addEventListener("blur", release);
}
