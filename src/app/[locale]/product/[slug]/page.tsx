import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { routing } from "@/i18n/routing";
import { featureSlugs, getFeature } from "@/content";
import { buildMetadata, breadcrumbJsonLd, faqJsonLd } from "@/lib/seo";
import { absoluteUrl, signupUrl } from "@/lib/site";
import { resolveLocale, resolveLocaleForMetadata, type SlugParams } from "@/lib/page";
import { PageHero } from "@/components/sections/PageHero";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Section, SectionHeading } from "@/components/ui/Section";
import { CtaLink } from "@/components/ui/CtaLink";
import { Icon } from "@/components/ui/Icon";
import { JsonLd } from "@/components/ui/JsonLd";
import { FaqAccordion } from "@/components/demos/FaqAccordion";
import { FeatureCard } from "@/components/sections/Cards";
import { FinalCta } from "@/components/sections/FinalCta";
import { BeforeAfterList } from "@/components/sections/BeforeAfterList";
import { DocumentPreview } from "@/components/sections/DocumentPreview";
import { Logo } from "@/components/ui/Logo";
import { cn, toneClasses } from "@/lib/utils";

export function generateStaticParams() {
  return routing.locales.flatMap((locale) => featureSlugs.map((slug) => ({ locale, slug })));
}

export async function generateMetadata({ params }: { params: SlugParams }): Promise<Metadata> {
  const r = await resolveLocaleForMetadata(params);
  const { slug } = await params;
  if (!r) return {};
  const feature = getFeature(r.locale, slug);
  if (!feature) return {};
  return buildMetadata({ locale: r.locale, path: `/product/${slug}`, title: feature.meta.title, description: feature.meta.description });
}

