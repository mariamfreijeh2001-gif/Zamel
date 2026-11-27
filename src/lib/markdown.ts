import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import type { AppLocale } from "@/i18n/routing";
import { routing } from "@/i18n/routing";

const contentRoot = path.join(process.cwd(), "content");

export interface Article {
  slug: string;
  locale: AppLocale;
  title: string;
  description: string;
  date: string;
  category: string;
  readingTime: number;
  keywords: string[];
  counterpart?: string;
  body: string;
}

export interface LegalDoc {
  slug: string;
  locale: AppLocale;
  title: string;
  description: string;
  lastUpdated: string;
  status: string;
  body: string;
}

function readDir(dir: string): string[] {
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir)
    .filter((f) => f.endsWith(".md"))
    .map((f) => f.replace(/\.md$/, ""))
    .sort();
}

function asString(v: unknown, fallback = ""): string {
  return typeof v === "string" ? v : fallback;
}

export function getArticleSlugs(locale: AppLocale): string[] {
  return readDir(path.join(contentRoot, "resources", locale));
}

export function getArticle(locale: AppLocale, slug: string): Article | undefined {
  if (!/^[a-z0-9-]+$/.test(slug)) return undefined;
  const file = path.join(contentRoot, "resources", locale, `${slug}.md`);
  if (!fs.existsSync(file)) return undefined;
  const { data, content } = matter(fs.readFileSync(file, "utf8"));
  return {
    slug,
    locale,
    title: asString(data.title, slug),
    description: asString(data.description),
    date: asString(data.date, "2026-11-27"),
    category: asString(data.category, "business-basics"),
    readingTime: typeof data.readingTime === "number" ? data.readingTime : 5,
    keywords: Array.isArray(data.keywords) ? data.keywords.map(String) : [],
    counterpart: typeof data.counterpart === "string" ? data.counterpart : undefined,
    body: content,
  };
}

export function getAllArticles(locale: AppLocale): Article[] {
  return getArticleSlugs(locale)
    .map((slug) => getArticle(locale, slug))
    .filter((a): a is Article => Boolean(a))
    .sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : a.title.localeCompare(b.title)));
}

/** Returns the slug of this article in the other locale if it exists. */
export function getCounterpartSlug(article: Article): { locale: AppLocale; slug: string } | undefined {
  const other = routing.locales.find((l) => l !== article.locale);
  if (!other) return undefined;
  const candidate = article.counterpart ?? article.slug;
  return getArticle(other, candidate) ? { locale: other, slug: candidate } : undefined;
}

export function getLegalSlugs(locale: AppLocale): string[] {
  return readDir(path.join(contentRoot, "legal", locale));
}

export function getLegalDoc(locale: AppLocale, slug: string): LegalDoc | undefined {
  if (!/^[a-z0-9-]+$/.test(slug)) return undefined;
  const file = path.join(contentRoot, "legal", locale, `${slug}.md`);
  if (!fs.existsSync(file)) return undefined;
  const { data, content } = matter(fs.readFileSync(file, "utf8"));
  return {
    slug,
    locale,
    title: asString(data.title, slug),
    description: asString(data.description),
    lastUpdated: asString(data.lastUpdated, "2026-11-27"),
    status: asString(data.status, "draft"),
    body: content,
  };
}

/** Extract H2 headings for an in-page table of contents. */
export function extractHeadings(markdown: string): { id: string; text: string }[] {
  const headings: { id: string; text: string }[] = [];
  for (const line of markdown.split("\n")) {
    const m = /^##\s+(.+)$/.exec(line.trim());
    if (m?.[1]) {
      const text = m[1].replace(/[*_`]/g, "").trim();
      headings.push({ id: slugify(text), text });
    }
  }
  return headings;
}

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s-]/gu, "")
    .trim()
    .replace(/\s+/g, "-")
    .slice(0, 80);
}
