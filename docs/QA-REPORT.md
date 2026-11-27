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

## Lighthouse (mobile emulation unless noted)

| Page | Performance | Accessibility | Best practices | SEO | LCP | CLS | TBT |
| --- | --- | --- | --- | --- | --- | --- | --- |
| /en (home) | 98 | 100 | 100 | 100 | 1.1 s | 0 | 160 ms |
| /en (home, desktop preset) | 100 | 100 | 100 | 100 | 0.3 s | 0 | 10 ms |
| /ar (home) | 96 | 100 | 100 | 100 | 1.1 s | 0 | 240 ms |
| /en/product/invoicing | 96 | 100 | 100 | 100 | 0.9 s | 0 | 220 ms |
| /en/pricing | 97 | 100 | 100 | 100 | 0.9 s | 0 | 190 ms |
| /ar/how-it-works | 97 | 100 | 100 | 100 | 0.9 s | 0 | 150 ms |
| /en/contact | 98 | 100 | 100 | 100 | 0.9 s | 0 | 160 ms |
| /ar/resources/manage-multiple-clients | 90 | 100 | 100 | 100 | 0.9 s | 0 | 400 ms |

Targets from the brief (Performance 90+, Accessibility 95+, SEO 95+, LCP ≤ 2.5 s, CLS ≤ 0.1) are met on every audited page. Interaction to Next Paint is not measured by lab Lighthouse; TBT is the lab proxy and stays well under 300 ms on all but the Arabic article (Arabic font decoding on a throttled CPU).

## Issues found and fixed during QA

- Scroll-reveal elements stayed hidden in automated screenshots: caused by smooth scrolling in the test script, not the site; tests now use instant scrolling. Content is fully visible without JavaScript and under `prefers-reduced-motion`.
- Before/after chips truncated labels: widened and allowed wrapping.
- Solution-card vignettes overlapped headings: moved into a dedicated header area.
- Dashboard "Live" badge was not localized: added to content.
- Locale switcher did not keep the page on dynamic routes (`/product/[slug]`): fixed to pass the plain pathname.
- Mobile menu never appeared: the header's backdrop blur made it the containing block for the fixed panel; blur is now disabled while the drawer is open.
- Accessibility: journey tablist used `ol/li` (invalid ARIA children), demo dashboard used headings out of order, muted text and status badges fell below 4.5:1 contrast, locale switcher's accessible name did not include its visible text. All corrected; accessibility scores went from 82–85 to 99–100.
- `/8` opacity token missing in Tailwind: added.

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
