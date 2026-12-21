import { existsSync, readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { expect, test, type Page } from "@playwright/test";
import { en } from "../src/i18n/en";
import { es } from "../src/i18n/es";
import { all, pages } from "./pages";

const dist = fileURLToPath(new URL("../dist", import.meta.url));

const guideDir = fileURLToPath(new URL("../src/guides", import.meta.url));
const guideFiles = (readdirSync(guideDir, { recursive: true }) as string[]).filter((f) => f.endsWith(".md"));

const overflow = (page: Page) =>
  page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);

for (const path of all) {
  test(`${path} loads with complete metadata and no errors`, async ({ page }) => {
    const problems: string[] = [];
    page.on("console", (m) => m.type() === "error" && problems.push(m.text()));
    page.on("pageerror", (e) => problems.push(e.message));
    page.on("requestfailed", (r) => problems.push(r.url()));
    page.on("request", (r) => new URL(r.url()).hostname !== "localhost" && !r.url().startsWith("data:") && problems.push(`external request: ${r.url()}`));
    const response = await page.goto(path, { waitUntil: "networkidle" });
    expect(response?.status()).toBe(200);
    const lang = path.startsWith("/es/") ? "es" : "en";
    await expect(page.locator("html")).toHaveAttribute("lang", lang);
    await expect(page.locator("h1")).toHaveCount(1);
    expect((await page.title()).length).toBeGreaterThan(15);
    const description = await page.locator('meta[name="description"]').getAttribute("content");
    expect(description!.length).toBeGreaterThan(50);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", `https://edyzero.github.io${path}`);
    await expect(page.locator('link[rel="alternate"]')).toHaveCount(3);
    expect(problems).toEqual([]);
  });
}

test("the hero says who, what and where to go next", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Edy De Rosas");
  await expect(page.getByText(en.home.role, { exact: true })).toBeVisible();
  await page.getByRole("link", { name: en.ui.viewWork }).click();
  await expect(page).toHaveURL(/#work$/);
  await expect(page.getByRole("heading", { name: en.home.workTitle })).toBeInViewport();
});

test("navigation reaches each section and case study", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("link", { name: en.home.invoice.link }).click();
  await expect(page.getByRole("heading", { level: 1, name: en.invoice.title })).toBeVisible();
  const nav = page.getByRole("navigation", { name: en.ui.nav });
  await nav.getByRole("link", { name: en.ui.about }).click();
  await expect(page).toHaveURL(/\/#about$/);
  await nav.getByRole("link", { name: en.ui.resume }).click();
  await expect(page.getByRole("heading", { level: 1, name: en.resume.title })).toBeVisible();
  await expect(nav.getByRole("link", { name: en.ui.resume })).toHaveAttribute("aria-current", "page");
});

test("the language link keeps you on the same page", async ({ page }) => {
  for (const p of pages) {
    await page.goto(p.en);
    await page.getByRole("link", { name: en.ui.otherLanguage, exact: true }).click();
    await expect(page).toHaveURL(p.es);
    await page.getByRole("link", { name: es.ui.otherLanguage, exact: true }).click();
    await expect(page).toHaveURL(p.en);
  }
});

test("the theme follows the system, then the saved choice", async ({ page }) => {
  await page.emulateMedia({ colorScheme: "dark" });
  await page.goto("/");
  const html = page.locator("html");
  const button = page.getByRole("button", { name: en.ui.theme });
  await expect(html).toHaveAttribute("data-theme", "dark");
  await expect(button).toHaveAttribute("aria-pressed", "true");
  await button.click();
  await expect(html).toHaveAttribute("data-theme", "light");
  await page.goto("/resume/");
  await expect(html).toHaveAttribute("data-theme", "light");
});

test("the résumé downloads as a PDF", async ({ page }) => {
  await page.goto("/resume/");
  const [download] = await Promise.all([page.waitForEvent("download"), page.getByRole("link", { name: en.resume.download }).click()]);
  expect(download.suggestedFilename()).toBe("Edy-De-Rosas-Resume.pdf");
  expect(readFileSync((await download.path())!).subarray(0, 5).toString()).toBe("%PDF-");
});

