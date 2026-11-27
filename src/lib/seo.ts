import type { Metadata } from "next";
import type { AppLocale } from "@/i18n/routing";
import { absoluteUrl, localizedAlternates, ogLocale, siteName, siteNameAr, siteUrl, socialLinks } from "./site";

interface BuildMetadataOptions {
  locale: AppLocale;
  /** Locale-relative path, e.g. "/pricing" or "/". */
  path: string;
  title: string;
  description: string;
  /** When true the page is excluded from search indexes. */
  noIndex?: boolean;
  type?: "website" | "article";
  publishedTime?: string;
  keywords?: string[];
}

export function buildMetadata({
  locale,
  path,
  title,
  description,
  noIndex,
  type = "website",
  publishedTime,
  keywords,
}: BuildMetadataOptions): Metadata {
  const alternates = localizedAlternates(locale, path);
  const name = locale === "ar" ? siteNameAr : siteName;
  return {
    title,
    description,
    keywords,
    alternates,
    robots: noIndex ? { index: false, follow: false } : { index: true, follow: true },
    openGraph: {
      type,
      title,
      description,
      url: alternates.canonical,
      siteName: name,
      locale: ogLocale[locale],
      alternateLocale: Object.values(ogLocale).filter((l) => l !== ogLocale[locale]),
      images: [{ url: absoluteUrl(`/og/${locale}.png`), width: 1200, height: 630, alt: title }],
      ...(publishedTime ? { publishedTime } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [absoluteUrl(`/og/${locale}.png`)],
    },
  };
}

type JsonLd = Record<string, unknown>;

export function organizationJsonLd(locale: AppLocale): JsonLd {
  const sameAs = Object.values(socialLinks).filter((u): u is string => Boolean(u));
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: siteName,
    alternateName: siteNameAr,
    url: `${siteUrl}/${locale}`,
    logo: absoluteUrl("/apple-icon.png"),
    description:
      locale === "ar"
        ? "منصة لإدارة الأعمال والعملاء مصممة للمستقلين والوكالات وشركات الخدمات في الشرق الأوسط."
        : "A business and client management platform designed for freelancers, agencies and service businesses in the Middle East.",
    ...(sameAs.length > 0 ? { sameAs } : {}),
  };
}

export function softwareApplicationJsonLd(locale: AppLocale): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: siteName,
    alternateName: siteNameAr,
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web",
    url: `${siteUrl}/${locale}`,
    inLanguage: ["en", "ar"],
    description:
      locale === "ar"
        ? "برنامج لإدارة العملاء والمشاريع وعروض الخدمات والعقود والفواتير والجدولة للمحترفين في الشرق الأوسط."
        : "Software for managing clients, projects, proposals, contracts, invoices and scheduling for professionals in the Middle East.",
    featureList:
      locale === "ar"
        ? ["إدارة العملاء", "إدارة المشاريع", "عروض الخدمات والأسعار", "العقود", "الفواتير", "الجدولة", "أتمتة سير العمل", "بوابة العميل", "رؤى الأعمال"]
        : ["Client management", "Project management", "Proposals and quotations", "Contracts", "Invoicing", "Scheduling", "Workflow automation", "Client portal", "Business insights"],
  };
}

export function websiteJsonLd(locale: AppLocale): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: locale === "ar" ? siteNameAr : siteName,
    url: `${siteUrl}/${locale}`,
    inLanguage: locale,
  };
}

export function breadcrumbJsonLd(items: { name: string; url: string }[]): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

export function faqJsonLd(items: { question: string; answer: string }[]): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  };
}

export function articleJsonLd(input: {
  locale: AppLocale;
  url: string;
  title: string;
  description: string;
  datePublished: string;
  keywords: string[];
}): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: input.title,
    description: input.description,
    datePublished: input.datePublished,
    dateModified: input.datePublished,
    inLanguage: input.locale,
    keywords: input.keywords.join(", "),
    mainEntityOfPage: input.url,
    image: [absoluteUrl(`/og/${input.locale}.png`)],
    author: { "@type": "Organization", name: siteName, url: `${siteUrl}/${input.locale}` },
    publisher: { "@type": "Organization", name: siteName, logo: { "@type": "ImageObject", url: absoluteUrl("/apple-icon.png") } },
  };
}
