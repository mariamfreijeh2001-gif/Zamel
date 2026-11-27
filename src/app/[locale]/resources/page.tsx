import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { buildMetadata, breadcrumbJsonLd } from "@/lib/seo";
import { absoluteUrl } from "@/lib/site";
import { getAllArticles } from "@/lib/markdown";
import { formatDate } from "@/lib/utils";
import { localeStaticParams, resolveLocale, resolveLocaleForMetadata, type LocaleParams } from "@/lib/page";
import { PageHero } from "@/components/sections/PageHero";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Section } from "@/components/ui/Section";
import { JsonLd } from "@/components/ui/JsonLd";
import { FinalCta } from "@/components/sections/FinalCta";

export const generateStaticParams = localeStaticParams;

export async function generateMetadata({ params }: { params: LocaleParams }): Promise<Metadata> {
  const r = await resolveLocaleForMetadata(params);
  if (!r) return {};
  return buildMetadata({ locale: r.locale, path: "/resources", title: r.content.resources.meta.title, description: r.content.resources.meta.description });
}

export default async function ResourcesPage({ params }: { params: LocaleParams }) {
  const { locale, content: c } = await resolveLocale(params);
  const r = c.resources;
  const articles = getAllArticles(locale);
  const [featured, ...rest] = articles;
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: c.common.breadcrumbHome, url: absoluteUrl(`/${locale}`) },
          { name: r.eyebrow, url: absoluteUrl(`/${locale}/resources`) },
        ])}
      />
      <PageHero eyebrow={r.eyebrow} heading={r.heading} description={r.description} breadcrumbs={<Breadcrumbs items={[{ label: c.common.breadcrumbHome, href: "/" }, { label: r.eyebrow }]} />} />
      <Section tone="cream" size="sm" className="pt-0">
        {featured ? (
          <Link href={`/resources/${featured.slug}`} className="reveal group grid gap-6 overflow-hidden rounded-4xl bg-forest-900 p-8 text-cream-50 ring-1 ring-forest-900 transition-shadow hover:shadow-lift sm:p-10 lg:grid-cols-[1.4fr_1fr]">
            <div>
              <p className="eyebrow text-mint-300">{r.categories[featured.category] ?? featured.category}</p>
              <h2 className="mt-3 text-display-md font-bold text-cream-50">{featured.title}</h2>
              <p className="mt-4 text-cream-100/75 leading-relaxed">{featured.description}</p>
              <p className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-mint-300">
                {r.readMore}
                <ArrowRight className="h-4 w-4 flip-rtl transition-transform group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5" aria-hidden="true" />
              </p>
            </div>
            <div className="hidden items-end justify-end text-sm text-cream-100/60 lg:flex">
              <span>
                {formatDate(featured.date, locale)} · {featured.readingTime} {r.minutesRead}
              </span>
            </div>
          </Link>
        ) : null}
        <ul className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3" role="list">
          {rest.map((a, i) => (
            <li key={a.slug} className="reveal" style={{ transitionDelay: `${Math.min(i, 6) * 50}ms` }}>
              <Link href={`/resources/${a.slug}`} className="group flex h-full flex-col rounded-3xl bg-white p-6 ring-1 ring-forest-900/8 transition-all hover:-translate-y-0.5 hover:shadow-lift">
                <p className="text-xs font-semibold uppercase tracking-wide text-forest-600">{r.categories[a.category] ?? a.category}</p>
                <h2 className="mt-3 text-lg font-bold leading-snug text-forest-900">{a.title}</h2>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-ink-500">{a.description}</p>
                <p className="mt-5 flex items-center justify-between text-xs text-ink-400">
                  <span>
                    {a.readingTime} {r.minutesRead}
                  </span>
                  <span className="inline-flex items-center gap-1 font-semibold text-forest-900">
                    {r.readMore}
                    <ArrowRight className="h-3.5 w-3.5 flip-rtl transition-transform group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5" aria-hidden="true" />
                  </span>
                </p>
              </Link>
            </li>
          ))}
        </ul>
      </Section>
      <FinalCta heading={r.cta.heading} description={r.cta.description} primary={r.cta.primary} />
    </>
  );
}
