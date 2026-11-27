import type { Metadata } from "next";
import { buildMetadata, breadcrumbJsonLd } from "@/lib/seo";
import { absoluteUrl } from "@/lib/site";
import { localeStaticParams, resolveLocale, resolveLocaleForMetadata, type LocaleParams } from "@/lib/page";
import { slugify } from "@/lib/markdown";
import { PageHero } from "@/components/sections/PageHero";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Section } from "@/components/ui/Section";
import { JsonLd } from "@/components/ui/JsonLd";
import { Icon } from "@/components/ui/Icon";
import { FinalCta } from "@/components/sections/FinalCta";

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
        <nav aria-label={h.eyebrow} className="reveal mb-10 flex flex-wrap justify-center gap-2">
          {h.categories.map((cat) => (
            <a key={cat.title} href={`#${slugify(cat.title)}`} className="rounded-full bg-white px-4 py-2 text-sm font-medium text-forest-900 ring-1 ring-forest-900/8 hover:bg-mint-50">
              {cat.title}
            </a>
          ))}
        </nav>
        <div className="grid gap-6 lg:grid-cols-2">
          {h.categories.map((cat) => (
            <section key={cat.title} id={slugify(cat.title)} aria-labelledby={`${slugify(cat.title)}-h`} className="reveal scroll-mt-24 rounded-3xl bg-white p-6 ring-1 ring-forest-900/8 sm:p-8">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-mint-100 text-forest-700">
                  <Icon name={cat.icon} className="h-5 w-5" />
                </span>
                <div>
                  <h2 id={`${slugify(cat.title)}-h`} className="text-lg font-bold text-forest-900">
                    {cat.title}
                  </h2>
                  <p className="text-sm text-ink-500">{cat.description}</p>
                </div>
              </div>
              <div className="mt-5 divide-y divide-forest-900/8">
                {cat.articles.map((a) => (
                  <details key={a.title} className="group py-3">
                    <summary className="flex cursor-pointer items-center justify-between gap-3 text-sm font-semibold text-forest-900">
                      {a.title}
                      <span className="text-ink-300 transition-transform group-open:rotate-45" aria-hidden="true">
                        +
                      </span>
                    </summary>
                    <p className="mt-2 text-sm leading-relaxed text-ink-500">{a.body}</p>
                  </details>
                ))}
              </div>
            </section>
          ))}
        </div>
      </Section>
      <FinalCta heading={h.contactCta.heading} description={h.contactCta.description} primary={h.contactCta.primary} primaryHref="/contact" />
    </>
  );
}
