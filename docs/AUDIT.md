# Repository audit and implementation approach

Date: 2026-11-27

## 1. What was found

The repository `mariamfreijeh2001-gif/Zamel` was **completely empty** at the start of this work: no commits, no branches, no files, no README. There was therefore:

- no existing architecture to preserve,
- no implemented product features to verify marketing claims against,
- no brand assets, design tokens, fonts or logo files,
- no integrations (payments, e-signature, messaging, calendar) to document,
- no existing website structure, routes or content.

The brief instructs that "the repository must be treated as the source of truth for product capabilities". With no product in the repository, the only defensible position is that **no capability is verified**. The website is therefore built as an honest **pre-launch / early-access** marketing site: it describes what Zameel is designed to do (the agreed product scope from the brief), avoids every forbidden claim, hedges anything that depends on third parties or legal review, and routes conversion to an early-access request rather than a sign-up that does not exist.

## 2. Gaps between the brief and what could be verified

| Brief expectation | Reality | How the site handles it |
| --- | --- | --- |
| Verify features against the implementation | No implementation | All modules described as designed scope; `docs/CLAIMS-REGISTER.md` lists each claim with status |
| Mention digital signatures only if implemented and legally reviewed | Unknown | Copy says agreements are organised; e-signature "will be stated clearly once reviewed" |
| Online payment collection only for verified providers | None | Invoices and payment-status tracking only; providers "announced as confirmed" |
| Describe real Arabic/English availability | Website is fully bilingual; product unknown | Copy says the product is "designed as bilingual from the ground up" and "being built" |
| Team functionality and subscription limits | Unknown | Planned for Business plan; "confirmed with the pricing announcement" |
| Verified security measures | No infrastructure | Three non-technical commitments (data ownership, account access control, transparent privacy) and an explicit "no claims we can't back up" note; no certifications, encryption or uptime claims |
| Pricing, trials, billing cycles | Not finalised | Plan tiers without prices; "Request pricing" form; no toggle because no billing cycles are confirmed |
| Country availability | Unconfirmed | Target markets listed as markets being built for; no country landing pages |
| Real social links and contact details | None provided | Rendered only when environment variables are set |
| Legal entity, jurisdiction, refunds, retention | Unknown | Clearly marked placeholders in all legal drafts |
| Existing branding | None | Suggested palette and typography from the brief adopted; wordmark built as code (`Logo.tsx`) |

## 3. Architecture chosen

- **Next.js 15 App Router** with static generation for every public page (88 routes), which gives crawlable HTML, fast LCP and simple hosting. Node runtime is used only for locale middleware and the lead API.
- **next-intl 4** for `/en` and `/ar` routing, locale detection, `hreflang` and locale-aware links.
- **Typed content modules** (`src/content`) rather than giant JSON message files: rich structures (feature pages, solutions, demo data) stay type-safe, both locales are forced to the same shape, and copy is easy to review.
- **Markdown** for long-form content (articles, legal) so non-developers can edit it.
- **Tailwind with brand tokens** and logical properties for RTL. No animation library: interactions are React state plus CSS transitions, which keeps the JS budget small (about 135 kB first load on the homepage, 122 kB on content pages).
- **Interactive demos** are client components fed by server-rendered content: the hero dashboard (tabbed, animated), before/after comparison, feature tabs with previews, seven-stage client journey, FAQ accordions (native `details`, crawlable), and the lead form.
- **SEO plumbing**: per-page metadata, canonical/hreflang, sitemap with alternates, robots, JSON-LD, static OG images per locale, localized 404s.

## 4. Feature inventory of the website

Pages per locale (×2): home; product index + 9 feature pages; solutions index + 5 solution pages; how it works; pricing; about; contact; get started; FAQ; help center; resources index + 10 articles; legal index + 5 policies; localized 404. Total: 88 static routes plus `/api/lead`, `/sitemap.xml`, `/robots.txt`.

## 5. Recommended next steps once the product exists

1. Replace the claims register statuses with verified ones and remove hedges where features ship.
2. Point `NEXT_PUBLIC_APP_URL` at the application to enable Log In / sign-up CTAs.
3. Embed real product screenshots or live components in the demo panels (the panels are built so sample data can be swapped per locale).
4. Add country pages only with unique, verified content (payment options, tax notes, local support).
5. Connect analytics with a consent approach that matches the finalised cookie policy.
