# QA report

Date: 2026-11-27 · Environment: local production build (`next build` + `next start`), Chromium (headless), Lighthouse 13.

## Automated checks

| Check | Result |
| --- | --- |
| `npm run typecheck` (TypeScript strict, `noUncheckedIndexedAccess`) | Pass |
| `npm run lint` (`next/core-web-vitals`, `next/typescript`) | Pass, no warnings |
| `npm run build` | Pass, 88 static pages + API route, middleware 46 kB |
| `npm test` (Playwright, desktop Chrome + Pixel 7 emulation) | 88 passed, 2 skipped (device-specific) |

Test coverage: every main route in both locales (status 200, single `h1`, `lang`/`dir`, canonical, `x-default`), root redirect, localized 404 status, sitemap/robots content, JSON-LD validity, locale switcher on a dynamic route, article counterpart link, keyboard-operated mega menu, mobile drawer navigation, journey keyboard control, before/after toggle, form validation and submission states, API validation and honeypot.

## Lighthouse (final build, mobile emulation unless noted)

| Page | Performance | Accessibility | Best practices | SEO | LCP | CLS | TBT |
| --- | --- | --- | --- | --- | --- | --- | --- |
| /en (home) | 98 | 100 | 100 | 100 | 1.2 s | 0 | 140 ms |
| /en (home, desktop preset) | 100 | 100 | 100 | 100 | 0.3 s | 0 | 10 ms |
| /ar (home) | 96–98 | 100 | 100 | 100 | 1.2 s | 0 | 180–220 ms |
| /en/product/invoicing | 99 | 100 | 100 | 100 | 1.1 s | 0 | 130 ms |
| /en/solutions/agencies | 99 | 100 | 100 | 100 | 1.1 s | 0 | 120 ms |
| /en/pricing | 99 | 100 | 100 | 100 | 1.1 s | 0 | 110 ms |
| /ar/how-it-works | 99 | 100 | 100 | 100 | 1.1 s | 0 | 110 ms |
| /en/contact | 99 | 100 | 100 | 100 | 1.1 s | 0 | 140 ms |
| /ar/resources/manage-multiple-clients | 96 | 100 | 100 | 100 | 1.1 s | 0 | 210 ms |

Targets from the brief (Performance 90+, Accessibility 95+, SEO 95+, LCP ≤ 2.5 s, CLS ≤ 0.1) are met on every audited page. Interaction to Next Paint is not measured by lab Lighthouse; TBT is the lab proxy and stays under 250 ms everywhere. One Arabic homepage run recorded LCP 4.0 s while a screenshot job competed for CPU; two clean reruns gave 1.2 s.

## Issues found and fixed during QA

- Scroll-reveal elements stayed hidden in automated screenshots: caused by smooth scrolling in the test script, not the site; tests now use instant scrolling. Content is fully visible without JavaScript and under `prefers-reduced-motion`.
- Before/after chips truncated labels: widened and allowed wrapping.
- Solution-card vignettes overlapped headings: moved into a dedicated header area.
- Dashboard "Live" badge was not localized: added to content.
- Locale switcher did not keep the page on dynamic routes (`/product/[slug]`): fixed to pass the plain pathname.
- Mobile menu never appeared: the header's backdrop blur made it the containing block for the fixed panel; blur is now disabled while the drawer is open.
- Accessibility: journey tablist used `ol/li` (invalid ARIA children), demo dashboard used headings out of order, muted text and status badges fell below 4.5:1 contrast, locale switcher's accessible name did not include its visible text. All corrected; accessibility scores went from 82–85 to 99–100.
- `/8` opacity token missing in Tailwind: added.
- Thrown 404s render inside Next's error shell without `lang`/`dir`/fonts: a small client fix restores them on the localized 404 page (status 404 and `noindex` were already correct).

## Specialist reviews (separate passes, fixes applied)

