// Renders public/og.png and public/og-es.png from the built home page, and the résumé PDF from the résumé page.
// Run after a build: npm run build && npm run images
import { fileURLToPath } from "node:url";
import { preview } from "astro";
import { chromium } from "@playwright/test";

const server = await preview({ root: fileURLToPath(new URL("..", import.meta.url)), server: { port: 4331 }, logLevel: "error" });
const browser = await chromium.launch({ executablePath: process.env.PW_EXE || undefined });
for (const [path, file] of [["/", "og.png"], ["/es/", "og-es.png"]]) {
  const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, reducedMotion: "reduce", colorScheme: "light", bypassCSP: true });
  await page.goto(`http://localhost:4331${path}`, { waitUntil: "networkidle" });
  await page.addStyleTag({
    content: `
      body > header, .hero .links, .hero .facts, .sculpture button { display: none !important; }
      .hero { height: 630px; overflow: hidden; padding: 0 40px 0 64px !important; grid-template-columns: 560px 1fr !important; gap: 24px !important; }
      .hero h1 { font-size: 88px !important; }
      .hero .role { font-size: 30px; } .hero .lede { font-size: 25px; }`,
  });
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: `public/${file}` });
}
const resume = await browser.newPage({ colorScheme: "light" });
await resume.goto("http://localhost:4331/resume/", { waitUntil: "networkidle" });
await resume.evaluate(() => document.fonts.ready);
await resume.pdf({ path: "public/Edy-De-Rosas-Resume.pdf", format: "Letter", margin: { top: "0.45in", bottom: "0.4in", left: "0.65in", right: "0.65in" }, tagged: true });
await browser.close();
await server.stop();
