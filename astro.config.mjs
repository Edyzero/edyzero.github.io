import { createHash } from "node:crypto";
import { readFileSync, readdirSync } from "node:fs";
import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

// The theme script runs inline before first paint, so the content policy has to list its hash.
const themeInit = readFileSync(new URL("./src/scripts/theme-init.js", import.meta.url));
const themeHash = `sha256-${createHash("sha256").update(themeInit).digest("base64")}`;

const site = "https://edyzero.com";

// Guides carry the day they were published or last updated. No other page has a true date, so no other page gets one.
const guideDates = new Map(
  ["en", "es"].flatMap((lang) => {
    const folder = new URL(`./src/guides/${lang}/`, import.meta.url);
    return readdirSync(folder).map((file) => {
      const fields = readFileSync(new URL(file, folder), "utf8").split("---")[1];
      const date = fields.match(/^updated: *(\S+)/m) ?? fields.match(/^published: *(\S+)/m);
      return [`${site}${lang === "en" ? "" : `/${lang}`}/guides/${file.replace(/\.md$/, "")}/`, date[1]];
    });
  }),
);

export default defineConfig({
  site,
  trailingSlash: "always",
  build: { format: "directory" },
  markdown: { syntaxHighlight: false },
  integrations: [
    sitemap({
      i18n: { defaultLocale: "en", locales: { en: "en", es: "es" } },
      serialize: (page) => ({ ...page, lastmod: guideDates.get(page.url) }),
    }),
  ],
  security: {
    csp: {
      directives: ["default-src 'none'", "img-src 'self' data:", "font-src 'self'", "connect-src 'self'", "base-uri 'none'", "form-action 'none'"],
      scriptDirective: { hashes: [themeHash] },
    },
  },
});
