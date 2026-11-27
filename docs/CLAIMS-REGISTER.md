# Zameel marketing claims register (English site)

**Status of this document:** working register, last reviewed 2026-11-27.

Zameel has not launched and this repository contains only the marketing website. There is no application code to verify any claim against, so **nothing on this list is verified**. Each line records what the site currently says, where it says it, and how the wording is scoped:

- **core-scope**: a module or capability described as what Zameel is designed to do. Acceptable in early access as long as the product ships it. Must be confirmed against the real implementation before general availability (GA).
- **hedged**: the copy already says "planned", "on the roadmap", "will be confirmed" or similar. Safe to publish now; must be updated (confirmed or removed) at GA.
- **needs-verification**: a specific, checkable statement (a currency list, a behavior, a commitment) that is stated plainly and must be proven, hedged further, or removed before GA.

Every line must be signed off against the shipped product before the "early access" framing (`common.trustNote`, pricing `pendingNote`, legal `draftNotice`) is removed. Arabic copy mirrors most of these claims and should be re-checked once the English wording is settled.

## Positioning and audience

| Claim | Where (file/section) | Status | Note |
|---|---|---|---|
| Business and client management platform for freelancers, agencies, consultants, creative professionals and small businesses in the Middle East | `home.ts` meta/hero, `common.ts` footer, `pages.ts` about/faq | core-scope | Positioning, not a feature. |
| Bilingual Arabic/English product with full right-to-left support, "designed as a bilingual product from the ground up" | `home.ts` regional + faq, `features.ts` (several), `pages.ts` pricing included, howItWorks principles | core-scope | The marketing site is bilingual; the app must be too. Confirm RTL coverage in the app, including documents (PDF output), before GA. |
| "Built for businesses in Qatar, UAE, Saudi Arabia, Kuwait, Bahrain, Oman, Lebanon, Egypt and the wider region" | `home.ts` faq, `pages.ts` faq | hedged | Country-specific services explicitly flagged as arriving at different times. Jordan appears in the lead form country list but not in this sentence. |
| Zameel is "in early access" / "opening early access to businesses across the region" | `common.ts` trustNote, `pages.ts` about/getStarted/contact, `home.ts` faq | hedged | Rewritten from "onboarding early-access businesses" / "join businesses trying Zameel", which implied existing customers. Do not add customer counts, logos or testimonials until real. |
| "Is Zameel a HoneyBook or CRM alternative?" with "designed to cover the same ground as platforms in this category" | `pages.ts` faq | hedged | Rewritten from a flat parity claim. **Business decision:** naming a competitor's trademark in the FAQ should be approved by whoever owns legal/brand. |
| Mission: "accessible, connected and locally relevant digital tools" | `pages.ts` about.mission | core-scope | "intelligent" removed from mission and hero to avoid implying an AI assistant. |

## Client management

| Claim | Where (file/section) | Status | Note |
|---|---|---|---|
| Client and lead records with contact details, company, preferred language and notes, in Arabic or English | `features.ts` client-management capabilities/faq, `pages.ts` help | core-scope | |
| Inquiries captured as leads with service, source and budget; converted to clients "without retyping anything" / "one click" | `features.ts` client-management, `demos.ts` journey, `pages.ts` howItWorks | core-scope | Journey copy rewritten so it no longer implies a website-form integration captures inquiries automatically. "From any channel" rewritten to "whichever channel it came through" (manual capture). |
| Configurable pipeline stages ("rename stages to match how your business qualifies opportunities") | `features.ts` client-management, `pages.ts` help | core-scope | |
| Full relationship history per client (proposals, contracts, projects, appointments, invoices) | `features.ts` client-management connects | core-scope | Depends on every module shipping. |
| Spreadsheet import of clients | `features.ts` client-management faq | hedged | "Planned as part of onboarding"; team "will help" during early access. |
| No stated client limit; "any limits by plan will be stated on the pricing page" | `features.ts` client-management faq, `home.ts` faq | hedged | |

## Project management

