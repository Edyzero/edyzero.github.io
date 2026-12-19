// Renders public/og.png and public/og-es.png from the built home page.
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
      body > header, .hero .links, .hero .facts, .hero figcaption { display: none !important; }
      .hero { height: 630px; overflow: hidden; padding: 0 !important; grid-template-columns: 500px 1fr !important; align-items: center !important; }
      .intro { padding: 0 48px 0 64px !important; }
      .hero h1 { font-size: 88px !important; }
      .hero .role { font-size: 30px; } .hero .lede { font-size: 25px; }
      .below dl { grid-column: 2; }`,
  });
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: `public/${file}` });
}
await browser.close();
await server.stop();
