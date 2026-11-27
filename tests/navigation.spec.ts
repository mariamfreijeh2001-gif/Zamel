import { expect, test } from "@playwright/test";

test.beforeEach(async ({ page }) => {
  // Instant scrolling keeps element hit-testing deterministic in tests.
  await page.addInitScript(() => {
    document.addEventListener("DOMContentLoaded", () => {
      document.documentElement.style.scrollBehavior = "auto";
    });
  });
});

test("locale switcher keeps the current page", async ({ page }) => {
  await page.goto("/en/product/contracts");
  await page.locator('header a[hreflang="ar"]').click();
  await expect(page).toHaveURL(/\/ar\/product\/contracts$/);
  await expect(page.locator("html")).toHaveAttribute("dir", "rtl");
});

test("article links to its counterpart in the other language", async ({ page }) => {
  await page.goto("/ar/resources/manage-multiple-clients");
  await page.getByRole("link", { name: "اقرأ هذا الموضوع بالإنجليزية" }).click();
  await expect(page).toHaveURL(/\/en\/resources\/manage-multiple-clients$/);
});

test("desktop mega menu opens with the keyboard and links work", async ({ page, isMobile }) => {
  test.skip(isMobile, "desktop only");
  await page.goto("/en");
  const button = page.getByRole("button", { name: "Product" }).first();
  await button.focus();
  await page.keyboard.press("Enter");
  await expect(button).toHaveAttribute("aria-expanded", "true");
  await page.getByRole("link", { name: /Contracts/ }).first().click();
  await expect(page).toHaveURL(/\/en\/product\/contracts$/);
});

test("mobile menu opens, expands groups and navigates", async ({ page, isMobile }) => {
  test.skip(!isMobile, "mobile only");
  await page.goto("/en/pricing");
  await page.getByRole("button", { name: "Open menu" }).click();
  await expect(page.locator("#mobile-menu")).toBeVisible();
  await page.getByRole("link", { name: "About", exact: true }).click();
  await expect(page).toHaveURL(/\/en\/about$/);
  await expect(page.locator("#mobile-menu")).toBeHidden();
});

test("journey explorer is keyboard operable", async ({ page }) => {
  await page.goto("/en/how-it-works");
  const first = page.getByRole("tab", { name: /Inquiry/ }).first();
  await first.scrollIntoViewIfNeeded();
  await first.focus();
  await page.keyboard.press("ArrowRight");
  await expect(page.getByRole("tab", { name: /Client/ }).first()).toHaveAttribute("aria-selected", "true");
  await page.getByRole("button", { name: "Next stage" }).click();
  await expect(page.getByRole("tab", { name: /Proposal/ }).first()).toHaveAttribute("aria-selected", "true");
});

test("before/after comparison toggles", async ({ page }) => {
  await page.goto("/en/how-it-works");
  const after = page.getByRole("button", { name: "With Zameel" });
  await after.scrollIntoViewIfNeeded();
  await after.click();
  await expect(after).toHaveAttribute("aria-pressed", "true");
});
