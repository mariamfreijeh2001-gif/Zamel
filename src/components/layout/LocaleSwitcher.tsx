"use client";

import { useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import type { AppLocale } from "@/i18n/routing";
import { cn } from "@/lib/utils";

export function LocaleSwitcher({ locale, label, short, className }: { locale: AppLocale; label: string; short?: string; className?: string }) {
  const pathname = usePathname();
  const target: AppLocale = locale === "ar" ? "en" : "ar";
  const t = useTranslations("ui");
  return (
    <Link
      href={pathname}
      locale={target}
      hrefLang={target}
      lang={target}
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border border-forest-900/15 px-3 py-1.5 text-sm font-semibold text-forest-900 transition-colors hover:border-forest-900/40 hover:bg-white",
        target === "ar" ? "font-ar" : "font-en",
        className,
      )}
    >
      <span className="sr-only">{t("languageSwitcher")}: </span>
      <span className="sm:hidden">{short ?? label}</span>
      <span className="hidden sm:inline">{label}</span>
    </Link>
  );
}
