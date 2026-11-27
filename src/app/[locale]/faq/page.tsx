import type { Metadata } from "next";
import { buildMetadata, breadcrumbJsonLd, faqJsonLd } from "@/lib/seo";
import { absoluteUrl } from "@/lib/site";
import { localeStaticParams, resolveLocale, resolveLocaleForMetadata, type LocaleParams } from "@/lib/page";
import { PageHero } from "@/components/sections/PageHero";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Section } from "@/components/ui/Section";
import { JsonLd } from "@/components/ui/JsonLd";
import { FaqAccordion } from "@/components/demos/FaqAccordion";
import { FinalCta } from "@/components/sections/FinalCta";

export const generateStaticParams = localeStaticParams;

export async function generateMetadata({ params }: { params: LocaleParams }): Promise<Metadata> {
  const r = await resolveLocaleForMetadata(params);
  if (!r) return {};
  return buildMetadata({ locale: r.locale, path: "/faq", title: r.content.faq.meta.title, description: r.content.faq.meta.description });
}

export default async function FaqPage({ params }: { params: LocaleParams }) {
  const { locale, content: c } = await resolveLocale(params);
  const f = c.faq;
  const all = f.groups.flatMap((g) => g.items);
  return (
    <>
      <JsonLd
        data={[
          breadcrumbJsonLd([
            { name: c.common.breadcrumbHome, url: absoluteUrl(`/${locale}`) },
            { name: f.eyebrow, url: absoluteUrl(`/${locale}/faq`) },
          ]),
          faqJsonLd(all),
        ]}
      />
      <PageHero eyebrow={f.eyebrow} heading={f.heading} description={f.description} breadcrumbs={<Breadcrumbs items={[{ label: c.common.breadcrumbHome, href: "/" }, { label: f.eyebrow }]} />} />
      <Section tone="cream" size="sm" className="pt-0">
        <div className="mx-auto max-w-3xl space-y-12">
          {f.groups.map((group) => (
            <div key={group.title} className="reveal">
              <h2 className="mb-5 text-display-sm font-bold">{group.title}</h2>
              <FaqAccordion items={group.items} />
            </div>
          ))}
        </div>
      </Section>
      <FinalCta heading={f.cta.heading} description={f.cta.description} primary={f.cta.primary} primaryHref="/contact" />
    </>
  );
}
