import { expect, test, type Page } from "@playwright/test";
import { en } from "../src/i18n/en";
import { pull, spring } from "../src/scripts/pull";

test("a dot beside the pointer moves most of the way, a distant one stays put", () => {
  expect(pull(0.1, 0, 1)).toBeGreaterThan(0.7);
  expect(pull(0.1, 0, 1)).toBeLessThan(1); // never past the pointer
  expect(pull(1.5, 0, 1)).toBeLessThan(pull(0.5, 0, 1));
  expect(pull(7, 0, 1)).toBeLessThan(0.01);
  expect(pull(0.1, 0, 0)).toBe(0);
});

test("the pull takes hold quickly, wobbles once released and then settles", () => {
  let value = 0, speed = 0, lowest = 0;
  const run = (target: number, seconds: number) => {
    for (let t = 0; t < seconds; t += 1 / 60) {
      [value, speed] = spring(value, speed, target, 1 / 60);
      lowest = Math.min(lowest, value);
    }
  };
  run(1, 0.4);
  expect(value).toBeGreaterThan(0.8);
  run(1, 2);
  expect(value).toBeCloseTo(1, 2);
  run(0, 3);
  expect(lowest).toBeLessThan(-0.05);
  expect(Math.abs(value)).toBeLessThan(0.01);
});

const canvas = ".sculpture canvas";
const picture = (page: Page) => page.locator(canvas).evaluate((c) => (c as HTMLCanvasElement).toDataURL());
/** The middle of everything painted, from 0 at the left to 1 at the right. */
const middle = (page: Page) =>
  page.locator(canvas).evaluate((c) => {
    const { width, height } = c as HTMLCanvasElement;
    const data = (c as HTMLCanvasElement).getContext("2d")!.getImageData(0, 0, width, height).data;
    let sum = 0, total = 0;
    for (let i = 3; i < data.length; i += 4) {
      sum += data[i]! * (((i - 3) / 4) % width);
      total += data[i]!;
    }
    return sum / total / width;
  });

test("the shape spins on its own and the button stops it", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator("main")).not.toContainText(/drag/i);
  const first = await picture(page);
  await expect.poll(() => picture(page)).not.toBe(first);
  await page.getByRole("button", { name: en.ui.pauseShape }).click();
  const play = page.getByRole("button", { name: en.ui.playShape });
  await expect(play).toBeVisible();
  const stopped = await picture(page);
  await page.waitForTimeout(300);
  expect(await picture(page)).toBe(stopped);
  await play.click();
  await expect.poll(() => picture(page)).not.toBe(stopped);
});

test("the shape follows the pointer and lets go when it leaves", async ({ page }) => {
  await page.goto("/");
  const box = (await page.locator(canvas).boundingBox())!;
  const point = (x: number) => page.mouse.move(box.x + box.width * x, box.y + box.height / 2, { steps: 5 });
  await point(0.95);
  await expect.poll(() => middle(page)).toBeGreaterThan(0.55);
  await point(0.05);
  await expect.poll(() => middle(page)).toBeLessThan(0.45);
  await page.mouse.move(5, 5);
  await expect.poll(async () => Math.abs((await middle(page)) - 0.5)).toBeLessThan(0.04);
});

test("the shape starts still when the reader prefers reduced motion", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await expect(page.getByRole("button", { name: en.ui.playShape })).toBeVisible();
  const first = await picture(page);
  await page.waitForTimeout(300);
  expect(await picture(page)).toBe(first);
});
