// Renders illustrative product screenshots (sample data) as PNGs for the marketing site.
// Usage: node scripts/generate-product-images.mjs   → public/images/{en,ar}/*.png
import { chromium } from "playwright";
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";

const out = path.join(process.cwd(), "public", "images");
const exe = process.env.PW_CHROMIUM_PATH;

const T = {
  en: {
    dir: "ltr", font: "'Inter', system-ui, sans-serif", brand: "zameel",
    nav: ["Overview", "Clients", "Projects", "Proposals", "Invoices", "Calendar", "Portal"],
    overview: "Your business overview", date: "Tuesday, 3 March",
    stats: [["Active projects", "12", "+2 this month"], ["New inquiries", "08", "3 awaiting reply"], ["Outstanding", "QAR 24,500", "4 invoices"], ["Paid this month", "QAR 61,200", "+18% vs last month"]],
    projects: "Projects in progress", activity: "Recent activity",
    prow: [["Brand identity", "Noura Studio", 72, "14 Mar"], ["Spring campaign", "Al Reem Events", 45, "28 Mar"], ["E-commerce redesign", "Faisal Trading", 88, "9 Mar"], ["Product photography", "Dana Home", 20, "2 Apr"]],
    arow: [["Noura Studio", "viewed proposal PR-0142", "12 min ago"], ["Al Reem Events", "paid invoice INV-0231", "1 h ago"], ["New inquiry", "Brand identity · website form", "2 h ago"], ["Invoice INV-0219", "is 3 days overdue", "Today"], ["Faisal Trading", "approved milestone 2", "Yesterday"]],
    clients: "Clients", stages: ["New inquiry", "Qualified", "Proposal sent", "Active client"],
    crow: [["Noura Studio", "Brand identity", "Active client", "2 projects"], ["Hamad Consulting", "Website", "Proposal sent", "QAR 18,500"], ["Al Reem Events", "Spring campaign", "Active client", "Retainer"], ["Dana Home", "Product photography", "Qualified", "QAR 4,200"], ["Lulu Bakery", "Packaging design", "New inquiry", "—"], ["Faisal Trading", "E-commerce redesign", "Active client", "1 project"]],
    cols: ["Client", "Service", "Stage", "Value"],
    proposal: "Proposal", ptitle: "Brand identity for Noura Studio", pfor: "Prepared for Noura Al-Sayed · Noura Studio", viewed: "Viewed",
    items: [["Brand strategy workshop", "QAR 2,500"], ["Logo and visual identity", "QAR 7,000"], ["Brand guidelines document", "QAR 2,500"]], total: "Total", totalv: "QAR 12,000",
    terms: "Timeline: 6 weeks · Payment: 50% deposit, 50% on delivery · Revisions: 2 rounds",
    invoice: "Invoice", inum: "INV-0228", due: "Due 14 Mar", status: "Due", bill: "Billed to", amount: "Amount due", outstanding: "Outstanding balance", obal: "QAR 24,500", paid: "Paid", overdue: "Overdue",
    irows: [["INV-0231", "Al Reem Events", "QAR 8,400", "Paid"], ["INV-0228", "Noura Studio", "QAR 12,000", "Due"], ["INV-0219", "Faisal Trading", "AED 6,750", "Overdue"]],
    portal: "Client portal", welcome: "Welcome back, Noura", pproject: "Brand identity", progress: "Progress", tasks: [["Strategy workshop", true], ["Logo concepts", true], ["Visual identity system", false], ["Brand guidelines", false]],
    docs: "Documents", dlist: [["Proposal PR-0142", "Accepted"], ["Service agreement", "Active"], ["Invoice INV-0228", "Due 14 Mar"]],
    calendar: "Calendar", days: ["Sun", "Mon", "Tue", "Wed", "Thu"], events: [[1, "10:00", "Discovery call · Hamad Consulting"], [1, "13:30", "Design review · Noura Studio"], [3, "11:00", "Site visit · Dana Home"], [4, "09:30", "Milestone due · E-commerce redesign"], [2, "15:00", "Shoot · Al Reem Events"]],
    sample: "Illustrative sample data",
  },
  ar: {
    dir: "rtl", font: "'IBM Plex Sans Arabic', system-ui, sans-serif", brand: "زميل",
    nav: ["نظرة عامة", "العملاء", "المشاريع", "عروض الخدمات", "الفواتير", "التقويم", "البوابة"],
    overview: "نظرة عامة على أعمالك", date: "الثلاثاء، 3 مارس",
    stats: [["مشاريع نشطة", "12", "+2 هذا الشهر"], ["استفسارات جديدة", "08", "3 بانتظار الرد"], ["الرصيد المستحق", "24,500 ر.ق", "4 فواتير"], ["المسدد هذا الشهر", "61,200 ر.ق", "+18% عن الشهر الماضي"]],
    projects: "مشاريع قيد التنفيذ", activity: "آخر النشاطات",
    prow: [["هوية بصرية", "استوديو نورة", 72, "14 مارس"], ["حملة الربيع", "الريم للفعاليات", 45, "28 مارس"], ["إعادة تصميم المتجر", "فيصل للتجارة", 88, "9 مارس"], ["تصوير المنتجات", "دانة هوم", 20, "2 أبريل"]],
    arow: [["استوديو نورة", "اطّلع على العرض PR-0142", "قبل 12 دقيقة"], ["الريم للفعاليات", "سدد الفاتورة INV-0231", "قبل ساعة"], ["استفسار جديد", "هوية بصرية · نموذج الموقع", "قبل ساعتين"], ["الفاتورة INV-0219", "متأخرة 3 أيام", "اليوم"], ["فيصل للتجارة", "اعتمد المرحلة الثانية", "أمس"]],
    clients: "العملاء", stages: ["استفسار جديد", "مؤهل", "أُرسل العرض", "عميل نشط"],
    crow: [["استوديو نورة", "هوية بصرية", "عميل نشط", "مشروعان"], ["حمد للاستشارات", "موقع إلكتروني", "أُرسل العرض", "18,500 ر.ق"], ["الريم للفعاليات", "حملة الربيع", "عميل نشط", "عقد شهري"], ["دانة هوم", "تصوير المنتجات", "مؤهل", "4,200 ر.ق"], ["مخبز لولو", "تصميم تغليف", "استفسار جديد", "—"], ["فيصل للتجارة", "إعادة تصميم المتجر", "عميل نشط", "مشروع واحد"]],
    cols: ["العميل", "الخدمة", "المرحلة", "القيمة"],
    proposal: "عرض خدمات", ptitle: "هوية بصرية لاستوديو نورة", pfor: "مقدم إلى نورة السيد · استوديو نورة", viewed: "شوهد",
    items: [["ورشة استراتيجية العلامة", "2,500 ر.ق"], ["الشعار والهوية البصرية", "7,000 ر.ق"], ["دليل الهوية", "2,500 ر.ق"]], total: "الإجمالي", totalv: "12,000 ر.ق",
    terms: "المدة: 6 أسابيع · الدفع: 50% عربون و50% عند التسليم · التعديلات: جولتان",
    invoice: "فاتورة", inum: "INV-0228", due: "تستحق 14 مارس", status: "مستحقة", bill: "الفاتورة إلى", amount: "المبلغ المستحق", outstanding: "الرصيد المستحق", obal: "24,500 ر.ق", paid: "مسددة", overdue: "متأخرة",
    irows: [["INV-0231", "الريم للفعاليات", "8,400 ر.ق", "مسددة"], ["INV-0228", "استوديو نورة", "12,000 ر.ق", "مستحقة"], ["INV-0219", "فيصل للتجارة", "6,750 د.إ", "متأخرة"]],
    portal: "بوابة العميل", welcome: "أهلًا بعودتك، نورة", pproject: "هوية بصرية", progress: "التقدم", tasks: [["ورشة الاستراتيجية", true], ["مفاهيم الشعار", true], ["نظام الهوية البصرية", false], ["دليل الهوية", false]],
    docs: "المستندات", dlist: [["العرض PR-0142", "مقبول"], ["اتفاقية الخدمات", "سارية"], ["الفاتورة INV-0228", "تستحق 14 مارس"]],
    calendar: "التقويم", days: ["الأحد", "الاثنين", "الثلاثاء", "الأربعاء", "الخميس"], events: [[1, "10:00", "مكالمة تعارف · حمد للاستشارات"], [1, "13:30", "مراجعة التصميم · استوديو نورة"], [3, "11:00", "زيارة ميدانية · دانة هوم"], [4, "09:30", "موعد مرحلة · إعادة تصميم المتجر"], [2, "15:00", "جلسة تصوير · الريم للفعاليات"]],
    sample: "بيانات توضيحية افتراضية",
  },
};

