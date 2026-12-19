import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";
import { all } from "./pages";

for (const theme of ["light", "dark"] as const)
  for (const path of [...all, "/nothing-here/"])
    test(`${path} has no axe violations in ${theme}`, async ({ browser }) => {
      // axe injects a script, so this context turns the page's content policy off.
      const context = await browser.newContext({ colorScheme: theme, reducedMotion: "reduce", bypassCSP: true });
      const page = await context.newPage();
      await page.goto(path);
      const { violations } = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa", "best-practice"]).analyze();
      expect(violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target).join(", ")}`)).toEqual([]);
      await context.close();
    });
