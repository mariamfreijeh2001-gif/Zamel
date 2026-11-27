import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
import { articleJsonLd, breadcrumbJsonLd } from "@/lib/seo";
import { absoluteUrl, ogLocale, siteName, siteNameAr } from "@/lib/site";
import { extractHeadings, getAllArticles, getArticle, getArticleSlugs, getCounterpartSlug } from "@/lib/markdown";
import { formatDate } from "@/lib/utils";
import { resolveLocale, resolveLocaleForMetadata, type SlugParams } from "@/lib/page";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Container } from "@/components/ui/Container";
import { JsonLd } from "@/components/ui/JsonLd";
import { Markdown } from "@/components/ui/Markdown";
import { FinalCta } from "@/components/sections/FinalCta";

export function generateStaticParams() {
  return routing.locales.flatMap((locale) => getArticleSlugs(locale).map((slug) => ({ locale, slug })));
}

export async function generateMetadata({ params }: { params: SlugParams }): Promise<Metadata> {
  const r = await resolveLocaleForMetadata(params);
  const { slug } = await params;
  if (!r) return {};
  const article = getArticle(r.locale, slug);
  if (!article) return {};
  const counterpart = getCounterpartSlug(article);
  const canonical = absoluteUrl(`/${r.locale}/resources/${slug}`);
  const languages: Record<string, string> = { [r.locale]: canonical };
  if (counterpart) languages[counterpart.locale] = absoluteUrl(`/${counterpart.locale}/resources/${counterpart.slug}`);
  languages["x-default"] = languages.en ?? canonical;
  const title = `${article.title} | ${r.locale === "ar" ? siteNameAr : siteName}`;
  return {
    title,
    description: article.description,
    keywords: article.keywords,
    alternates: { canonical, languages },
    openGraph: {
      type: "article",
      title,
      description: article.description,
      url: canonical,
      siteName: r.locale === "ar" ? siteNameAr : siteName,
      locale: ogLocale[r.locale],
      publishedTime: article.date,
      images: [{ url: absoluteUrl(`/og/${r.locale}.png`), width: 1200, height: 630, alt: title }],
    },
    twitter: { card: "summary_large_image", title, description: article.description, images: [absoluteUrl(`/og/${r.locale}.png`)] },
  };
}

export default async function ArticlePage({ params }: { params: SlugParams }) {
  const { locale, content: c } = await resolveLocale(params);
  const { slug } = await params;
  const article = getArticle(locale, slug);
  if (!article) notFound();
  const r = c.resources;
  const headings = extractHeadings(article.body);
  const counterpart = getCounterpartSlug(article);
  const related = getAllArticles(locale)
    .filter((a) => a.slug !== article.slug)
    .sort((a, b) => (a.category === article.category ? -1 : 0) - (b.category === article.category ? -1 : 0))
    .slice(0, 3);
  const url = absoluteUrl(`/${locale}/resources/${article.slug}`);

  return (
    <>
      <JsonLd
        data={[
          breadcrumbJsonLd([
            { name: c.common.breadcrumbHome, url: absoluteUrl(`/${locale}`) },
            { name: r.eyebrow, url: absoluteUrl(`/${locale}/resources`) },
            { name: article.title, url },
          ]),
          articleJsonLd({ locale, url, title: article.title, description: article.description, datePublished: article.date, keywords: article.keywords }),
        ]}
      />
      <article>
        <div className="relative overflow-hidden bg-cream">
          <div className="pointer-events-none absolute inset-0 grid-bg mask-fade-b opacity-60" aria-hidden="true" />
          <Container className="relative pb-10 pt-10 sm:pt-14">
            <Breadcrumbs items={[{ label: c.common.breadcrumbHome, href: "/" }, { label: r.eyebrow, href: "/resources" }, { label: article.title }]} />
            <div className="mx-auto mt-8 max-w-3xl">
              <p className="eyebrow">{r.categories[article.category] ?? article.category}</p>
              <h1 className="mt-4 text-display-lg font-bold">{article.title}</h1>
              <p className="mt-5 text-lg leading-relaxed text-ink-500">{article.description}</p>
              <p className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-ink-400">
                <span>
                  {r.publishedOn} <time dateTime={article.date}>{formatDate(article.date, locale)}</time>
                </span>
                <span aria-hidden="true">·</span>
                <span>
                  {article.readingTime} {r.minutesRead}
                </span>
                {counterpart ? (
                  <>
                    <span aria-hidden="true">·</span>
                    <Link href={`/resources/${counterpart.slug}`} locale={counterpart.locale} hrefLang={counterpart.locale} className="font-medium text-forest-700 underline decoration-mint-400 underline-offset-4">
                      {r.otherLanguageHint}
                    </Link>
                  </>
                ) : null}
              </p>
            </div>
          </Container>
        </div>
        <Container className="pb-16 pt-4 sm:pb-24">
          <div className="mx-auto grid max-w-5xl gap-10 lg:grid-cols-[minmax(0,1fr)_220px]">
            <div className="max-w-3xl">
              <Markdown content={article.body} />
            </div>
            {headings.length > 1 ? (
              <aside className="order-first lg:order-none">
                <nav aria-label={c.common.inThisArticle} className="rounded-2xl bg-white p-5 ring-1 ring-forest-900/8 lg:sticky lg:top-24">
                  <p className="text-xs font-semibold uppercase tracking-wide text-ink-400">{c.common.inThisArticle}</p>
                  <ol className="mt-3 space-y-2 text-sm" role="list">
                    {headings.map((h) => (
                      <li key={h.id}>
                        <a href={`#${h.id}`} className="text-ink-700 hover:text-forest-900 hover:underline">
                          {h.text}
                        </a>
                      </li>
                    ))}
                  </ol>
                </nav>
              </aside>
            ) : null}
          </div>
        </Container>
      </article>
      {related.length > 0 ? (
        <section className="bg-white py-16" aria-labelledby="related-heading">
          <Container>
            <h2 id="related-heading" className="text-display-sm font-bold">
              {r.relatedHeading}
            </h2>
            <ul className="mt-8 grid gap-5 sm:grid-cols-3" role="list">
              {related.map((a) => (
                <li key={a.slug}>
                  <Link href={`/resources/${a.slug}`} className="group flex h-full flex-col rounded-3xl bg-cream p-6 ring-1 ring-forest-900/8 transition-all hover:-translate-y-0.5 hover:shadow-lift">
                    <p className="text-xs font-semibold uppercase tracking-wide text-forest-600">{r.categories[a.category] ?? a.category}</p>
                    <h3 className="mt-3 flex-1 text-base font-bold leading-snug text-forest-900">{a.title}</h3>
                    <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-forest-900">
                      {r.readMore}
                      <ArrowRight className="h-3.5 w-3.5 flip-rtl transition-transform group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5" aria-hidden="true" />
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </Container>
        </section>
      ) : null}
      <FinalCta heading={r.cta.heading} description={r.cta.description} primary={r.cta.primary} />
    </>
  );
}
