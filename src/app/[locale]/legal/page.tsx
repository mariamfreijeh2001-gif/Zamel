import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { buildMetadata, breadcrumbJsonLd } from "@/lib/seo";
import { absoluteUrl } from "@/lib/site";
import { JsonLd } from "@/components/ui/JsonLd";
import { localeStaticParams, resolveLocale, resolveLocaleForMetadata, type LocaleParams } from "@/lib/page";
import { PageHero } from "@/components/sections/PageHero";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Section } from "@/components/ui/Section";

export const generateStaticParams = localeStaticParams;

export async function generateMetadata({ params }: { params: LocaleParams }): Promise<Metadata> {
  const r = await resolveLocaleForMetadata(params);
  if (!r) return {};
  return buildMetadata({ locale: r.locale, path: "/legal", title: r.content.legal.meta.title, description: r.content.legal.meta.description });
}

export default async function LegalIndexPage({ params }: { params: LocaleParams }) {
  const { locale, content: c } = await resolveLocale(params);
  const l = c.legal;
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: c.common.breadcrumbHome, url: absoluteUrl(`/${locale}`) },
          { name: l.heading, url: absoluteUrl(`/${locale}/legal`) },
        ])}
      />
      <PageHero heading={l.heading} description={l.description} breadcrumbs={<Breadcrumbs items={[{ label: c.common.breadcrumbHome, href: "/" }, { label: l.heading }]} />} />
      <Section tone="cream" size="sm" className="pt-0">
        <ul className="mx-auto grid max-w-3xl gap-4" role="list">
          {l.pages.map((p) => (
            <li key={p.slug}>
              <Link href={`/legal/${p.slug}`} className="group flex items-center justify-between gap-4 rounded-2xl bg-white p-6 ring-1 ring-forest-900/8 transition-all hover:shadow-lift">
                <span>
                  <span className="block text-lg font-bold text-forest-900">{p.title}</span>
                  <span className="mt-1 block text-sm text-ink-500">{p.description}</span>
                </span>
                <ArrowRight className="h-5 w-5 shrink-0 flip-rtl text-forest-900 transition-transform group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5" aria-hidden="true" />
              </Link>
            </li>
          ))}
        </ul>
      </Section>
    </>
  );
}