export default async function FeaturePage({ params }: { params: SlugParams }) {
  const { locale, content: c } = await resolveLocale(params);
  const { slug } = await params;
  const feature = getFeature(locale, slug);
  if (!feature) notFound();
  const preview = c.featurePreviews.find((p) => p.slug === feature.slug);
  const related = feature.connects.related.map((s) => c.features.find((f) => f.slug === s)).filter((f): f is NonNullable<typeof f> => Boolean(f));

  return (
    <>
      <JsonLd
        data={[
          breadcrumbJsonLd([
            { name: c.common.breadcrumbHome, url: absoluteUrl(`/${locale}`) },
            { name: c.nav.product, url: absoluteUrl(`/${locale}/product`) },
            { name: feature.name, url: absoluteUrl(`/${locale}/product/${feature.slug}`) },
          ]),
          faqJsonLd(feature.faqs),
        ]}
      />
      <PageHero
        eyebrow={feature.hero.eyebrow}
        heading={feature.hero.heading}
        description={feature.hero.description}
        align="start"
        breadcrumbs={<Breadcrumbs items={[{ label: c.common.breadcrumbHome, href: "/" }, { label: c.nav.product, href: "/product" }, { label: feature.name }]} />}
      >
        <CtaLink href={signupUrl ?? "/get-started"} arrow>
          {signupUrl ? c.common.getStarted : c.common.requestEarlyAccess}
        </CtaLink>
        <CtaLink href="/how-it-works" variant="secondary">
          {c.nav.howItWorks}
        </CtaLink>
      </PageHero>

      {/* Preview + capabilities */}
      <Section tone="cream" size="sm" className="pt-0">
        <div className="grid items-start gap-10 lg:grid-cols-[1.1fr_1fr] lg:gap-14">
          <div className="reveal surface overflow-hidden bg-white shadow-lift">
            <div className="flex items-center justify-between border-b border-forest-900/8 bg-cream-100 px-4 py-2.5">
              <Logo locale={locale} className="scale-75 origin-start" />
              <span className="text-xs font-medium text-ink-500">{preview?.title}</span>
            </div>
            <div className="p-4 sm:p-5">
              <ul className="divide-y divide-forest-900/8 rounded-xl ring-1 ring-forest-900/8" role="list">
                {(preview?.rows ?? []).map((r) => (
                  <li key={r.primary} className="flex items-center justify-between gap-3 px-3.5 py-3">
                    <span className="min-w-0">
                      <span className="block truncate text-sm font-semibold text-ink-900">{r.primary}</span>
                      <span className="block truncate text-xs text-ink-500">{r.secondary}</span>
                    </span>
                    <span className={cn("shrink-0 rounded-full px-2.5 py-1 text-[11px] font-semibold ring-1", toneClasses[r.tone ?? "mint"])}>{r.meta}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-3 text-center text-[11px] text-ink-400">{c.common.illustrativePreview}</p>
            </div>
          </div>
          <div>
            <h2 className="reveal text-display-sm font-bold">{c.common.capabilitiesHeading}</h2>
            <ul className="mt-6 space-y-4" role="list">
              {feature.capabilities.map((cap, i) => (
                <li key={cap.title} className="reveal flex gap-4" style={{ transitionDelay: `${i * 60}ms` }}>
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-mint-100 text-forest-700">
                    <Icon name={cap.icon ?? feature.icon} className="h-5 w-5" />
                  </span>
                  <div>
                    <h3 className="text-base font-bold text-forest-900">{cap.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-ink-500">{cap.description}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      {/* Workflow */}
      <Section tone="white" size="lg" labelledBy="workflow-heading">
        <SectionHeading id="workflow-heading" eyebrow={c.common.workflowHeading} heading={feature.workflow.heading} description={feature.workflow.description} />
        <ol className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-4" role="list">
          {feature.workflow.steps.map((step, i) => (
            <li key={step} className="reveal relative rounded-3xl bg-cream p-6 ring-1 ring-forest-900/8" style={{ transitionDelay: `${i * 70}ms` }}>
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-forest-900 text-xs font-bold text-cream-50">{i + 1}</span>
              <p className="mt-4 text-sm leading-relaxed text-ink-700">{step}</p>
            </li>
          ))}
        </ol>
      </Section>

      {/* Without / with */}
      <Section tone="cream" size="lg" labelledBy="comparison-heading">
        <BeforeAfterList heading={feature.comparison.heading} description={feature.comparison.description} rows={feature.comparison.rows} beforeLabel={c.beforeAfter.beforeLabel} afterLabel={c.beforeAfter.afterLabel} />
        {feature.slug === "proposals" || feature.slug === "contracts" || feature.slug === "invoicing" ? (
          <div className="mt-14">
            <DocumentPreview locale={locale} slug={feature.slug} sample={c.journey.sample} />
            <p className="mt-4 text-center text-xs text-ink-400">{c.common.illustrativePreview}</p>
          </div>
        ) : null}
      </Section>

      {/* Connects */}
      <Section tone="mint" size="lg" labelledBy="connects-heading">
        <SectionHeading id="connects-heading" eyebrow={c.common.relatedFeatures} heading={feature.connects.heading} description={feature.connects.description} />
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {related.map((f, i) => (
            <FeatureCard key={f.slug} feature={f} ctaLabel={c.common.exploreFeature} index={i} />
          ))}
        </div>
      </Section>

      {/* FAQ */}
      <Section tone="cream" size="md" labelledBy="feature-faq-heading">
        <div className="mx-auto max-w-3xl">
          <h2 id="feature-faq-heading" className="reveal text-display-sm font-bold text-center">
            {c.common.featureFaqHeading}
          </h2>
          <div className="reveal mt-8">
            <FaqAccordion items={feature.faqs} />
          </div>
          <p className="reveal mt-6 text-center text-sm text-ink-400">{c.common.trustNote}</p>
        </div>
      </Section>

      <FinalCta heading={c.common.featureCta.heading} description={c.common.featureCta.description} primary={c.common.featureCta.primary} secondary={c.common.featureCta.secondary} secondaryHref="/product" />
    </>
  );
}
