import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { expect, test } from "@playwright/test";
import { benchmark } from "../src/data/benchmark";
import { en } from "../src/i18n/en";
import { es } from "../src/i18n/es";
import { site } from "../src/site";
import { all, pages } from "./pages";

const dir = (path: string) => fileURLToPath(new URL(`../${path}`, import.meta.url));
const read = (path: string) => readFileSync(join(dir("dist"), path, "index.html"), "utf8");
const person = "https://edyzero.com/#person";

type Node = Record<string, any>;
const schema = (path: string): Node[] => {
  const json = read(path).match(/<script type="application\/ld\+json">(.*?)<\/script>/s)?.[1];
  return json ? JSON.parse(json)["@graph"] : [];
};

test("one record describes Edy, and every project and guide points to it", () => {
  for (const [path, s] of [["/", en], ["/es/", es]] as const) {
    const profile = schema(path).find((n) => n["@type"] === "ProfilePage")!;
    expect(profile.mainEntity).toMatchObject({ "@id": person, name: "Edy De Rosas", jobTitle: s.resume.jobs[0]!.role, description: s.bio, sameAs: [site.linkedin, site.github] });
  }
  for (const path of all.filter((p) => /\/(work|guides)\/.+/.test(p))) {
    const [node] = schema(path);
    expect(node!.author["@id"], path).toBe(person);
    expect(node!.url, path).toBe(`https://edyzero.com${path}`);
  }
});

test("the text for the shared preview image names Edy and his role, not another picture", () => {
  for (const [paths, s] of [[pages.map((p) => p.en), en], [pages.map((p) => p.es), es]] as const) {
    expect(s.ui.previewAlt.toLowerCase()).toContain(`${site.name}, ${s.home.role}`.toLowerCase());
    for (const path of paths) expect(read(path), path).toContain(`<meta property="og:image:alt" content="${s.ui.previewAlt}">`);
  }
});

test("guides exist in both languages, show their answer first and match the benchmark", async ({ page }) => {
  const names = (lang: string) => readdirSync(dir(`src/guides/${lang}`)).sort();
  expect(names("es")).toEqual(names("en"));
  expect(names("en").length).toBe(pages.filter((p) => /\/guides\/.+/.test(p.en)).length);
  for (const path of ["/guides/rules-or-llm-for-invoices/", "/es/guides/rules-or-llm-for-invoices/"]) {
    await page.goto(path);
    await expect(page.locator("main h2").first()).toHaveAttribute("id", "answer");
    const cells = await page.locator(".guide table").first().locator("tbody tr").evaluateAll((rows) => rows.map((r) => [...r.children].slice(1).map((c) => c.textContent)));
    const expected = ["f1All", "f1New", "moneyNew", "latency"].map((key) => benchmark.find((b) => b.key === key)!).map((b) => [b.rules, b.model]);
    expect(cells).toEqual(expected);
  }
});

test("guides are reachable from the menu and the home page", async ({ page }) => {
  await page.goto("/");
  const nav = page.getByRole("navigation", { name: en.ui.nav });
  await nav.getByRole("link", { name: en.ui.guides }).click();
  await expect(page.getByRole("heading", { level: 1, name: en.guides.title })).toBeVisible();
  await expect(nav.getByRole("link", { name: en.ui.guides })).toHaveAttribute("aria-current", "page");
  await page.goto("/");
  await page.locator('section[aria-labelledby="guides"] a').first().click();
  await expect(nav.getByRole("link", { name: en.ui.guides })).toHaveAttribute("aria-current", "true");
});

test("Google can confirm who owns the site", async ({ request }) => {
  const file = readdirSync(dir("public")).find((f) => /^google[0-9a-f]+\.html$/.test(f))!;
  expect(await (await request.get(`/${file}`)).text()).toContain(`google-site-verification: ${file}`);
});

test("crawlers are allowed, every page is in the sitemap and the IndexNow key is served", async ({ request }) => {
  const robots = await (await request.get("/robots.txt")).text();
  for (const bot of ["*", "Bingbot", "OAI-SearchBot", "PerplexityBot", "Claude-SearchBot"]) expect(robots).toContain(`User-agent: ${bot}`);
  expect(robots).not.toContain("Disallow");
  const sitemap = await (await request.get("/sitemap-0.xml")).text();
  for (const path of all) expect(sitemap).toContain(`<loc>https://edyzero.com${path}</loc>`);
  const key = readdirSync(dir("public")).find((f) => /^[0-9a-f]{32}\.txt$/.test(f))!;
  expect((await (await request.get(`/${key}`)).text()).trim()).toBe(key.slice(0, -4));
});

test("the sitemap dates each guide with the day it last changed, and no other page", async ({ request }) => {
  const sitemap = await (await request.get("/sitemap-0.xml")).text();
  for (const path of all) {
    const entry = sitemap.split("<url>").find((part) => part.startsWith(`<loc>https://edyzero.com${path}</loc>`))!;
    const date = entry.match(/<lastmod>(\d{4}-\d{2}-\d{2})/)?.[1];
    expect(date, path).toBe(/\/guides\/.+/.test(path) ? schema(path)[0]!.dateModified : undefined);
  }
});

test("the résumé PDF fits on one page", () => {
  const pdf = readFileSync(new URL(`../public${site.resumePdf}`, import.meta.url), "latin1");
  expect(pdf.match(/\/Type\s*\/Page\b(?!s)/g)).toHaveLength(1);
});
