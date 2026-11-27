import { expect, test } from "@playwright/test";

test("early-access form validates required fields", async ({ page }) => {
  await page.goto("/en/get-started");
  await page.getByRole("button", { name: "Send request" }).click();
  await expect(page.getByText("This field is required.").first()).toBeVisible();
  await expect(page.locator('input[name="name"]')).toBeFocused();
});

test("early-access form submits and reports delivery state", async ({ page }) => {
  await page.goto("/ar/get-started");
  await page.fill('input[name="name"]', "اختبار");
  await page.fill('input[name="email"]', "test@example.com");
  await page.selectOption('select[name="country"]', "QA");
  await page.check('input[name="businessType"][value="agency"]');
  await page.check('input[name="consent"]');
  const [response] = await Promise.all([
    page.waitForResponse((r) => r.url().includes("/api/lead")),
    page.getByRole("button", { name: "إرسال الطلب" }).click(),
  ]);
  // 200 when a webhook (or non-production fallback) is configured, 503 when the webhook is missing in production.
  expect([200, 503]).toContain(response.status());
  if (response.status() === 200) {
    await expect(page.getByRole("status")).toBeVisible();
  } else {
    await expect(page.locator("form [role=alert]")).toBeVisible();
  }
});

test("lead API rejects invalid payloads and ignores honeypot submissions", async ({ request }) => {
  const invalid = await request.post("/api/lead", { data: { name: "", email: "nope", country: "", businessType: "", consent: false, locale: "en", source: "contact" } });
  expect(invalid.status()).toBe(422);
  const bot = await request.post("/api/lead", { data: { name: "Bot", email: "bot@example.com", country: "QA", businessType: "other", consent: true, website: "http://spam", locale: "en", source: "contact" } });
  expect(bot.status()).toBe(200);
  expect(await bot.json()).toEqual({ ok: true });
});