| Review | Outcome |
| --- | --- |
| Arabic content | ~45 edits for natural MSA, glossary consistency and grammar; legal drafts aligned on "خطة" for plans; no unsupported claims found. Rated ~9/10 after edits. Final native sign-off still recommended (`docs/DECISIONS.md` #24). |
| English copy and claim accuracy | Hedged every unverifiable capability (payments, signatures, integrations, viewed-tracking, currencies, support commitments), removed implied customers, US spelling normalised; `docs/CLAIMS-REGISTER.md` created with ~70 claims and statuses. |
| Code quality and accessibility | RTL bug in the before/after animation fixed; mega menus close on focus-out and return focus on Escape; RTL-aware arrow keys plus Home/End in all tab patterns; form error associations; mobile-menu focus trap; lead API rate limit (10 per 10 min per IP) and 16 KB body cap. All 82 internal URLs crawl with 200. |
| Technical SEO | All 82 URLs verified for unique titles, canonical, hreflang, JSON-LD validity and single h1; meta lengths tightened with target keywords; `sameAs` and article images added; legal drafts noindexed while `status: draft`; sitemap dates stabilised; PNG logo for Organization schema. Search Console: verify a Domain property, submit `/sitemap.xml`, check International Targeting, add Bing Webmaster Tools. |

## Round 2: autoplay demos and page enrichment

- Added self-playing behaviour to the hero dashboard (tab rotation with progress indicator), the before/after comparison (staggered chip animation, toggle state follows), and the client journey (rebuilt as a horizontal timeline with a filling track, progress ring and play/pause). All stop out of view, on hover/interaction, when the tab is hidden, and under `prefers-reduced-motion`.
- Added sections to every page: pricing comparison table, feature "before/after" comparison and sample document previews (proposal, agreement, invoice), solution "day in the life" timelines with sample dashboard snapshots, about-page markets and roadmap, contact mini-FAQ, get-started next steps, searchable FAQ and help center, filterable resources grid.
- Verified with timed Playwright captures (dashboard advanced to the next tab after 4.6 s, comparison switched after 3.3 s, journey advanced after 5.3 s), the full test suite (88 passed) and Lighthouse spot checks after the changes.

## Round 3: design-system alignment and minimal landing page

- Studied labs.harmonicallylabs.com in a real browser (the host was allowed through a new personal environment) and extracted its computed design facts: Inter, text `#1D1D1F`, white and zinc-50 sections, violet `#7C3AED`, 12 to 16 px radii, pill buttons, framed product screenshots.
- Remapped the Tailwind tokens to that system, switched the Latin font to Inter, restyled buttons, eyebrows, frames, hero, CTA band and section bands; removed dark hero/CTA blocks and the grid background.
- Rebuilt the homepage as a minimal landing page: hero with the live dashboard bleeding off the edge, platform section with a large product image and compact feature grid, three-step "how it works" with ghost numbers, three image-led product spotlights, solutions strip, pricing cards, two-column FAQ and a contact form. Before/after and the journey moved to the how-it-works page.
- Generated twelve illustrative product screenshots (six per language) with sample data, plus new OG images and icon in the new palette.
- Homepage LCP was bimodal (1.1 s or 3 s+) after the redesign because five preloaded font files competed on the critical path; the Arabic font now ships two weights (three preloads in total) and four consecutive mobile runs scored 98–99 with LCP 1.1 s. Arabic home: 96–98, LCP 1.2 s, CLS 0. Full Playwright suite: 88 passed.

## Manual visual review

Full-page and viewport screenshots were taken for 14 routes × 2 locales × 2 viewports (desktop 1366 px, mobile 390 px) and inspected: hero and dashboard, regional section, before/after, feature tabs, journey, solutions, why/security, pricing, FAQ, final CTA, footer, product page, solution page, article, legal page, contact form, help center, 404, mega menu, mobile drawer (EN/AR). Arabic typography (IBM Plex Sans Arabic), RTL mirroring of icons/arrows/breadcrumbs, and number direction in sample data were checked.

## Security notes

- Security headers set in `next.config.ts` (nosniff, frame deny, referrer policy, permissions policy). Add a Content-Security-Policy once third-party scripts are decided.
- `/api/lead`: JSON only, field length limits, email format check, honeypot, 8 s upstream timeout, no secrets in client code; webhook token is server-only.
- No personal data is stored by the site; leads are forwarded to the configured webhook.
- `npm audit`: advisories in PostCSS bundled inside Next.js (build-time tooling). Top-level PostCSS is patched; upgrade Next when a patched release is adopted.

## Known limitations

- Product claims are unverified (no application code in the repository). See `docs/CLAIMS-REGISTER.md`.
- Without `LEAD_WEBHOOK_URL`, production form submissions fail honestly with a visible error.
- OG images are static PNGs; regenerate with `npm run og` after brand changes.
