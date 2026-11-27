import { hasLocale } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { routing, type AppLocale } from "@/i18n/routing";
import { getContent, type LocaleContent } from "@/content";

export type LocaleParams = Promise<{ locale: string }>;
export type SlugParams = Promise<{ locale: string; slug: string }>;

/** Resolves and validates the locale param for a page, enabling static rendering. */
export async function resolveLocale(params: LocaleParams): Promise<{ locale: AppLocale; content: LocaleContent }> {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);
  return { locale, content: getContent(locale) };
}

export async function resolveLocaleForMetadata(params: LocaleParams): Promise<{ locale: AppLocale; content: LocaleContent } | null> {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) return null;
  return { locale, content: getContent(locale) };
}

export function localeStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}
