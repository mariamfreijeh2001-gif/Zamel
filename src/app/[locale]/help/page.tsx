import type { Metadata } from "next";
import { buildMetadata, breadcrumbJsonLd } from "@/lib/seo";
import { absoluteUrl } from "@/lib/site";
import { localeStaticParams, resolveLocale, resolveLocaleForMetadata, type LocaleParams } from "@/lib/page";
import { PageHero } from "@/components/sections/PageHero";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Section } from "@/components/ui/Section";
import { JsonLd } from "@/components/ui/JsonLd";
import { FinalCta } from "@/components/sections/FinalCta";
import { HelpSearch } from "@/components/demos/HelpSearch";

export const generateStaticParams = localeStaticParams;

export async function generateMetadata({ params }: { params: LocaleParams }): Promise<Metadata> {
  const r = await resolveLocaleForMetadata(params);
  if (!r) return {};
  return buildMetadata({ locale: r.locale, path: "/help", title: r.content.help.meta.title, description: r.content.help.meta.description });
}

export default async function HelpPage({ params }: { params: LocaleParams }) {
  const { locale, content: c } = await resolveLocale(params);
  const h = c.help;
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: c.common.breadcrumbHome, url: absoluteUrl(`/${locale}`) },
          { name: h.eyebrow, url: absoluteUrl(`/${locale}/help`) },
        ])}
      />
      <PageHero eyebrow={h.eyebrow} heading={h.heading} description={h.description} breadcrumbs={<Breadcrumbs items={[{ label: c.common.breadcrumbHome, href: "/" }, { label: h.eyebrow }]} />} />
      <Section tone="cream" size="sm" className="pt-0">
        <HelpSearch data={h} />
      </Section>
      <FinalCta heading={h.contactCta.heading} description={h.contactCta.description} primary={h.contactCta.primary} primaryHref="/contact" />
    </>
  );
}