test("contact links are correct", async ({ page }) => {
  await page.goto("/");
  const footer = page.locator("footer");
  await expect(footer.locator('a[href^="mailto:"]')).toHaveAttribute("href", "mailto:edyzero@gmail.com");
  await expect(footer.getByRole("link", { name: "LinkedIn" })).toHaveAttribute("href", "https://www.linkedin.com/in/edyderosas/");
  await expect(footer.getByRole("link", { name: "GitHub" })).toHaveAttribute("href", "https://github.com/Edyzero");
});

for (const [lang, path, s] of [["en", pages[1]!.en, en], ["es", pages[1]!.es, es]] as const) {
  test(`invoice demo works in ${lang}`, async ({ page }) => {
    const d = s.invoice.demo;
    await page.goto(path);
    const verdict = page.getByRole("status");
    await expect(verdict).toContainText(d.review);
    await page.getByRole("button", { name: d.fixTotal }).click();
    await expect(verdict).toContainText(d.ready);
    await expect(page.getByText(d.readyNote)).toBeVisible();
    await page.getByRole("button", { name: d.hide }).click();
    await expect(verdict).toContainText(d.reject);
    await page.getByRole("button", { name: d.raiseAll }).click();
    await expect(page.locator('[data-check="lines"]')).toContainText("7,862.08");
    await expect(verdict).toContainText(d.review);
    await page.getByRole("button", { name: d.reuse }).click();
    await expect(page.locator(".failed")).toHaveCount(1);
    await page.getByRole("button", { name: d.reset }).click();
    await expect(page.getByLabel(d.total)).toHaveValue("9,720.25");
    await page.getByLabel(d.total).fill("9434.50");
    await expect(verdict).toContainText(d.ready);
    // Text typed into the form is shown as text, never as markup.
    await page.getByLabel(d.po).fill("<img src=x>");
    await expect(page.locator('[data-check="po"] .why')).toContainText("<IMG SRC=X>");
    await expect(page.locator('[data-check="po"] img')).toHaveCount(0);
  });
}

test("population picker works from the keyboard", async ({ page }) => {
  await page.goto("/work/public-evidence-lab/");
  const slider = page.getByRole("slider", { name: en.evidence.demo.year });
  await expect(page.locator("output")).toHaveText("India had 41,960,791 more people than China.");
  await slider.focus();
  await page.keyboard.press("Home");
  await expect(page.locator('[data-out="year"]')).toHaveText("2000");
  await expect(page.locator("output")).toContainText("China had");
  await page.keyboard.press("ArrowRight");
  await expect(page.locator('[data-out="year"]')).toHaveText("2001");
});

test("keyboard: skip link first, every control reachable, focus visible", async ({ page, browserName }) => {
  test.skip(browserName === "webkit", "Safari skips links on Tab unless the reader turns that on.");
  await page.goto("/work/invoice-intelligence/");
  await page.keyboard.press("Tab");
  await expect(page.getByRole("link", { name: en.ui.skip })).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page.locator("main")).toBeFocused();
  await page.goto("/work/invoice-intelligence/");
  const total = await page.locator("a:visible, button:visible, input:visible, textarea:visible, .scroll").count();
  const seen = new Set<string>();
  for (let i = 0; i < total + 12; i++) {
    await page.keyboard.press("Tab");
    const state = await page.evaluate(() => {
      const el = document.activeElement as HTMLElement | null;
      if (!el || el === document.body) return null;
      const all = [...document.querySelectorAll("a, button, input, textarea, .scroll")];
      return { index: String(all.indexOf(el)), outline: getComputedStyle(el).outlineStyle };
    });
    if (!state) break;
    expect(state.outline).not.toBe("none");
    seen.add(state.index);
  }
  expect(seen.size).toBeGreaterThanOrEqual(total);
});