const css = (t) => `
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=IBM+Plex+Sans+Arabic:wght@400;500;600;700&display=swap');
*{box-sizing:border-box;margin:0;padding:0}
html,body{background:#fff;font-family:${t.font};color:#1d1d1f;-webkit-font-smoothing:antialiased}
.app{display:grid;grid-template-columns:220px 1fr;height:100%;background:#fff}
.side{background:#fafafa;border-inline-end:1px solid #e4e4e7;padding:18px 14px}
.brand{display:flex;align-items:baseline;gap:6px;font-weight:700;font-size:20px;padding:4px 8px 18px;letter-spacing:-0.02em}
.dot{width:7px;height:7px;border-radius:50%;background:#7c3aed;display:inline-block}
.nav a{display:flex;align-items:center;gap:10px;padding:9px 10px;border-radius:10px;font-size:13.5px;color:#3f3f46;margin-bottom:2px}
.nav a.on{background:#ede9fe;color:#5b21b6;font-weight:600}
.nav i{width:16px;height:16px;border-radius:5px;border:1.5px solid currentColor;opacity:.6;display:inline-block}
.main{padding:22px 26px;overflow:hidden}
.top{display:flex;justify-content:space-between;align-items:flex-end;margin-bottom:18px}
h1{font-size:20px;font-weight:600;letter-spacing:-0.01em}.sub{font-size:12.5px;color:#71717a;margin-top:2px}
.tag{font-size:11px;font-weight:600;padding:4px 10px;border-radius:999px;background:#ede9fe;color:#5b21b6}
.tag.g{background:#dcfce7;color:#15803d}.tag.a{background:#fef3c7;color:#b45309}.tag.r{background:#fee2e2;color:#b91c1c}.tag.b{background:#dbeafe;color:#1d4ed8}
.stats{display:grid;grid-template-columns:repeat(4,1fr);gap:12px;margin-bottom:16px}
.stat{border:1px solid #e4e4e7;border-radius:12px;padding:14px}
.stat .l{font-size:11px;color:#71717a;font-weight:500}.stat .v{font-size:22px;font-weight:600;margin-top:4px;letter-spacing:-0.02em}.stat .d{font-size:11px;color:#7c3aed;margin-top:3px}
.grid2{display:grid;grid-template-columns:1.3fr 1fr;gap:12px}
.card{border:1px solid #e4e4e7;border-radius:12px;padding:14px}
.card h2{font-size:13px;font-weight:600;margin-bottom:10px}
.row{display:flex;justify-content:space-between;align-items:center;font-size:12.5px;padding:8px 0;border-top:1px solid #f4f4f5}
.row:first-of-type{border-top:0}
.muted{color:#71717a;font-size:11.5px}
.bar{height:6px;background:#f4f4f5;border-radius:999px;margin-top:6px;overflow:hidden}.bar i{display:block;height:100%;background:#7c3aed;border-radius:999px}
table{width:100%;border-collapse:collapse;font-size:12.5px}th{font-size:11px;color:#71717a;font-weight:500;text-align:start;padding:8px 10px;border-bottom:1px solid #e4e4e7}td{padding:11px 10px;border-bottom:1px solid #f4f4f5}
.doc{background:#fff;border:1px solid #e4e4e7;border-radius:14px;padding:34px 38px;height:100%}
.doc .hd{display:flex;justify-content:space-between;align-items:flex-start;padding-bottom:18px;border-bottom:1px solid #e4e4e7}
.doc h1{font-size:22px}.doc .k{font-size:11px;color:#71717a;font-weight:500;text-transform:uppercase;letter-spacing:.06em}
.line{display:flex;justify-content:space-between;padding:12px 0;border-bottom:1px solid #f4f4f5;font-size:14px}
.tot{display:flex;justify-content:space-between;padding:14px 0;font-size:17px;font-weight:600}
.btn{display:inline-block;background:#7c3aed;color:#fff;border-radius:999px;padding:9px 16px;font-size:13px;font-weight:600}
.btn.o{background:#fff;color:#1d1d1f;border:1px solid #d4d4d8}
.pill{display:inline-flex;align-items:center;gap:6px;border:1px solid #e4e4e7;border-radius:999px;padding:5px 10px;font-size:11.5px;color:#3f3f46}
.cal{display:grid;grid-template-columns:repeat(5,1fr);gap:8px;height:470px}
.day{border:1px solid #e4e4e7;border-radius:12px;padding:10px;position:relative;background:#fff}
.day .n{font-size:11px;color:#71717a;font-weight:500}.day .num{font-size:18px;font-weight:600;margin-bottom:8px}
.ev{background:#ede9fe;border-inline-start:3px solid #7c3aed;border-radius:8px;padding:7px 8px;font-size:11px;margin-bottom:6px;color:#3f3f46}
.ev b{display:block;color:#5b21b6;font-size:10.5px;margin-bottom:2px}
.check{display:inline-flex;width:16px;height:16px;border-radius:5px;border:1.5px solid #d4d4d8;align-items:center;justify-content:center;font-size:10px}
.check.on{background:#7c3aed;border-color:#7c3aed;color:#fff}
.foot{position:absolute;bottom:8px;inset-inline-end:14px;font-size:10px;color:#a1a1aa}
`;

