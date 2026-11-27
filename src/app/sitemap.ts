import type { MetadataRoute } from "next";
import { routing } from "@/i18n/routing";
import { featureSlugs, solutionSlugs } from "@/content";
import { getAllArticles, getArticle, getLegalSlugs } from "@/lib/markdown";
import { absoluteUrl } from "@/lib/site";

/** Date of the last content change to the static pages. Update when page copy changes. */
const contentUpdated = "2026-11-27";

const staticPaths = ["", "/product", "/solutions", "/how-it-works", "/pricing", "/about", "/contact", "/get-started", "/faq", "/help", "/resources", "/legal"];

function entry(path: string, options: { priority?: number; changeFrequency?: MetadataRoute.Sitemap[number]["changeFrequency"]; lastModified?: string } = {}): MetadataRoute.Sitemap {
  return routing.locales.map((locale) => ({
    url: absoluteUrl(`/${locale}${path}`),
    lastModified: new Date(options.lastModified ?? contentUpdated),
    changeFrequency: options.changeFrequency ?? "monthly",
    priority: options.priority ?? 0.7,
    alternates: {
      languages: Object.fromEntries([...routing.locales.map((l) => [l, absoluteUrl(`/${l}${path}`)]), ["x-default", absoluteUrl(`/${routing.defaultLocale}${path}`)]]),
    },
  }));
}

export default function sitemap(): MetadataRoute.Sitemap {
  const entries: MetadataRoute.Sitemap = [];
  for (const path of staticPaths) {
    entries.push(...entry(path, { priority: path === "" ? 1 : path === "/pricing" || path === "/product" ? 0.9 : 0.7, changeFrequency: path === "" ? "weekly" : "monthly" }));
  }
  for (const slug of featureSlugs) entries.push(...entry(`/product/${slug}`, { priority: 0.8 }));
  for (const slug of solutionSlugs) entries.push(...entry(`/solutions/${slug}`, { priority: 0.8 }));
  for (const slug of getLegalSlugs("en")) entries.push(...entry(`/legal/${slug}`, { priority: 0.3, changeFrequency: "yearly" }));

  // Articles: locale-specific entries with alternates only where a counterpart exists.
  for (const locale of routing.locales) {
    for (const article of getAllArticles(locale)) {
      const languages: Record<string, string> = { [locale]: absoluteUrl(`/${locale}/resources/${article.slug}`) };
      const other = routing.locales.find((l) => l !== locale);
      const counterpart = article.counterpart ?? article.slug;
      if (other && getArticle(other, counterpart)) languages[other] = absoluteUrl(`/${other}/resources/${counterpart}`);
      entries.push({
        url: absoluteUrl(`/${locale}/resources/${article.slug}`),
        lastModified: new Date(article.date),
        changeFrequency: "monthly",
        priority: 0.6,
        alternates: { languages },
      });
    }
  }
  return entries;
}