test("content and links work without JavaScript", async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  const page = await context.newPage();
  for (const path of all) {
    await page.goto(path);
    await expect(page.locator("h1")).toBeVisible();
    await expect(page.locator("#theme")).toBeHidden();
  }
  await page.goto(pages[1]!.en);
  await expect(page.getByText(en.invoice.demo.noscript)).toBeVisible();
  await context.close();
});

test("no page scrolls sideways at any supported size", async ({ page }) => {
  test.setTimeout(60_000);
  for (const path of all) {
    await page.goto(path);
    for (const [width, height] of [[320, 640], [360, 780], [390, 844], [768, 1024], [1024, 768], [1280, 800], [1440, 900], [1920, 1080], [844, 390]] as const) {
      await page.setViewportSize({ width, height });
      expect(await overflow(page), `${path} at ${width}`).toBeLessThanOrEqual(0);
    }
  }
});

test("text at 200% still fits", async ({ page }) => {
  for (const path of all) {
    // Larger text only, on a phone.
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto(path);
    await page.evaluate(() => (document.documentElement.style.fontSize = "200%"));
    expect(await overflow(page), `${path}, large text`).toBeLessThanOrEqual(0);
    // Approximate 200% zoom by halving the CSS viewport of a 1280 by 800 window.
    await page.evaluate(() => (document.documentElement.style.fontSize = ""));
    await page.setViewportSize({ width: 640, height: 400 });
    expect(await overflow(page), `${path}, zoomed`).toBeLessThanOrEqual(0);
  }
});

test("digits in columns share one width, so amounts line up", async ({ page }) => {
  await page.goto("/");
  const widths = await page.locator("dl dd").first().evaluate((cell) => {
    const span = cell.appendChild(document.createElement("span"));
    return [..."0123456789"].map((digit) => {
      span.textContent = digit.repeat(20);
      return Math.round(span.getBoundingClientRect().width);
    });
  });
  expect(new Set(widths).size).toBe(1);
});

test("reduced motion removes the hero animation", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  expect(await page.evaluate(() => document.getAnimations().length)).toBe(0);
});

test("unknown addresses get the 404 page, old addresses still work", async ({ page }) => {
  const response = await page.goto("/nothing-here/");
  expect(response?.status()).toBe(404);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(en.notFound.title);
  await page.goto("/es.html");
  await expect(page).toHaveURL("/es/");
});

test("every internal link and file in the build exists", () => {
  const files = (readdirSync(dist, { recursive: true }) as string[]).filter((f) => f.endsWith(".html"));
  const missing: string[] = [];
  for (const file of files) {
    const html = readFileSync(join(dist, file), "utf8");
    const self = "/" + file.replace(/index\.html$/, "");
    for (const [, link] of html.matchAll(/\s(?:href|src)="([^"]+)"/g)) {
      const url = new URL(link!, `https://edyzero.github.io${self}`);
      if (url.origin !== "https://edyzero.github.io") continue;
      const target = join(dist, url.pathname, url.pathname.endsWith("/") ? "index.html" : "");
      if (!existsSync(target)) missing.push(`${file} -> ${link}`);
      else if (url.hash && !readFileSync(target, "utf8").includes(`id="${url.hash.slice(1)}"`)) missing.push(`${file} -> ${link}`);
    }
  }
  expect(files.length).toBeGreaterThan(8);
  expect(missing).toEqual([]);
});

test("the agent approval steps are not tied to an employer", () => {
  for (const text of [en, es]) expect(JSON.stringify(text.home.enterprise)).not.toMatch(/JPMorgan|Chase/);
});

test("published text avoids the habits this site decided against", () => {
  const text = JSON.stringify(en) + JSON.stringify(es) + guideFiles.map((f) => readFileSync(join(guideDir, f), "utf8")).join("");
  for (const bad of ["—", "→", "·", "…", "seamless", "cutting-edge", "leverage", "passionate", "TODO"]) expect(text, bad).not.toContain(bad);
});
