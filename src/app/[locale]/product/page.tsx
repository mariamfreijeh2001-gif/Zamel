import type { Metadata } from "next";
import { buildMetadata, breadcrumbJsonLd } from "@/lib/seo";
import { absoluteUrl } from "@/lib/site";
import { localeStaticParams, resolveLocale, resolveLocaleForMetadata, type LocaleParams } from "@/lib/page";
import { PageHero } from "@/components/sections/PageHero";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Section, SectionHeading } from "@/components/ui/Section";
import { FeatureCard } from "@/components/sections/Cards";
import { FeatureTabs } from "@/components/demos/FeatureTabs";
import { FinalCta } from "@/components/sections/FinalCta";
import { JsonLd } from "@/components/ui/JsonLd";

export const generateStaticParams = localeStaticParams;

export async function generateMetadata({ params }: { params: LocaleParams }): Promise<Metadata> {
  const r = await resolveLocaleForMetadata(params);
  if (!r) return {};
  return buildMetadata({ locale: r.locale, path: "/product", title: r.content.common.productPageMeta.title, description: r.content.common.productPageMeta.description });
}

export default async function ProductIndexPage({ params }: { params: LocaleParams }) {
  const { locale, content: c } = await resolveLocale(params);
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: c.common.breadcrumbHome, url: absoluteUrl(`/${locale}`) },
          { name: c.nav.product, url: absoluteUrl(`/${locale}/product`) },
        ])}
      />
      <PageHero
        eyebrow={c.nav.product}
        heading={c.common.featuresIndexHeading}
        description={c.common.featuresIndexDescription}
        breadcrumbs={<Breadcrumbs items={[{ label: c.common.breadcrumbHome, href: "/" }, { label: c.nav.product }]} />}
      />
      <Section tone="cream" size="sm" className="pt-0">
        <div className="reveal">
          <FeatureTabs locale={locale} features={c.features} previews={c.featurePreviews} headingLevel="h2" />
        </div>
      </Section>
      <Section tone="white" size="lg" labelledBy="all-features-heading">
        <SectionHeading id="all-features-heading" heading={c.common.modulesHeading} />
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {c.features.map((f, i) => (
            <FeatureCard key={f.slug} feature={f} index={i} />
          ))}
        </div>
        <p className="reveal mx-auto mt-10 max-w-2xl text-center text-sm text-ink-400">{c.common.trustNote}</p>
      </Section>
      <FinalCta heading={c.home.finalCta.heading} description={c.home.finalCta.description} primary={c.home.finalCta.primaryCta} secondary={c.nav.howItWorks} secondaryHref="/how-it-works" />
    </>
  );
}
