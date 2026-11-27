import { expect, test } from "@playwright/test";

const locales = ["en", "ar"] as const;
const routes = ["", "/product", "/product/invoicing", "/solutions", "/solutions/agencies", "/how-it-works", "/pricing", "/about", "/contact", "/get-started", "/faq", "/help", "/resources", "/resources/manage-multiple-clients", "/legal", "/legal/terms"];

for (const locale of locales) {
  test.describe(`${locale} routes`, () => {
    for (const route of routes) {
      test(`${locale}${route || "/"} renders with one h1 and correct direction`, async ({ page }) => {
        const response = await page.goto(`/${locale}${route}`);
        expect(response?.status()).toBe(200);
        await expect(page.locator("h1")).toHaveCount(1);
        await expect(page.locator("html")).toHaveAttribute("dir", locale === "ar" ? "rtl" : "ltr");
        await expect(page.locator("html")).toHaveAttribute("lang", locale);
        await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", new RegExp(`/${locale}${route.replace(/\//g, "\\/")}$`));
        await expect(page.locator('link[rel="alternate"][hreflang="x-default"]')).toHaveCount(1);
      });
    }
  });
}

test("root redirects to a locale", async ({ page }) => {
  await page.goto("/");
  await expect(page).toHaveURL(/\/(en|ar)$/);
});

test("unknown routes return a localized 404", async ({ page }) => {
  const response = await page.goto("/ar/this-page-does-not-exist");
  expect(response?.status()).toBe(404);
  await expect(page.locator("h1")).toContainText("لم نعثر");
});

test("sitemap and robots are served", async ({ request }) => {
  const sitemap = await request.get("/sitemap.xml");
  expect(sitemap.status()).toBe(200);
  const body = await sitemap.text();
  expect(body).toContain("/en/product/client-management");
  expect(body).toContain("/ar/resources/");
  expect(body).toContain('hreflang="x-default"');
  const robots = await request.get("/robots.txt");
  expect(await robots.text()).toContain("Sitemap:");
});

test("structured data is valid JSON", async ({ page }) => {
  await page.goto("/en");
  const scripts = await page.locator('script[type="application/ld+json"]').allTextContents();
  expect(scripts.length).toBeGreaterThan(0);
  for (const s of scripts) {
    const parsed = JSON.parse(s) as unknown;
    expect(parsed).toBeTruthy();
  }
});
