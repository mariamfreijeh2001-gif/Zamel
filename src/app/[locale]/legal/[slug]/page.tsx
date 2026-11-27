import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { routing } from "@/i18n/routing";
import { buildMetadata, breadcrumbJsonLd } from "@/lib/seo";
import { absoluteUrl, siteName, siteNameAr } from "@/lib/site";
import { JsonLd } from "@/components/ui/JsonLd";
import { extractHeadings, getLegalDoc, getLegalSlugs } from "@/lib/markdown";
import { formatDate } from "@/lib/utils";
import { resolveLocale, resolveLocaleForMetadata, type SlugParams } from "@/lib/page";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Container } from "@/components/ui/Container";
import { Markdown } from "@/components/ui/Markdown";
import { Link } from "@/i18n/navigation";

export function generateStaticParams() {
  return routing.locales.flatMap((locale) => getLegalSlugs(locale).map((slug) => ({ locale, slug })));
}

export async function generateMetadata({ params }: { params: SlugParams }): Promise<Metadata> {
  const r = await resolveLocaleForMetadata(params);
  const { slug } = await params;
  if (!r) return {};
  const doc = getLegalDoc(r.locale, slug);
  if (!doc) return {};
  return buildMetadata({ locale: r.locale, path: `/legal/${slug}`, title: `${doc.title} | ${r.locale === "ar" ? siteNameAr : siteName}`, description: doc.description, noIndex: doc.status === "draft" });
}

export default async function LegalDocPage({ params }: { params: SlugParams }) {
  const { locale, content: c } = await resolveLocale(params);
  const { slug } = await params;
  const doc = getLegalDoc(locale, slug);
  if (!doc) notFound();
  const l = c.legal;
  const headings = extractHeadings(doc.body);
  return (
    <article className="bg-cream">
      <JsonLd
        data={breadcrumbJsonLd([
          { name: c.common.breadcrumbHome, url: absoluteUrl(`/${locale}`) },
          { name: l.heading, url: absoluteUrl(`/${locale}/legal`) },
          { name: doc.title, url: absoluteUrl(`/${locale}/legal/${doc.slug}`) },
        ])}
      />
      <Container className="pb-20 pt-10 sm:pt-14">
        <Breadcrumbs items={[{ label: c.common.breadcrumbHome, href: "/" }, { label: l.heading, href: "/legal" }, { label: doc.title }]} />
        <div className="mx-auto mt-8 grid max-w-5xl gap-10 lg:grid-cols-[minmax(0,1fr)_240px]">
          <div className="max-w-3xl">
            <h1 className="text-display-lg font-bold">{doc.title}</h1>
            <p className="mt-3 text-sm text-ink-400">
              {l.lastUpdated}: <time dateTime={doc.lastUpdated}>{formatDate(doc.lastUpdated, locale)}</time>
            </p>
            {doc.status === "draft" ? (
              <p role="note" className="mt-6 rounded-2xl bg-amber-100 px-5 py-3 text-sm text-amber-600 ring-1 ring-amber/30">
                {l.draftNotice}
              </p>
            ) : null}
            <div className="mt-8">
              <Markdown content={doc.body} />
            </div>
          </div>
          <aside>
            <div className="rounded-2xl bg-white p-5 ring-1 ring-forest-900/8 lg:sticky lg:top-24">
              <p className="text-xs font-semibold uppercase tracking-wide text-ink-400">{l.indexLabel}</p>
              <ul className="mt-3 space-y-2 text-sm" role="list">
                {l.pages.map((p) => (
                  <li key={p.slug}>
                    <Link href={`/legal/${p.slug}`} className={p.slug === doc.slug ? "font-semibold text-forest-900" : "text-ink-700 hover:text-forest-900 hover:underline"} aria-current={p.slug === doc.slug ? "page" : undefined}>
                      {p.title}
                    </Link>
                  </li>
                ))}
              </ul>
              {headings.length > 2 ? (
                <>
                  <p className="mt-6 text-xs font-semibold uppercase tracking-wide text-ink-400">{c.common.inThisArticle}</p>
                  <ol className="mt-3 max-h-[50vh] space-y-1.5 overflow-y-auto text-xs" role="list">
                    {headings.map((h) => (
                      <li key={h.id}>
                        <a href={`#${h.id}`} className="text-ink-500 hover:text-forest-900 hover:underline">
                          {h.text}
                        </a>
                      </li>
                    ))}
                  </ol>
                </>
              ) : null}
            </div>
          </aside>
        </div>
      </Container>
    </article>
  );
}
