// Generates static Open Graph images and the apple touch icon with the pre-installed Chromium.
// Usage: node scripts/generate-og.mjs
import { chromium } from "playwright";
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";

const out = path.join(process.cwd(), "public");
await mkdir(path.join(out, "og"), { recursive: true });

const fontCss = `
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@500;600;700&family=IBM+Plex+Sans+Arabic:wght@500;700&display=swap');
`;

const variants = {
  en: {
    dir: "ltr",
    font: "'Inter', system-ui, sans-serif",
    eyebrow: "Business & client management for the Middle East",
    title: "Your business.<br/>Better connected.",
    sub: "Clients · Projects · Proposals · Contracts · Invoices · Scheduling",
    logo: "zameel",
  },
  ar: {
    dir: "rtl",
    font: "'IBM Plex Sans Arabic', system-ui, sans-serif",
    eyebrow: "منصة إدارة الأعمال والعملاء في الشرق الأوسط",
    title: "أعمالك،<br/>بتنظيم أفضل.",
    sub: "العملاء · المشاريع · عروض الخدمات · العقود · الفواتير · الجدولة",
    logo: "زميل",
  },
};

function html(v) {
  return `<!doctype html><html lang="${v.dir === "rtl" ? "ar" : "en"}" dir="${v.dir}"><head><meta charset="utf-8"><style>${fontCss}
  html,body{margin:0;width:1200px;height:630px;background:#ffffff;font-family:${v.font};color:#1d1d1f;overflow:hidden}
  .wrap{position:relative;width:1200px;height:630px;padding:72px 80px;box-sizing:border-box;display:flex;flex-direction:column;justify-content:space-between}
  .grid{display:none}
  .glow{position:absolute;width:560px;height:560px;border-radius:50%;background:rgba(124,58,237,.10);filter:blur(120px);inset-inline-end:-140px;top:-180px}
  .logo{display:flex;align-items:baseline;gap:10px;font-weight:700;font-size:40px;letter-spacing:${v.dir === "ltr" ? "-0.02em" : "0"}}
  .dot{width:12px;height:12px;border-radius:50%;background:#7c3aed;display:inline-block}
  .eyebrow{font-size:20px;color:#7c3aed;font-weight:600;margin-bottom:20px}
  h1{font-size:${v.dir === "ltr" ? "80px" : "76px"};line-height:1.05;margin:0;font-weight:700;letter-spacing:${v.dir === "ltr" ? "-0.02em" : "0"}}
  .sub{font-size:22px;color:#52525b;margin-top:24px;font-weight:500;line-height:1.4}
  .card{position:absolute;inset-inline-end:80px;bottom:72px;width:300px;background:#fff;border:1px solid #e4e4e7;border-radius:16px;padding:22px;box-shadow:0 24px 48px -24px rgba(29,29,31,.18)}
  .row{display:flex;justify-content:space-between;align-items:center;padding:10px 0;border-bottom:1px solid #f4f4f5;font-size:16px}
  .row:last-child{border-bottom:0}
  .pill{background:#dcfce7;color:#15803d;border-radius:999px;padding:4px 10px;font-size:13px;font-weight:700}
  .pill.amber{background:#fef3c7;color:#b45309}
  </style></head><body><div class="wrap"><div class="grid"></div><div class="glow"></div>
  <div class="logo"><span>${v.logo}</span><span class="dot"></span></div>
  <div style="position:relative;max-width:620px"><div class="eyebrow">${v.eyebrow}</div><h1>${v.title}</h1><div class="sub">${v.sub}</div></div>
  <div class="card"><div class="row"><span>INV-0231</span><span class="pill">${v.dir === "ltr" ? "Paid" : "مسددة"}</span></div><div class="row"><span>PR-0142</span><span class="pill amber">${v.dir === "ltr" ? "Viewed" : "شوهد"}</span></div><div class="row"><span>${v.dir === "ltr" ? "Brand identity" : "هوية بصرية"}</span><span>72%</span></div></div>
  </div></body></html>`;
}

const browser = await chromium.launch();
try {
  for (const [locale, v] of Object.entries(variants)) {
    const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 });
    await page.setContent(html(v), { waitUntil: "networkidle" });
    await page.evaluate(() => document.fonts.ready);
    await page.waitForTimeout(300);
    const buf = await page.screenshot({ type: "png" });
    await writeFile(path.join(out, "og", `${locale}.png`), buf);
    await page.close();
    console.log(`wrote public/og/${locale}.png`);
  }
  // Apple touch icon from the SVG mark.
  const page = await browser.newPage({ viewport: { width: 180, height: 180 }, deviceScaleFactor: 1 });
  await page.setContent(`<!doctype html><html><body style="margin:0;background:#1d1d1f"><img src="data:image/svg+xml;base64,${Buffer.from(await (await import("node:fs/promises")).readFile(path.join(out, "icon.svg"))).toString("base64")}" width="180" height="180"></body></html>`);
  await writeFile(path.join(out, "apple-icon.png"), await page.screenshot({ type: "png" }));
  console.log("wrote public/apple-icon.png");
} finally {
  await browser.close();
}