| Claim | Where (file/section) | Status | Note |
|---|---|---|---|
| Tasks with owners, due dates, status, grouped by milestone/phase | `features.ts` project-management capabilities | core-scope | |
| Due dates appear on dashboard and calendar | `features.ts` project-management, `pages.ts` help | core-scope | |
| Project progress/completion visible, including "what is waiting on the client" | `features.ts` project-management | core-scope | Implies a "waiting on client" task state. |
| Files (briefs, drafts, finals) attached to projects | `features.ts` project-management capabilities | core-scope | File storage limits per plan not stated anywhere. |
| Accepted proposal becomes a project "with the agreed scope already in place" | `features.ts` project-management/proposals, `pages.ts` help | core-scope | Cross-module automation; confirm. |
| Task assignment to team members | `features.ts` project-management workflow + faq, `solutions.ts` agencies | hedged | Stated as "on a team plan" / "planned for the Business plan". |
| Clients follow project progress in the portal | `features.ts` project-management, `pages.ts` howItWorks, `solutions.ts` | core-scope | Depends on client portal. |

## Proposals and quotations

| Claim | Where (file/section) | Status | Note |
|---|---|---|---|
| Proposals and quotations built from a reusable service library | `features.ts` proposals, `pages.ts` help | core-scope | |
| Documents in Arabic or English, branded | `features.ts` proposals/invoicing | core-scope | Confirm bilingual PDF rendering. |
| Currencies "including QAR, AED, SAR, KWD, BHD, OMR, EGP and USD" (proposals) and "QAR, AED, SAR, KWD, BHD, OMR, EGP, LBP, USD and EUR ... final list will be confirmed at launch" (FAQs) | `features.ts` proposals capabilities + invoicing faq, `pages.ts` faq | hedged | Lists made consistent and now explicitly provisional. **Business decision:** confirm the launch currency list (LBP in particular) and whether multi-currency per client is supported. |
| Proposal status: drafted, sent, viewed, accepted; "you'll know when it has been viewed"; "proposal not viewed in 3 days" automation | `features.ts` proposals + automation, `demos.ts` journey/previews, `pages.ts` help/howItWorks, `solutions.ts` | needs-verification | View tracking requires the client to open the document through Zameel (portal or tracked link). Stated plainly in many places; confirm or soften before GA. |
| Clients review proposals and acceptance can be recorded; online acceptance and e-signatures to be described after legal review | `features.ts` proposals faq | hedged | |

## Contracts and agreements

| Claim | Where (file/section) | Status | Note |
|---|---|---|---|
| Agreement records with scope, dates, value, status, linked to client and project | `features.ts` contracts | core-scope | |
| Reusable standard terms and own contract templates | `features.ts` contracts capabilities/faq | core-scope | |
| Upload signed copies and related documents | `features.ts` contracts | core-scope | |
| Electronic signatures | `features.ts` contracts faq, `pages.ts` faq | hedged | Explicitly not claimed; "attach agreements signed through your usual process". Keep this wording until legal review per country is done. |
| "Documents in one safe place" | `features.ts` contracts capability title | needs-verification | Mild security connotation; acceptable as plain English, but do not escalate to "secure storage" without a reviewed security statement. |

## Invoicing and payments

| Claim | Where (file/section) | Status | Note |
|---|---|---|---|
| Invoices generated from accepted proposals and milestones | `features.ts` invoicing, `pages.ts` help | core-scope | |
| Bilingual, branded invoices with business details | `features.ts` invoicing | core-scope | |
| Invoice status tracked from draft/sent to paid "as you record payments"; outstanding balance on dashboard and reports | `features.ts` invoicing, `demos.ts`, `pages.ts` help | core-scope | Rewritten so status is user-recorded, not implied to update itself (no payment integration). |
| Overdue invoice reminders (prepared for you to send) | `features.ts` invoicing + automation | core-scope | In-app reminders only; see Automation for sending channels. |
| Online payment collection / named payment providers | `home.ts` faq, `features.ts` invoicing faq, `pages.ts` faq | hedged | Explicitly not claimed. Invoices "carry your own payment instructions, such as bank transfer details". |
| VAT / e-invoicing compliance | `features.ts` invoicing faq | hedged | Explicitly not claimed; configurable tax lines only. |
| Tax lines you configure | `features.ts` invoicing faq | core-scope | |
| Retainer and milestone invoicing | `solutions.ts` agencies/consultants | core-scope | Recurring/retainer invoices are not described on the invoicing page itself; confirm or treat as a manual workflow. |

