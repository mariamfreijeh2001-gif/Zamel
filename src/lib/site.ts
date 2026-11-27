import { routing, type AppLocale } from "@/i18n/routing";

function clean(value: string | undefined): string | undefined {
  const v = value?.trim();
  return v && v.length > 0 ? v : undefined;
}

/** Public site origin without trailing slash. */
export const siteUrl = (clean(process.env.NEXT_PUBLIC_SITE_URL) ?? "http://localhost:3000").replace(/\/$/, "");

/** URL of the Zameel application (login / sign-up). Undefined until configured. */
export const appUrl = clean(process.env.NEXT_PUBLIC_APP_URL)?.replace(/\/$/, "");

export const contactEmail = clean(process.env.NEXT_PUBLIC_CONTACT_EMAIL);

export const socialLinks = {
  linkedin: clean(process.env.NEXT_PUBLIC_LINKEDIN_URL),
  instagram: clean(process.env.NEXT_PUBLIC_INSTAGRAM_URL),
  x: clean(process.env.NEXT_PUBLIC_X_URL),
} as const;

export const siteName = "Zameel";
export const siteNameAr = "زميل";

export const locales = routing.locales;

export function absoluteUrl(path: string): string {
  return `${siteUrl}${path.startsWith("/") ? path : `/${path}`}`;
}

/** Builds canonical + hreflang alternates for a locale-relative path such as "/pricing". */
export function localizedAlternates(locale: AppLocale, path: string) {
  const normalized = path === "/" ? "" : path;
  const languages: Record<string, string> = {};
  for (const l of locales) {
    languages[l] = absoluteUrl(`/${l}${normalized}`);
  }
  languages["x-default"] = absoluteUrl(`/${routing.defaultLocale}${normalized}`);
  return {
    canonical: absoluteUrl(`/${locale}${normalized}`),
    languages,
  };
}

export const loginUrl = appUrl ? `${appUrl}/login` : undefined;
export const signupUrl = appUrl ? `${appUrl}/signup` : undefined;

export const ogLocale: Record<AppLocale, string> = {
  en: "en_US",
  ar: "ar_AE",
};
