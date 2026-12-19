import { expect, test } from "@playwright/test";
import { strata } from "../src/i18n/strata";
import saved from "../src/data/strata.json" with { type: "json" };

const { policies, traces } = saved;

for (const lang of ["en", "es"] as const) {
  const home = lang === "en" ? "/" : "/es/";
  const s = strata[lang];
  test(`Strata benchmark and recorded failover work in ${lang}`, async ({ page }) => {
    await page.goto(home);
    await page.getByRole("link", { name: s.try }).click();
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(s.title);
    const policy = page.getByRole("combobox", { name: s.policy });
    await expect(policy).toHaveValue("learned_cascade_router");
    const results = page.locator(".comparison [role=status]");
    for (const p of policies) {
      await policy.selectOption(p.id);
      await expect(results.locator("dd:visible")).toHaveText([
        `${p.json+p.code+p.math} / 76`, `${Math.round(p.p50)} ms`,
        `${Math.round(p.p95)} ms`, `$${p.usd.toFixed(4)}`,
      ]);
    }
    await page.locator("summary").click();
    await expect(page.locator("tbody tr")).toHaveCount(4);
    const mode = page.getByRole("combobox", { name: s.scenario });
    for (const trace of traces) {
      await mode.selectOption(trace.scenario);
      const current = page.locator(".trace [data-choice]:visible");
      await expect(current.locator("li")).toHaveCount(trace.spans.length-1);
      await expect(current).toContainText(s.outcomes[trace.scenario as keyof typeof s.outcomes]);
      await expect(current.locator(".total")).toContainText(trace.spans[0]!.ms.toFixed(2));
    }
    await expect(page.getByText(s.attempts[1]!, {exact: true})).toBeVisible();
    await page.goto(home + "resume/");
    await expect(page.locator("main")).toContainText(s.title);
    await expect(page.locator("main")).not.toContainText("TopCut");
    await page.goto(home + "work/invoice-intelligence/");
    await expect(page.locator('a[href$="/docs/customer-delivery.md"]')).toHaveCount(1);
  });
}

test("Strata policy and simulation are keyboard accessible in high contrast", async ({ page }) => {
  await page.emulateMedia({forcedColors:"active"});
  await page.goto("/work/llmops-routing-gateway/");
  const policy = page.getByRole("combobox").first();
  await policy.focus();
  await page.keyboard.press("Home");
  await expect(policy).toHaveValue("static_strong");
  await expect(page.locator(".comparison dd:visible").first()).toHaveText("21 / 76");
  await page.getByRole("combobox").last().focus();
  await page.keyboard.press("End");
  await expect(page.locator(".trace [data-choice]:visible")).toContainText("Retry, 503");
});