## Scheduling

| Claim | Where (file/section) | Status | Note |
|---|---|---|---|
| Appointments linked to clients and projects; deadlines on the same calendar | `features.ts` scheduling, `pages.ts` help | core-scope | |
| Reminders ahead of appointments and deadlines (for the user) | `features.ts` scheduling, `pages.ts` help | core-scope | "Keep you and your clients on time" rewritten; client-side reminders would require a sending channel. |
| Calendar views "designed around your local working week and holidays" | `features.ts` scheduling, `pages.ts` howItWorks principles | needs-verification | Requires per-country weekend/holiday configuration. Softened from "respect"; confirm scope before GA. |
| Client self-booking | `features.ts` scheduling faq | hedged | Planned, portal-dependent. |
| Google Calendar / Outlook sync | `features.ts` scheduling faq, `pages.ts` faq | hedged | Roadmap only. |

## Workflow automation

| Claim | Where (file/section) | Status | Note |
|---|---|---|---|
| Stage-based workflows (lead qualified, proposal accepted, project completed) that create projects, tasks, checklists | `features.ts` automation, `demos.ts` previews | core-scope | |
| Automatic reminders for unanswered proposals, upcoming appointments, overdue invoices | `features.ts` automation | core-scope | In-app only. |
| Templates that pull in client and project details (proposals, agreements, messages) | `features.ts` automation | core-scope | "Messages" templates imply a messaging surface; confirm. |
| Customizable automations | `features.ts` automation faq | core-scope | |
| Automatic sending to clients via email / WhatsApp | `features.ts` automation faq, `pages.ts` faq | hedged | Explicitly not claimed; "we don't list a channel as available before it is". |

## Client portal

| Claim | Where (file/section) | Status | Note |
|---|---|---|---|
| Private, per-client portal showing proposals, agreements, progress, files, invoices | `features.ts` client-portal, `solutions.ts`, `pages.ts` help | core-scope | |
| Portal in the client's preferred language and direction | `features.ts` client-portal | core-scope | |
| Branded with the user's name, logo and colors | `features.ts` client-portal, `solutions.ts` agencies/creatives | needs-verification | **Business decision:** the pricing page lists "Client portal" under Professional and "Branded client portal" under Business, while the portal page describes branding as standard. Decide which plan gets branding and align copy. |
| "Clients only see what belongs to them, and you control what is shared" | `features.ts` client-portal | core-scope | Access-control behavior; must be verified in the implementation. |
| Clients access via "a private invitation"; sign-in method to be documented | `features.ts` client-portal faq | hedged | Rewritten from "secure invitation" to avoid an unreviewed security claim. |

## Business insights

| Claim | Where (file/section) | Status | Note |
|---|---|---|---|
| Invoiced / paid / outstanding by period, client and currency | `features.ts` insights | core-scope | |
| Pipeline value and proposal conversion | `features.ts` insights | core-scope | |
| Project health and client activity ("relationships going quiet") | `features.ts` insights | core-scope | "Going quiet" implies last-contact tracking. |
| Reports "build themselves" from recorded work | `features.ts` insights, `pages.ts` howItWorks | core-scope | |
| Export of report data | `features.ts` insights faq | hedged | Planned; formats to be confirmed. |
| "Not accounting reports" / does not replace accounting software | `features.ts` insights faq | hedged | Keep; protects against accounting/tax expectations. |
| Consultants "review what each engagement has brought in" | `solutions.ts` consultants | core-scope | Rewritten from "engagement profitability"; no cost tracking is described anywhere on the site. |

