import type { Metadata } from "next";
import { Check } from "lucide-react";
import { buildMetadata, breadcrumbJsonLd } from "@/lib/seo";
import { absoluteUrl, signupUrl } from "@/lib/site";
import { localeStaticParams, resolveLocale, resolveLocaleForMetadata, type LocaleParams } from "@/lib/page";
import { PageHero } from "@/components/sections/PageHero";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Section } from "@/components/ui/Section";
import { CtaLink } from "@/components/ui/CtaLink";
import { JsonLd } from "@/components/ui/JsonLd";
import { LeadForm } from "@/components/demos/LeadForm";
import { Timeline } from "@/components/sections/Timeline";

export const generateStaticParams = localeStaticParams;

export async function generateMetadata({ params }: { params: LocaleParams }): Promise<Metadata> {
  const r = await resolveLocaleForMetadata(params);
  if (!r) return {};
  return buildMetadata({ locale: r.locale, path: "/get-started", title: r.content.getStarted.meta.title, description: r.content.getStarted.meta.description });
}

export default async function GetStartedPage({ params }: { params: LocaleParams }) {
  const { locale, content: c } = await resolveLocale(params);
  const g = c.getStarted;
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: c.common.breadcrumbHome, url: absoluteUrl(`/${locale}`) },
          { name: g.eyebrow, url: absoluteUrl(`/${locale}/get-started`) },
        ])}
      />
      <PageHero eyebrow={g.eyebrow} heading={g.heading} description={g.description} align="start" breadcrumbs={<Breadcrumbs items={[{ label: c.common.breadcrumbHome, href: "/" }, { label: g.eyebrow }]} />} />
      <Section tone="cream" size="sm" className="pt-0">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.5fr] lg:gap-16">
          <div>
            <ul className="space-y-3" role="list">
              {g.bullets.map((b) => (
                <li key={b} className="reveal flex items-start gap-3 rounded-2xl bg-white px-4 py-3 text-sm text-ink-700 ring-1 ring-forest-900/8">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-forest-600" aria-hidden="true" />
                  {b}
                </li>
              ))}
            </ul>
            <div className="mt-10">
              <h2 className="reveal text-xl font-bold text-forest-900">{g.nextSteps.heading}</h2>
              <Timeline items={g.nextSteps.items} className="mt-6" />
            </div>
            {signupUrl ? (
              <div className="reveal mt-6 rounded-3xl bg-forest-900 p-6 text-cream-50">
                <h2 className="text-lg font-bold">{g.hasAppHeading}</h2>
                <p className="mt-2 text-sm text-cream-100/75">{g.hasAppDescription}</p>
                <CtaLink href={signupUrl} variant="mint" className="mt-5" arrow>
                  {g.hasAppCta}
                </CtaLink>
              </div>
            ) : null}
          </div>
          <div className="reveal rounded-3xl bg-white p-6 ring-1 ring-forest-900/8 sm:p-8">
            <LeadForm locale={locale} content={c.form} source="early-access" heading={g.formHeading} />
          </div>
        </div>
      </Section>
    </>
  );
}
