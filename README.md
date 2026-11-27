# Zameel (زميل) — Marketing Website

Bilingual (English `/en`, Arabic `/ar`) marketing website for **Zameel**, a business and client management platform for freelancers, agencies, consultants, creative professionals and small service businesses across the Middle East.

> **Status:** pre-launch marketing site. The product application is not part of this repository. All CTAs lead to an early-access request flow until `NEXT_PUBLIC_APP_URL` is configured. See [`docs/DECISIONS.md`](docs/DECISIONS.md) for the business decisions required before public launch.

## Stack

| Concern | Choice |
| --- | --- |
| Framework | Next.js 15 (App Router), React 19, TypeScript strict |
| Rendering | Static generation for all 88 public pages (`generateStaticParams`), Node runtime for middleware and the lead API |
| i18n | `next-intl` 4 with locale-prefixed routes, RTL/LTR layouts, `hreflang` and locale-aware sitemap |
| Styling | Tailwind CSS 3 with tokens aligned to the Harmonically Labs design system: white and zinc-50 surfaces, near-black text `#1D1D1F`, violet accent `#7C3AED`, 12 to 16 px radii, pill buttons; logical (start/end) utilities for RTL |
| Fonts | Inter (Latin, matching the parent company site) and IBM Plex Sans Arabic via `next/font` (self-hosted at build) |
| Content | Typed TypeScript content modules per locale (`src/content/{en,ar}`), Markdown for articles and legal drafts (`content/`) |
| Icons | lucide-react |
| Testing | Playwright (desktop + mobile projects), ESLint, TypeScript, Lighthouse |

## Getting started

```bash
npm install
cp .env.example .env.local   # then edit values
npm run dev                  # http://localhost:3000 → redirects to /en or /ar
```

Production:

```bash
npm run build
npm run start
```

Quality checks:

```bash
npm run typecheck
npm run lint
npm test            # Playwright; starts `npm run start` if nothing is listening on :3000
npm run og          # regenerate public/og/*.png and public/apple-icon.png (needs Chromium)
npm run images      # regenerate public/images/{en,ar}/*.png product screenshots (sample data)
```

## Environment variables

See [`.env.example`](.env.example).

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Public origin used for canonical URLs, `hreflang`, sitemap, Open Graph. **Required in production.** |
| `NEXT_PUBLIC_APP_URL` | URL of the Zameel application. When set, **Log In** appears in the header and **Get Started** links to `/signup` on the app instead of the early-access form. |
| `NEXT_PUBLIC_CONTACT_EMAIL` | Shown on the contact page, footer and in form error states. Hidden when unset. |
| `NEXT_PUBLIC_LINKEDIN_URL`, `NEXT_PUBLIC_INSTAGRAM_URL`, `NEXT_PUBLIC_X_URL` | Social links in the footer. Hidden when unset. |
| `LEAD_WEBHOOK_URL` | Server-side endpoint that receives form submissions as JSON (`POST`). Any CRM/Zapier/Make/Slack-style webhook works. |
| `LEAD_WEBHOOK_TOKEN` | Optional bearer token sent to the webhook. |

**Lead form behaviour:** submissions go to `/api/lead`, which validates, drops honeypot hits, and forwards to `LEAD_WEBHOOK_URL`. In production without a webhook the API returns `503` and the form shows an honest error (with the contact email if configured). In development it logs the lead and reports success. Configure the webhook before launch.

## Project structure

```
content/
  resources/{en,ar}/*.md     # articles (frontmatter: title, description, date, category, readingTime, keywords, counterpart)
  legal/{en,ar}/*.md         # legal drafts with [PLACEHOLDER: …] / [يُستكمل لاحقًا: …] markers
messages/{en,ar}.json        # small UI strings used by client components (next-intl)
public/                      # icon.svg, apple-icon.png, og/{en,ar}.png, images/{en,ar}/*.png (generated product screenshots)
scripts/                     # generate-og.mjs, generate-product-images.mjs, screenshots.mjs
src/
  app/[locale]/              # routes (home, product/[slug], solutions/[slug], how-it-works, pricing, about,
                             # contact, get-started, faq, help, resources/[slug], legal/[slug], not-found, catch-all)
  app/api/lead/route.ts      # form endpoint
  app/sitemap.ts, robots.ts  # SEO plumbing
  components/
    layout/                  # Header (mega menu + mobile drawer), Footer, LocaleSwitcher
    demos/                   # HeroDashboard, BeforeAfter, FeatureTabs, JourneyExplorer (all autoplay), FaqAccordion,
                             # SearchableFaq, HelpSearch, ResourceGrid, LeadForm
    sections/                # PageHero, Cards, FinalCta, ComparisonTable, BeforeAfterList, DocumentPreview, Timeline, SnapshotStats
    ui/                      # Section, Container, CtaLink, Icon, Logo, Breadcrumbs, Markdown, JsonLd, Reveal
  content/                   # typed content: types.ts, en/*, ar/*, index.ts (getContent, slugs)
  i18n/                      # routing.ts, navigation.ts, request.ts
  lib/                       # site.ts (env/URLs), seo.ts (metadata + JSON-LD), markdown.ts, slug.ts, page.ts, utils.ts,
                             # fonts.ts, useAutoplay.ts (in-view, visible, reduced-motion aware autoplay)
  middleware.ts              # locale detection and prefixing
  styles/globals.css         # tokens, base styles, reveal/reduced-motion rules
tests/                       # Playwright: smoke, navigation, lead-form
docs/                        # AUDIT, DECISIONS, QA-REPORT, CLAIMS-REGISTER
```

