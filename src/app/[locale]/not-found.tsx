import { getLocale } from "next-intl/server";
import { hasLocale } from "next-intl";
import { routing } from "@/i18n/routing";
import { getContent } from "@/content";
import { Container } from "@/components/ui/Container";
import { CtaLink } from "@/components/ui/CtaLink";
import { HtmlAttributesFix } from "@/components/ui/HtmlAttributesFix";

export default async function LocaleNotFound() {
  const requested = await getLocale();
  const locale = hasLocale(routing.locales, requested) ? requested : routing.defaultLocale;
  const c = getContent(locale);
  return (
    <Container className="py-24 text-center sm:py-32">
      <HtmlAttributesFix locale={locale} />
      <p className="eyebrow">404</p>
      <h1 className="mt-4 text-display-lg font-bold">{c.common.notFound.title}</h1>
      <p className="mx-auto mt-5 max-w-xl text-lg text-ink-500">{c.common.notFound.description}</p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <CtaLink href="/" arrow>
          {c.common.notFound.cta}
        </CtaLink>
        <CtaLink href="/product" variant="secondary">
          {c.common.explorePlatform}
        </CtaLink>
      </div>
    </Container>
  );
}
