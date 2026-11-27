// Captures full-page screenshots of key routes for visual QA.
// Usage: node scripts/screenshots.mjs <baseUrl> <outDir>
import { chromium } from "playwright";
import path from "node:path";
import { mkdir } from "node:fs/promises";

const base = process.argv[2] ?? "http://localhost:3000";
const out = process.argv[3] ?? "screenshots";
await mkdir(out, { recursive: true });

const routes = ["/", "/product", "/product/invoicing", "/solutions/agencies", "/how-it-works", "/pricing", "/about", "/contact", "/faq", "/help", "/resources", "/resources/manage-multiple-clients", "/legal/terms", "/does-not-exist"];
const viewports = { desktop: { width: 1366, height: 900 }, mobile: { width: 390, height: 844 } };

const browser = await chromium.launch({ executablePath: "/opt/pw-browsers/chromium" });
const errors = [];
try {
  for (const locale of ["en", "ar"]) {
    for (const [vp, size] of Object.entries(viewports)) {
      const context = await browser.newContext({ viewport: size, deviceScaleFactor: 1, reducedMotion: "no-preference" });
      const page = await context.newPage();
      page.on("pageerror", (e) => errors.push(`${locale}${vp}: ${e.message}`));
      page.on("console", (m) => { if (m.type() === "error") errors.push(`${locale} ${vp} console: ${m.text()}`); });
      for (const route of routes) {
        const url = `${base}/${locale}${route === "/" ? "" : route}`;
        const res = await page.goto(url, { waitUntil: "networkidle" });
        const name = `${locale}-${vp}-${route === "/" ? "home" : route.replace(/\//g, "_").replace(/^_/, "")}.png`;
        // Let reveal animations settle: scroll through the page.
        await page.evaluate(async () => {
          document.documentElement.style.scrollBehavior = "auto";
          const h = document.body.scrollHeight;
          for (let y = 0; y < h; y += 600) { window.scrollTo(0, y); await new Promise((r) => setTimeout(r, 60)); }
          window.scrollTo(0, 0);
        });
        await page.waitForTimeout(500);
        await page.screenshot({ path: path.join(out, name), fullPage: true });
        console.log(res?.status(), name);
      }
      await context.close();
    }
  }
} finally {
  await browser.close();
}
if (errors.length) { console.log("\nBrowser errors:\n" + errors.join("\n")); }
