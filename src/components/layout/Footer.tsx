import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import type { AppLocale } from "@/i18n/routing";
import { getContent } from "@/content";
import { contactEmail, socialLinks } from "@/lib/site";
import { Logo } from "@/components/ui/Logo";
import { LocaleSwitcher } from "./LocaleSwitcher";

export async function Footer({ locale }: { locale: AppLocale }) {
  const { footer, nav, common } = getContent(locale);
  const t = await getTranslations("ui");
  const year = new Date().getFullYear();
  const socials = [
    { label: "LinkedIn", href: socialLinks.linkedin },
    { label: "Instagram", href: socialLinks.instagram },
    { label: "X", href: socialLinks.x },
  ].filter((s): s is { label: string; href: string } => Boolean(s.href));

  return (
    <footer className="border-t border-forest-900/8 bg-cream-200/60">
      <div className="mx-auto w-full max-w-[1200px] px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[1.4fr_repeat(5,minmax(0,1fr))] lg:gap-8">
          <div className="max-w-sm">
            <Link href="/" aria-label="Zameel" className="inline-block rounded-md">
              <Logo locale={locale} />
            </Link>
            <p className="mt-4 text-sm leading-relaxed text-ink-500">{footer.description}</p>
            <p className="mt-3 text-sm font-medium text-forest-700">{common.tagline}</p>
            {contactEmail ? (
              <a href={`mailto:${contactEmail}`} className="mt-4 inline-block text-sm font-medium text-forest-900 underline decoration-mint-400 underline-offset-4" dir="ltr">
                {contactEmail}
              </a>
            ) : null}
            {socials.length > 0 ? (
              <ul className="mt-4 flex gap-3" role="list">
                {socials.map((s) => (
                  <li key={s.label}>
                    <a href={s.href} rel="noopener noreferrer" target="_blank" className="text-sm font-medium text-ink-700 hover:text-forest-900">
                      {s.label}
                    </a>
                  </li>
                ))}
              </ul>
            ) : null}
          </div>
          <nav aria-label={t("footerNavigation")} className="contents">
            {footer.columns.map((col) => (
              <div key={col.title}>
                <h2 className="text-sm font-semibold text-forest-900">{col.title}</h2>
                <ul className="mt-4 space-y-2.5" role="list">
                  {col.links.map((link) => (
                    <li key={link.href}>
                      <Link href={link.href} className="text-sm text-ink-500 transition-colors hover:text-forest-900">
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>
        <div className="mt-12 flex flex-col gap-4 border-t border-forest-900/8 pt-6 text-sm text-ink-500 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {footer.copyright} <span className="hidden sm:inline">· {footer.madeFor}</span>
          </p>
          <div className="flex items-center gap-3">
            <span>{footer.languageLabel}:</span>
            <LocaleSwitcher locale={locale} label={nav.switchLocale} />
          </div>
        </div>
      </div>
    </footer>
  );
}