## Teams, security, data and account

| Claim | Where (file/section) | Status | Note |
|---|---|---|---|
| Team members, permissions, shared pipeline and account visibility | `pages.ts` pricing (Business), `home.ts` security + faq, `pages.ts` faq, `solutions.ts` agencies | hedged | "Planned for the Business plan"; seats and roles to be confirmed. Home security item rewritten to "team plans are designed so you decide who ... can see and change". |
| Sign in with your own credentials | `home.ts` security | core-scope | Basic authentication. |
| "Your data stays yours" / "your business data belongs to you" | `home.ts` security, `pages.ts` faq/help/pricing | core-scope | Ownership statement; must match the final Terms of Service. |
| Data export ("exportable on request"; "export options will be documented as released") | `pages.ts` pricing included, help, faq | hedged | "On request" means a manual process during early access. Confirm who handles it. |
| Specific security measures and certifications "will be published once independently reviewed" | `home.ts` security note | hedged | No encryption, uptime, residency, ISO/SOC/GDPR/PDPL claims anywhere on the marketing site. Privacy Policy draft now says measures are "planned to include" with a placeholder. |
| Privacy policy "explains in plain language what we collect, why, and how to exercise your rights" | `home.ts` security, `pages.ts` legal | hedged | Legal pages carry a draft notice and placeholders. |
| "Create your account / start organizing your business today" | `pages.ts` getStarted.hasApp* | hedged | Only rendered when a signup URL is configured, i.e. once an app exists. Re-read this copy before enabling. |

## Pricing and commercial

| Claim | Where (file/section) | Status | Note |
|---|---|---|---|
| Starter / Professional / Business plans with listed highlights | `pages.ts` pricing, `home.ts` pricing | hedged | Pending note states pricing, billing cycles and limits are being confirmed. No prices, trials or discounts stated. Home pricing teaser now says plans are being finalized. |
| Free trial | `pages.ts` pricing faq | hedged | Explicitly not advertised until confirmed. |
| Plan switching | `pages.ts` pricing faq | hedged | Procedure deferred to the Subscription policy. |
| Billing currencies and payment methods | `pages.ts` pricing faq | hedged | Deferred to time of subscription. |
| "Priority onboarding support" (Business) and "Onboarding guidance from the Zameel team" (all plans) | `pages.ts` pricing | needs-verification | Service commitment; confirm staffing before GA. |
| Response time: "We aim to respond within two business days" | `pages.ts` contact, form success | needs-verification | Softened from a flat promise in the form success message. Operational commitment; confirm. |
| Replies in Arabic or English | `pages.ts` contact/faq/help | needs-verification | Staffing commitment. |

## Demos and sample data

| Claim | Where (file/section) | Status | Note |
|---|---|---|---|
| Dashboard preview with stats, activity, projects, invoices | `demos.ts` dashboard | hedged | Labeled "Illustrative product preview · Sample data". Badge renamed from "Live" to "Preview" so the pulsing indicator does not read as live data. Arabic `liveLabel` ("مباشر") still says "Live" and should be changed in the Arabic file. |
| Journey explorer and feature previews | `demos.ts` journey/featurePreviews | hedged | Labeled "Interactive concept · Fictional data". Names, amounts and percentages are invented. |
| Before/after comparison ("Manual follow-ups" to "Connected workflows", etc.) | `demos.ts` beforeAfter | core-scope | Generic benefit framing. |

## Resource articles (content/resources/en)

| Claim | Where (file/section) | Status | Note |
|---|---|---|---|
| Zameel "is built with agencies like this in mind" / "is being built as a bilingual platform" / "is designed with that workflow in mind" / "is being designed from that starting point" | closing paragraphs of all 10 articles | hedged | Every article closes with a "designed/being built" statement and a link to a product or solution page. No availability or outcome claims. Article advice (PDF export, automatic reminders, client portals) describes practices in general, not Zameel features. |
