// Generates static Open Graph images and the apple touch icon with the pre-installed Chromium.
// Usage: node scripts/generate-og.mjs
import { chromium } from "playwright";
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";

const out = path.join(process.cwd(), "public");
await mkdir(path.join(out, "og"), { recursive: true });

const fontCss = `
@import url('https://fonts.googleapis.com/css2?family=Manrope:wght@500;700;800&family=IBM+Plex+Sans+Arabic:wght@500;700&display=swap');
`;

const variants = {
  en: {
    dir: "ltr",
    font: "'Manrope', system-ui, sans-serif",
    eyebrow: "BUSINESS & CLIENT MANAGEMENT FOR THE MIDDLE EAST",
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
  html,body{margin:0;width:1200px;height:630px;background:#112D29;font-family:${v.font};color:#F7F7F2;overflow:hidden}
  .wrap{position:relative;width:1200px;height:630px;padding:72px 80px;box-sizing:border-box;display:flex;flex-direction:column;justify-content:space-between}
  .grid{position:absolute;inset:0;background-image:linear-gradient(to right, rgba(247,247,242,.06) 1px, transparent 1px),linear-gradient(to bottom, rgba(247,247,242,.06) 1px, transparent 1px);background-size:40px 40px;-webkit-mask-image:linear-gradient(to bottom,black,transparent 85%)}
  .glow{position:absolute;width:520px;height:520px;border-radius:50%;background:rgba(182,229,200,.18);filter:blur(120px);inset-inline-end:-120px;top:-160px}
  .logo{display:flex;align-items:baseline;gap:10px;font-weight:800;font-size:44px;letter-spacing:${v.dir === "ltr" ? "-0.02em" : "0"}}
  .dot{width:14px;height:14px;border-radius:50%;background:#B6E5C8;display:inline-block}
  .eyebrow{font-size:20px;letter-spacing:${v.dir === "ltr" ? ".14em" : "0"};color:#B6E5C8;font-weight:700;margin-bottom:20px}
  h1{font-size:${v.dir === "ltr" ? "88px" : "84px"};line-height:1.05;margin:0;font-weight:800;letter-spacing:${v.dir === "ltr" ? "-0.02em" : "0"}}
  .sub{font-size:24px;color:rgba(247,247,242,.72);margin-top:28px;font-weight:500}
  .card{position:absolute;inset-inline-end:80px;bottom:72px;width:300px;background:rgba(247,247,242,.06);border:1px solid rgba(247,247,242,.12);border-radius:24px;padding:22px}
  .row{display:flex;justify-content:space-between;align-items:center;padding:10px 0;border-bottom:1px solid rgba(247,247,242,.08);font-size:16px}
  .row:last-child{border-bottom:0}
  .pill{background:#B6E5C8;color:#112D29;border-radius:999px;padding:4px 10px;font-size:13px;font-weight:700}
  .pill.amber{background:#FBF1DA;color:#B9842A}
  </style></head><body><div class="wrap"><div class="grid"></div><div class="glow"></div>
  <div class="logo"><span>${v.logo}</span><span class="dot"></span></div>
  <div style="position:relative;max-width:760px"><div class="eyebrow">${v.eyebrow}</div><h1>${v.title}</h1><div class="sub">${v.sub}</div></div>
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
  await page.setContent(`<!doctype html><html><body style="margin:0;background:#112D29"><img src="data:image/svg+xml;base64,${Buffer.from(await (await import("node:fs/promises")).readFile(path.join(out, "icon.svg"))).toString("base64")}" width="180" height="180"></body></html>`);
  await writeFile(path.join(out, "apple-icon.png"), await page.screenshot({ type: "png" }));
  console.log("wrote public/apple-icon.png");
} finally {
  await browser.close();
}
