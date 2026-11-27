import type { Metadata } from "next";
import { buildMetadata, breadcrumbJsonLd } from "@/lib/seo";
import { absoluteUrl } from "@/lib/site";
import { localeStaticParams, resolveLocale, resolveLocaleForMetadata, type LocaleParams } from "@/lib/page";
import { PageHero } from "@/components/sections/PageHero";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Section, SectionHeading } from "@/components/ui/Section";
import { JsonLd } from "@/components/ui/JsonLd";
import { Logo } from "@/components/ui/Logo";
import { FinalCta } from "@/components/sections/FinalCta";
import { ItemGrid } from "@/components/sections/Cards";

export const generateStaticParams = localeStaticParams;

export async function generateMetadata({ params }: { params: LocaleParams }): Promise<Metadata> {
  const r = await resolveLocaleForMetadata(params);
  if (!r) return {};
  return buildMetadata({ locale: r.locale, path: "/about", title: r.content.about.meta.title, description: r.content.about.meta.description });
}

export default async function AboutPage({ params }: { params: LocaleParams }) {
  const { locale, content: c } = await resolveLocale(params);
  const a = c.about;
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: c.common.breadcrumbHome, url: absoluteUrl(`/${locale}`) },
          { name: c.nav.about, url: absoluteUrl(`/${locale}/about`) },
        ])}
      />
      <PageHero eyebrow={a.eyebrow} heading={a.heading} breadcrumbs={<Breadcrumbs items={[{ label: c.common.breadcrumbHome, href: "/" }, { label: c.nav.about }]} />} />

      <Section tone="cream" size="sm" className="pt-0">
        <div className="mx-auto max-w-3xl space-y-6 text-lg leading-relaxed text-ink-700">
          {a.intro.map((p) => (
            <p key={p} className="reveal">
              {p}
            </p>
          ))}
        </div>
      </Section>

      <Section tone="white" size="lg">
        <div className="grid gap-5 lg:grid-cols-2">
          <div className="reveal rounded-3xl bg-forest-900 p-8 text-cream-50 sm:p-10">
            <p className="eyebrow text-mint-300">{a.mission.title}</p>
            <p className="mt-4 text-xl font-semibold leading-relaxed">{a.mission.text}</p>
          </div>
          <div className="reveal rounded-3xl bg-mint-50 p-8 ring-1 ring-mint-300 sm:p-10">
            <p className="eyebrow">{a.vision.title}</p>
            <p className="mt-4 text-xl font-semibold leading-relaxed text-forest-900">{a.vision.text}</p>
          </div>
        </div>
        <div className="reveal mx-auto mt-14 flex max-w-3xl flex-col items-center gap-6 rounded-3xl bg-cream p-8 text-center ring-1 ring-forest-900/8 sm:flex-row sm:text-start">
          <div className="shrink-0 rounded-2xl bg-white p-5 ring-1 ring-forest-900/8">
            <Logo locale={locale} />
          </div>
          <div>
            <h2 className="text-lg font-bold text-forest-900">{a.nameMeaning.title}</h2>
            <p className="mt-2 text-ink-500">{a.nameMeaning.text}</p>
          </div>
        </div>
      </Section>

      <Section tone="cream" size="lg" labelledBy="values-heading">
        <SectionHeading id="values-heading" heading={a.valuesTitle} />
        <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3" role="list">
          {a.values.map((v, i) => (
            <li key={v.title} className="reveal rounded-3xl bg-white p-6 ring-1 ring-forest-900/8" style={{ transitionDelay: `${i * 50}ms` }}>
              <span className="inline-block h-2 w-8 rounded-full bg-mint-400" aria-hidden="true" />
              <h3 className="mt-4 text-lg font-bold text-forest-900">{v.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-500">{v.description}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section tone="white" size="lg" labelledBy="markets-heading">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <h2 id="markets-heading" className="reveal text-display-md font-bold">
              {a.markets.heading}
            </h2>
            <p className="reveal mt-4 text-ink-500">{a.markets.description}</p>
            <ul className="reveal mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-2" role="list">
              {a.markets.items.map((m) => (
                <li key={m} className="flex items-center gap-2.5 rounded-2xl bg-cream px-4 py-3 text-sm font-semibold text-forest-900 ring-1 ring-forest-900/8">
                  <span className="h-2 w-2 rounded-full bg-mint-500" aria-hidden="true" />
                  {m}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="reveal text-display-md font-bold">{a.roadmap.heading}</h2>
            <p className="reveal mt-4 text-ink-500">{a.roadmap.description}</p>
            <ItemGrid items={a.roadmap.items} columns={2} className="mt-8" />
          </div>
        </div>
      </Section>

      <FinalCta heading={a.cta.heading} description={a.cta.description} primary={a.cta.primary} secondary={a.cta.secondary} secondaryHref="/contact" />
    </>
  );
}
