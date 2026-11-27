import { NextResponse } from "next/server";

export const runtime = "nodejs";

const allowedSources = new Set(["contact", "early-access", "pricing"]);
const allowedLocales = new Set(["en", "ar"]);
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

interface LeadPayload {
  name: string;
  email: string;
  company?: string;
  country: string;
  businessType: string;
  message?: string;
  consent: boolean;
  website?: string;
  locale: string;
  source: string;
}

function clean(value: unknown, max: number): string {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

export async function POST(request: Request) {
  let body: Partial<LeadPayload>;
  try {
    body = (await request.json()) as Partial<LeadPayload>;
  } catch {
    return NextResponse.json({ error: "invalid_json" }, { status: 400 });
  }

  // Honeypot: silently accept so bots don't learn anything.
  if (clean(body.website, 10).length > 0) {
    return NextResponse.json({ ok: true });
  }

  const lead = {
    name: clean(body.name, 120),
    email: clean(body.email, 200),
    company: clean(body.company, 160),
    country: clean(body.country, 8),
    businessType: clean(body.businessType, 40),
    message: clean(body.message, 2000),
    consent: body.consent === true,
    locale: allowedLocales.has(String(body.locale)) ? String(body.locale) : "en",
    source: allowedSources.has(String(body.source)) ? String(body.source) : "contact",
    submittedAt: new Date().toISOString(),
    page: request.headers.get("referer") ?? undefined,
  };

  if (!lead.name || !emailPattern.test(lead.email) || !lead.country || !lead.businessType || !lead.consent) {
    return NextResponse.json({ error: "validation" }, { status: 422 });
  }

  const webhook = process.env.LEAD_WEBHOOK_URL;
  if (!webhook) {
    if (process.env.NODE_ENV !== "production") {
      console.info("[lead] LEAD_WEBHOOK_URL is not configured; lead logged locally:", lead);
      return NextResponse.json({ ok: true, delivered: false });
    }
    return NextResponse.json({ error: "not_configured" }, { status: 503 });
  }

  try {
    const res = await fetch(webhook, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...(process.env.LEAD_WEBHOOK_TOKEN ? { Authorization: `Bearer ${process.env.LEAD_WEBHOOK_TOKEN}` } : {}),
      },
      body: JSON.stringify(lead),
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) {
      console.error("[lead] webhook responded with", res.status);
      return NextResponse.json({ error: "upstream" }, { status: 502 });
    }
    return NextResponse.json({ ok: true, delivered: true });
  } catch (error) {
    console.error("[lead] webhook failed", error);
    return NextResponse.json({ error: "upstream" }, { status: 502 });
  }
}
