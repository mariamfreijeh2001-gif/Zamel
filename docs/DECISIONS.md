# Outstanding business decisions

Items that require owner approval or information before the site can go live as a final product site. Each item names where it is used.

## Identity and legal

| # | Decision | Where it matters | Current state |
| --- | --- | --- | --- |
| 1 | Legal company name, registration number, registered address | All five legal drafts (EN/AR), footer copyright | `[PLACEHOLDER]` markers |
| 2 | Governing law, jurisdiction and dispute resolution | Terms of Service | Placeholder |
| 3 | Refund conditions, notice periods, data retention after cancellation | Subscription policy, Terms, Privacy | Placeholders |
| 4 | Applicable data-protection laws to reference (per market) | Privacy Policy | Placeholder; no compliance claimed |
| 5 | Which language version of the Terms prevails | Terms (EN and AR) | Placeholder flagged for counsel |
| 6 | Cookie/analytics providers and consent mechanism | Cookie Policy; no analytics script is installed | Placeholder; add a consent banner only if a non-essential script is added |
| 7 | Legal review and approval of all drafts | `content/legal/*` | Drafts show a "pending legal review" notice while `status: draft` |

## Commercial

| # | Decision | Where it matters | Current state |
| --- | --- | --- | --- |
| 8 | Plan prices, billing currencies, monthly/annual cycles | Pricing page | Tiers shown without prices; "Request pricing" form |
| 9 | Free trial or early-access terms | Pricing FAQ, home FAQ | Explicitly "being finalised" |
| 10 | Plan limits (clients, projects, seats) and team roles | Pricing, FAQ, feature pages | "Confirmed with the pricing announcement" |
| 11 | Target-market launch order and country availability | FAQ, regional section | Listed as markets being built for |

## Product claims (see `docs/CLAIMS-REGISTER.md`)

| # | Decision | Current wording |
| --- | --- | --- |
| 12 | Online payment providers per country | Not advertised; invoices carry your own payment instructions |
| 13 | Electronic signatures and legal standing per country | Not advertised; attach signed agreements |
| 14 | VAT / e-invoicing compliance per country | Not claimed |
| 15 | WhatsApp, email, calendar integrations | Roadmap only, not advertised |
| 16 | Client self-booking, data export formats, import tooling | "Planned", to be confirmed on release |
| 17 | Security measures and certifications to publish | Only non-technical commitments; publish after independent review |
| 18 | Supported currency list | Currently lists GCC currencies plus EGP, LBP, USD, EUR as provisional; confirm against the product |
| 18a | Client portal branding: pricing lists it under Business only while portal copy treats it as standard | Align plan tiers or copy |
| 18b | Proposal "viewed" tracking is described plainly in several places | Confirm the mechanism or soften before general availability |
| 18c | Service commitments (two-business-day replies, Arabic/English support, priority onboarding) | Confirm staffing |
| 18d | Naming HoneyBook in the FAQ (competitor trademark) | Legal/brand sign-off |

## Brand and site operations

| # | Decision | Where it matters |
| --- | --- | --- |
| 19 | Final domain (`NEXT_PUBLIC_SITE_URL`) | Canonicals, sitemap, Open Graph |
| 20 | Application URL (`NEXT_PUBLIC_APP_URL`) | Enables Log In / sign-up CTAs; until then all CTAs request early access |
| 21 | Public contact email and social profiles | Footer, contact page, form error fallback (hidden until set) |
| 22 | Lead destination (`LEAD_WEBHOOK_URL`) — CRM, inbox or automation tool | `/api/lead`; without it the production form reports an error |
| 23 | Confirm the Harmonically Labs-aligned palette (violet accent, Inter) and the code-built wordmark; supply the official logo files if any | `tailwind.config.ts`, `Logo.tsx`, OG images, `public/images` |
| 24 | Sign-off on Arabic copy by a native marketing editor | `src/content/ar/*`, `content/*/ar/*` (an internal review pass was done; final sign-off recommended) |
| 25 | Photography or product screenshots for solution cards | Currently abstract product vignettes (no stock photos) |
| 26 | Article publishing cadence and authorship (Article schema currently names the organisation as author) | `content/resources` |
| 27 | Google Search Console / Bing verification method | Add a verification tag or DNS record after the domain is final |
| 28 | Country landing pages (Qatar, UAE, KSA) | Deferred until unique, verified per-country content exists |