## Editing content

- **Page copy** lives in `src/content/en/*.ts` and `src/content/ar/*.ts`, typed by `src/content/types.ts`. Both locales must define the same keys; TypeScript enforces the shape.
- **Articles:** add `content/resources/en/<slug>.md` and `content/resources/ar/<slug>.md` with the same slug (or set `counterpart`) to get `hreflang` pairing and the "read in the other language" link automatically. Headings start at `##`.
- **Legal pages:** edit `content/legal/{en,ar}/*.md`. Placeholders are highlighted on the page while `status: "draft"`.
- **Sample data** in the interactive demos is in `src/content/{en,ar}/demos.ts` and is clearly fictional (labelled on the page).
- **Autoplay:** the hero dashboard, before/after comparison and client journey animate on their own while in view. They pause on hover, click, keyboard use or `prefers-reduced-motion`, and the journey has a play/pause control. Timing constants live at the top of each component.
- **Per-page sections to refine:** feature pages (`comparison` rows, document preview), solution pages (`dayInLife`, `snapshot`), pricing (`comparison` table), about (`markets`, `roadmap`), contact (`faqs`), get started (`nextSteps`), FAQ and help search strings, resources filter labels. All live in `src/content/{en,ar}` and are typed, so both languages must stay in sync.

## Design system

The visual language follows the parent company site (labs.harmonicallylabs.com): Inter, near-black text on white, zinc-50 alternating bands separated by hairlines, violet `#7C3AED` for primary buttons, links and eyebrows, pill buttons, framed product screenshots, ghost step numbers and a two-column FAQ. Tokens live in `tailwind.config.ts` under the legacy names `forest` (dark and violet scale), `mint` (violet tints), `cream` (white/zinc) and `ink` (text greys); component code uses those names throughout. Product screenshots are rendered from HTML templates with sample data by `scripts/generate-product-images.mjs` so they can be regenerated after copy or palette changes.

## Internationalization

- Routes are always locale-prefixed. `/` redirects to the visitor's preferred locale (Accept-Language, then cookie).
- `html[dir]` and fonts switch per locale. Layout uses logical utilities (`ps-`, `me-`, `start-`, `text-start`) and `flip-rtl` for directional icons.
- The locale switcher preserves the current path; article pages link to their counterpart only when one exists.

## SEO

- Unique titles/descriptions per page, canonical + `hreflang` (`en`, `ar`, `x-default`) on every page, `sitemap.xml` with alternates, `robots.txt` that excludes `/api/` and future app routes.
- JSON-LD: `Organization`, `WebSite`, `SoftwareApplication` (no ratings or prices), `BreadcrumbList`, `FAQPage`, `Article`.
- Open Graph images per locale in `public/og/` (regenerate with `npm run og` after brand changes).
- Keyword strategy and remaining recommendations: see [`docs/QA-REPORT.md`](docs/QA-REPORT.md).

## Accessibility and performance

- WCAG 2.2 AA practices: skip link, landmarks, one `h1` per page, labelled forms with error association, roving-tabindex tab patterns, keyboard-operable menus, visible focus rings, `prefers-reduced-motion` respected (reveal animations are progressive and content is fully visible without JavaScript).
- Lighthouse (local production build, mobile emulation): Performance 96–99, Accessibility 99–100, Best Practices 100, SEO 100 on audited pages. See the QA report for details.

## Deployment

Any Node-compatible host (Vercel, Netlify with Next runtime, Docker + `next start`). The site needs a server runtime for the locale middleware and `/api/lead`; it is not a pure static export. Set `NEXT_PUBLIC_SITE_URL` to the final domain before building so canonical URLs and the sitemap are correct.

## Known limitations

- No product application exists in this repository, so **no feature claim has been verified against an implementation**. See `docs/CLAIMS-REGISTER.md`.
- `npm audit` reports advisories in PostCSS bundled inside Next.js (build-time only). They are addressed by upgrading Next when a patched 15.x/16.x release fits the project.
- Country-specific landing pages were intentionally not created until verified, unique content exists per market.
