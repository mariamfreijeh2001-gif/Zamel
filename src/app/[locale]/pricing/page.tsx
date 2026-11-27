import type { Metadata } from "next";
import { Check } from "lucide-react";
import { buildMetadata, breadcrumbJsonLd, faqJsonLd } from "@/lib/seo";
import { absoluteUrl } from "@/lib/site";
import { localeStaticParams, resolveLocale, resolveLocaleForMetadata, type LocaleParams } from "@/lib/page";
import { PageHero } from "@/components/sections/PageHero";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Section, SectionHeading } from "@/components/ui/Section";
import { CtaLink } from "@/components/ui/CtaLink";
import { JsonLd } from "@/components/ui/JsonLd";
import { FaqAccordion } from "@/components/demos/FaqAccordion";
import { LeadForm } from "@/components/demos/LeadForm";
import { ComparisonTable } from "@/components/sections/ComparisonTable";
import { cn } from "@/lib/utils";

export const generateStaticParams = localeStaticParams;

export async function generateMetadata({ params }: { params: LocaleParams }): Promise<Metadata> {
  const r = await resolveLocaleForMetadata(params);
  if (!r) return {};
  return buildMetadata({ locale: r.locale, path: "/pricing", title: r.content.pricing.meta.title, description: r.content.pricing.meta.description });
}

export default async function PricingPage({ params }: { params: LocaleParams }) {
  const { locale, content: c } = await resolveLocale(params);
  const p = c.pricing;
  return (
    <>
      <JsonLd
        data={[
          breadcrumbJsonLd([
            { name: c.common.breadcrumbHome, url: absoluteUrl(`/${locale}`) },
            { name: c.nav.pricing, url: absoluteUrl(`/${locale}/pricing`) },
          ]),
          faqJsonLd(p.faqs),
        ]}
      />
      <PageHero eyebrow={p.eyebrow} heading={p.heading} description={p.description} breadcrumbs={<Breadcrumbs items={[{ label: c.common.breadcrumbHome, href: "/" }, { label: c.nav.pricing }]} />} />

      <Section tone="cream" size="sm" className="pt-0">
        <p className="reveal mx-auto mb-10 max-w-2xl rounded-2xl bg-amber-100 px-5 py-3 text-center text-sm text-amber-600 ring-1 ring-amber/30">{p.pendingNote}</p>
        <div className="grid gap-5 lg:grid-cols-3">
          {p.tiers.map((tier, i) => (
            <div
              key={tier.id}
              className={cn("reveal flex flex-col rounded-3xl p-7 ring-1", tier.featured ? "bg-forest-900 text-cream-50 ring-forest-900 shadow-lift lg:-my-3 lg:py-10" : "bg-white ring-forest-900/8")}
              style={{ transitionDelay: `${i * 70}ms` }}
            >
              <h2 className={cn("text-2xl font-bold", tier.featured ? "text-cream-50" : "text-forest-900")}>{tier.name}</h2>
              <p className={cn("mt-1 text-sm font-medium", tier.featured ? "text-mint-300" : "text-forest-600")}>{tier.audience}</p>
              <p className={cn("mt-4 text-sm leading-relaxed", tier.featured ? "text-cream-100/75" : "text-ink-500")}>{tier.description}</p>
              <ul className="mt-6 flex-1 space-y-2.5" role="list">
                {tier.highlights.map((h) => (
                  <li key={h} className="flex items-start gap-2.5 text-sm">
                    <Check className={cn("mt-0.5 h-4 w-4 shrink-0", tier.featured ? "text-mint-300" : "text-forest-600")} aria-hidden="true" />
                    <span className={tier.featured ? "text-cream-100" : "text-ink-700"}>{h}</span>
                  </li>
                ))}
              </ul>
              <CtaLink href="#request-pricing" variant={tier.featured ? "mint" : "secondary"} className="mt-8 w-full">
                {tier.cta}
              </CtaLink>
            </div>
          ))}
        </div>
        <div className="reveal mx-auto mt-12 max-w-3xl rounded-3xl bg-white p-7 ring-1 ring-forest-900/8">
          <h2 className="text-lg font-bold text-forest-900">{p.includedHeading}</h2>
          <ul className="mt-4 grid gap-2.5 sm:grid-cols-2" role="list">
            {p.included.map((item) => (
              <li key={item} className="flex items-start gap-2.5 text-sm text-ink-700">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-forest-600" aria-hidden="true" />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <Section tone="white" size="lg" labelledBy="compare-heading">
        <ComparisonTable data={p.comparison} tiers={p.tiers} />
      </Section>

      <Section tone="cream" size="lg" id="request-pricing" labelledBy="request-pricing-heading" className="scroll-mt-20">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
          <div className="reveal">
            <p className="eyebrow">{p.eyebrow}</p>
            <h2 id="request-pricing-heading" className="mt-3 text-display-md font-bold">
              {p.cta.heading}
            </h2>
            <p className="mt-4 text-ink-500">{p.cta.description}</p>
          </div>
          <div className="reveal rounded-3xl bg-cream p-6 ring-1 ring-forest-900/8 sm:p-8">
            <LeadForm locale={locale} content={c.form} source="pricing" heading={p.cta.primary} />
          </div>
        </div>
      </Section>

      <Section tone="white" size="md" labelledBy="pricing-faq-heading">
        <div className="mx-auto max-w-3xl">
          <SectionHeading id="pricing-faq-heading" heading={p.faqHeading} />
          <div className="reveal mt-8">
            <FaqAccordion items={p.faqs} />
          </div>
        </div>
      </Section>
    </>
  );
}
