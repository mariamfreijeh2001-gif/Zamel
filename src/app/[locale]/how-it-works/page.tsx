import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { buildMetadata, breadcrumbJsonLd } from "@/lib/seo";
import { absoluteUrl } from "@/lib/site";
import { localeStaticParams, resolveLocale, resolveLocaleForMetadata, type LocaleParams } from "@/lib/page";
import { PageHero } from "@/components/sections/PageHero";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Section, SectionHeading } from "@/components/ui/Section";
import { JsonLd } from "@/components/ui/JsonLd";
import { Icon } from "@/components/ui/Icon";
import { JourneyExplorer } from "@/components/demos/JourneyExplorer";
import { BeforeAfter } from "@/components/demos/BeforeAfter";
import { ItemGrid } from "@/components/sections/Cards";
import { FinalCta } from "@/components/sections/FinalCta";

export const generateStaticParams = localeStaticParams;

export async function generateMetadata({ params }: { params: LocaleParams }): Promise<Metadata> {
  const r = await resolveLocaleForMetadata(params);
  if (!r) return {};
  return buildMetadata({ locale: r.locale, path: "/how-it-works", title: r.content.howItWorks.meta.title, description: r.content.howItWorks.meta.description });
}

export default async function HowItWorksPage({ params }: { params: LocaleParams }) {
  const { locale, content: c } = await resolveLocale(params);
  const h = c.howItWorks;
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: c.common.breadcrumbHome, url: absoluteUrl(`/${locale}`) },
          { name: c.nav.howItWorks, url: absoluteUrl(`/${locale}/how-it-works`) },
        ])}
      />
      <PageHero eyebrow={h.eyebrow} heading={h.heading} description={h.description} breadcrumbs={<Breadcrumbs items={[{ label: c.common.breadcrumbHome, href: "/" }, { label: c.nav.howItWorks }]} />} />

      <Section tone="cream" size="sm" className="pt-0">
        <div className="reveal">
          <JourneyExplorer locale={locale} data={c.journey} headingLevel="h2" />
        </div>
      </Section>

      <Section tone="white" size="lg" labelledBy="steps-heading">
        <SectionHeading id="steps-heading" heading={c.journey.heading} />
        <ol className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3" role="list">
          {h.steps.map((step, i) => {
            const feature = c.features.find((f) => f.slug === step.feature);
            return (
              <li key={step.title} className="reveal flex flex-col rounded-3xl bg-cream p-6 ring-1 ring-forest-900/8" style={{ transitionDelay: `${i * 60}ms` }}>
                <div className="flex items-center gap-3">
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-forest-900 text-xs font-bold text-cream-50">{i + 1}</span>
                  {feature ? (
                    <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-mint-100 text-forest-700">
                      <Icon name={feature.icon} className="h-4 w-4" />
                    </span>
                  ) : null}
                </div>
                <h3 className="mt-4 text-lg font-bold text-forest-900">{step.title}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-ink-500">{step.description}</p>
                {feature ? (
                  <Link href={`/product/${feature.slug}`} className="group mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-forest-700 hover:text-forest-900">
                    {feature.name}
                    <ArrowRight className="h-4 w-4 flip-rtl transition-transform group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5" aria-hidden="true" />
                  </Link>
                ) : null}
              </li>
            );
          })}
        </ol>
      </Section>

      <Section tone="cream" size="lg" labelledBy="problem-heading">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div className="reveal">
            <h2 id="problem-heading" className="text-display-md font-semibold">
              {c.home.problem.heading}
            </h2>
            <p className="mt-6 text-lg font-medium leading-relaxed text-ink-700">{c.home.problem.lead}</p>
            <p className="mt-4 leading-relaxed text-ink-500">{c.home.problem.description}</p>
          </div>
          <BeforeAfter locale={locale} data={c.beforeAfter} />
        </div>
      </Section>

      <Section tone="white" size="lg" labelledBy="principles-heading">
        <SectionHeading id="principles-heading" heading={h.principles.heading} />
        <ItemGrid items={h.principles.items} className="mt-12" />
      </Section>

      <FinalCta heading={h.cta.heading} description={h.cta.description} primary={h.cta.primary} secondary={h.cta.secondary} />
    </>
  );
}