const side = (t, on) => `<aside class="side"><div class="brand"><span>${t.brand}</span><span class="dot"></span></div><nav class="nav">${t.nav.map((n, i) => `<a class="${i === on ? "on" : ""}"><i></i>${n}</a>`).join("")}</nav></aside>`;
const tagCls = (s, t) => (s === t.stages[3] || s === t.paid || s === "Active client" || s === "Paid" ? "g" : s === t.stages[2] || s === t.status || s === "Due" ? "a" : s === t.overdue || s === "Overdue" ? "r" : "b");

const pages = {
  dashboard: (t) => `<div class="app">${side(t, 0)}<main class="main"><div class="top"><div><h1>${t.overview}</h1><div class="sub">${t.date}</div></div><span class="tag">${t.sample}</span></div>
    <div class="stats">${t.stats.map(([l, v, d]) => `<div class="stat"><div class="l">${l}</div><div class="v">${v}</div><div class="d">${d}</div></div>`).join("")}</div>
    <div class="grid2"><div class="card"><h2>${t.projects}</h2>${t.prow.map(([n, c, p, d]) => `<div style="padding:8px 0;border-top:1px solid #f4f4f5"><div class="row" style="padding:0;border:0"><span><b style="font-weight:600">${n}</b> <span class="muted">· ${c}</span></span><span class="muted">${p}% · ${d}</span></div><div class="bar"><i style="width:${p}%"></i></div></div>`).join("")}</div>
    <div class="card"><h2>${t.activity}</h2>${t.arow.map(([w, a, d]) => `<div class="row"><span><b style="font-weight:600">${w}</b> <span class="muted">${a}</span></span><span class="muted">${d}</span></div>`).join("")}</div></div></main></div>`,
  clients: (t) => `<div class="app">${side(t, 1)}<main class="main"><div class="top"><div><h1>${t.clients}</h1><div class="sub">${t.crow.length} · ${t.stages.join(" → ")}</div></div><span class="btn">+ ${t.clients.slice(0, 1) === "C" ? "New client" : "عميل جديد"}</span></div>
    <div class="card" style="padding:0 6px"><table><thead><tr>${t.cols.map((c) => `<th>${c}</th>`).join("")}</tr></thead><tbody>${t.crow.map(([n, s, st, v]) => `<tr><td><b style="font-weight:600">${n}</b></td><td class="muted" style="font-size:12.5px">${s}</td><td><span class="tag ${tagCls(st, t)}">${st}</span></td><td>${v}</td></tr>`).join("")}</tbody></table></div><div class="foot">${t.sample}</div></main></div>`,
  proposal: (t) => `<div style="padding:28px;height:100%;background:#fafafa"><div class="doc"><div class="hd"><div><div class="brand" style="padding:0 0 6px"><span>${t.brand}</span><span class="dot"></span></div><div class="muted">${t.pfor}</div></div><div style="text-align:end"><div class="k">${t.proposal}</div><h1 style="margin-top:4px">${t.ptitle}</h1><span class="tag b" style="margin-top:8px;display:inline-block">${t.viewed}</span></div></div>
    ${t.items.map(([l, a]) => `<div class="line"><span>${l}</span><b>${a}</b></div>`).join("")}<div class="tot"><span>${t.total}</span><span>${t.totalv}</span></div><div class="muted" style="margin-top:14px">${t.terms}</div><div style="margin-top:22px;display:flex;gap:8px"><span class="btn">${t.dir === "ltr" ? "Accept proposal" : "قبول العرض"}</span><span class="btn o">${t.dir === "ltr" ? "Download PDF" : "تنزيل PDF"}</span></div></div><div class="foot">${t.sample}</div></div>`,
  invoice: (t) => `<div style="padding:28px;height:100%;background:#fafafa;display:grid;grid-template-columns:1.35fr 1fr;gap:16px"><div class="doc"><div class="hd"><div><div class="brand" style="padding:0 0 6px"><span>${t.brand}</span><span class="dot"></span></div><div class="k" style="margin-top:6px">${t.bill}</div><div style="font-weight:600;margin-top:2px">${t.crow[0][0]}</div></div><div style="text-align:end"><div class="k">${t.invoice}</div><h1 style="margin-top:4px" dir="ltr">${t.inum}</h1><div class="muted" style="margin-top:4px">${t.due}</div><span class="tag a" style="margin-top:8px;display:inline-block">${t.status}</span></div></div>
    ${t.items.map(([l, a]) => `<div class="line"><span>${l}</span><b>${a}</b></div>`).join("")}<div class="tot"><span>${t.amount}</span><span>${t.totalv}</span></div></div>
    <div><div class="card" style="margin-bottom:12px"><div class="muted">${t.outstanding}</div><div style="font-size:26px;font-weight:600;margin-top:4px;letter-spacing:-0.02em">${t.obal}</div></div><div class="card">${t.irows.map(([n, c, a, s]) => `<div class="row"><span><b style="font-weight:600" dir="ltr">${n}</b><br><span class="muted">${c}</span></span><span style="text-align:end"><b>${a}</b><br><span class="tag ${tagCls(s, t)}">${s}</span></span></div>`).join("")}</div></div><div class="foot">${t.sample}</div></div>`,
  portal: (t) => `<div class="app" style="grid-template-columns:1fr"><main class="main" style="padding:0"><div style="display:flex;justify-content:space-between;align-items:center;padding:14px 26px;border-bottom:1px solid #e4e4e7"><div class="brand" style="padding:0"><span>${t.brand}</span><span class="dot"></span><span class="muted" style="margin-inline-start:10px;font-weight:500">${t.portal}</span></div><span class="pill">${t.crow[0][0]}</span></div>
    <div style="padding:22px 26px"><h1>${t.welcome}</h1><div class="sub">${t.pproject}</div>
    <div class="grid2" style="margin-top:16px"><div class="card"><h2>${t.progress} · 50%</h2><div class="bar" style="margin:0 0 12px"><i style="width:50%"></i></div>${t.tasks.map(([n, d]) => `<div class="row"><span style="display:flex;gap:8px;align-items:center"><span class="check ${d ? "on" : ""}">${d ? "✓" : ""}</span>${n}</span></div>`).join("")}</div>
    <div class="card"><h2>${t.docs}</h2>${t.dlist.map(([n, s]) => `<div class="row"><span style="font-weight:500">${n}</span><span class="tag ${tagCls(s, t)}">${s}</span></div>`).join("")}<div style="margin-top:14px"><span class="btn o">${t.dir === "ltr" ? "View all documents" : "عرض كل المستندات"}</span></div></div></div></div></main><div class="foot">${t.sample}</div></div>`,
  calendar: (t) => `<div class="app">${side(t, 5)}<main class="main"><div class="top"><div><h1>${t.calendar}</h1><div class="sub">${t.date}</div></div><span class="btn">+ ${t.dir === "ltr" ? "New appointment" : "موعد جديد"}</span></div><div class="cal">${t.days.map((d, i) => `<div class="day"><div class="n">${d}</div><div class="num">${i + 1}</div>${t.events.filter((e) => e[0] === i).map((e) => `<div class="ev"><b>${e[1]}</b>${e[2]}</div>`).join("")}</div>`).join("")}</div><div class="foot">${t.sample}</div></main></div>`,
};

const sizes = { dashboard: [1200, 640], clients: [1200, 520], proposal: [900, 600], invoice: [1000, 540], portal: [1000, 540], calendar: [1200, 620] };

const browser = await chromium.launch(exe ? { executablePath: exe } : {});
try {
  for (const [locale, t] of Object.entries(T)) {
    await mkdir(path.join(out, locale), { recursive: true });
    for (const [name, render] of Object.entries(pages)) {
      const [w, h] = sizes[name];
      const page = await browser.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: 2 });
      await page.setContent(`<!doctype html><html lang="${locale}" dir="${t.dir}"><head><meta charset="utf-8"><style>${css(t)} html,body{height:100%;position:relative}</style></head><body>${render(t)}</body></html>`, { waitUntil: "networkidle" });
      await page.evaluate(() => document.fonts.ready);
      await page.waitForTimeout(250);
      await writeFile(path.join(out, locale, `${name}.png`), await page.screenshot({ type: "png" }));
      await page.close();
      console.log(`wrote public/images/${locale}/${name}.png (${w}x${h} @2x)`);
    }
  }
} finally {
  await browser.close();
}
