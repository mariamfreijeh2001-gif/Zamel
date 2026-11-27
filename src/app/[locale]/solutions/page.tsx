import type { Metadata } from "next";
import { buildMetadata, breadcrumbJsonLd } from "@/lib/seo";
import { absoluteUrl } from "@/lib/site";
import { localeStaticParams, resolveLocale, resolveLocaleForMetadata, type LocaleParams } from "@/lib/page";
import { PageHero } from "@/components/sections/PageHero";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Section } from "@/components/ui/Section";
import { SolutionCard } from "@/components/sections/Cards";
import { FinalCta } from "@/components/sections/FinalCta";
import { JsonLd } from "@/components/ui/JsonLd";

export const generateStaticParams = localeStaticParams;

export async function generateMetadata({ params }: { params: LocaleParams }): Promise<Metadata> {
  const r = await resolveLocaleForMetadata(params);
  if (!r) return {};
  return buildMetadata({ locale: r.locale, path: "/solutions", title: r.content.common.solutionsPageMeta.title, description: r.content.common.solutionsPageMeta.description });
}

export default async function SolutionsIndexPage({ params }: { params: LocaleParams }) {
  const { locale, content: c } = await resolveLocale(params);
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: c.common.breadcrumbHome, url: absoluteUrl(`/${locale}`) },
          { name: c.nav.solutions, url: absoluteUrl(`/${locale}/solutions`) },
        ])}
      />
      <PageHero
        eyebrow={c.nav.solutions}
        heading={c.common.solutionsIndexHeading}
        description={c.common.solutionsIndexDescription}
        breadcrumbs={<Breadcrumbs items={[{ label: c.common.breadcrumbHome, href: "/" }, { label: c.nav.solutions }]} />}
      />
      <Section tone="cream" size="sm" className="pt-0">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {c.solutions.map((s, i) => (
            <SolutionCard key={s.slug} solution={s} ctaLabel={c.common.exploreSolution} index={i} headingLevel="h2" />
          ))}
        </div>
      </Section>
      <FinalCta heading={c.home.finalCta.heading} description={c.home.finalCta.description} primary={c.home.finalCta.primaryCta} secondary={c.home.finalCta.secondaryCta} />
    </>
  );
}
