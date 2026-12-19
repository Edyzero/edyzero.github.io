import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

// The theme script runs inline before first paint, so the content policy has to list its hash.
const themeInit = readFileSync(new URL("./src/scripts/theme-init.js", import.meta.url));
const themeHash = `sha256-${createHash("sha256").update(themeInit).digest("base64")}`;

export default defineConfig({
  site: "https://edyzero.github.io",
  trailingSlash: "always",
  build: { format: "directory" },
  markdown: { syntaxHighlight: false },
  integrations: [sitemap({ i18n: { defaultLocale: "en", locales: { en: "en", es: "es" } } })],
  security: {
    csp: {
      directives: ["default-src 'none'", "img-src 'self' data:", "font-src 'self'", "connect-src 'self'", "base-uri 'none'", "form-action 'none'"],
      scriptDirective: { hashes: [themeHash] },
    },
  },
});
