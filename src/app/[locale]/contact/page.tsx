import type { Metadata } from "next";
import { buildMetadata, breadcrumbJsonLd } from "@/lib/seo";
import { absoluteUrl, contactEmail } from "@/lib/site";
import { localeStaticParams, resolveLocale, resolveLocaleForMetadata, type LocaleParams } from "@/lib/page";
import { PageHero } from "@/components/sections/PageHero";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Section } from "@/components/ui/Section";
import { JsonLd } from "@/components/ui/JsonLd";
import { Icon } from "@/components/ui/Icon";
import { LeadForm } from "@/components/demos/LeadForm";
import { FaqAccordion } from "@/components/demos/FaqAccordion";

export const generateStaticParams = localeStaticParams;

export async function generateMetadata({ params }: { params: LocaleParams }): Promise<Metadata> {
  const r = await resolveLocaleForMetadata(params);
  if (!r) return {};
  return buildMetadata({ locale: r.locale, path: "/contact", title: r.content.contact.meta.title, description: r.content.contact.meta.description });
}

export default async function ContactPage({ params }: { params: LocaleParams }) {
  const { locale, content: c } = await resolveLocale(params);
  const k = c.contact;
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: c.common.breadcrumbHome, url: absoluteUrl(`/${locale}`) },
          { name: k.eyebrow, url: absoluteUrl(`/${locale}/contact`) },
        ])}
      />
      <PageHero eyebrow={k.eyebrow} heading={k.heading} description={k.description} align="start" breadcrumbs={<Breadcrumbs items={[{ label: c.common.breadcrumbHome, href: "/" }, { label: k.eyebrow }]} />} />
      <Section tone="cream" size="sm" className="pt-0">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.5fr] lg:gap-16">
          <div className="space-y-4">
            <ul className="space-y-3" role="list">
              {k.topics.map((t) => (
                <li key={t.title} className="reveal flex gap-4 rounded-2xl bg-white p-5 ring-1 ring-forest-900/8">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-mint-100 text-forest-700">
                    <Icon name={t.icon ?? "sparkles"} className="h-5 w-5" />
                  </span>
                  <div>
                    <h2 className="text-base font-bold text-forest-900">{t.title}</h2>
                    <p className="mt-1 text-sm text-ink-500">{t.description}</p>
                  </div>
                </li>
              ))}
            </ul>
            {contactEmail ? (
              <p className="reveal text-sm text-ink-500">
                {k.emailLabel}{" "}
                <a href={`mailto:${contactEmail}`} className="font-semibold text-forest-900 underline decoration-mint-400 underline-offset-4" dir="ltr">
                  {contactEmail}
                </a>
              </p>
            ) : null}
            <p className="reveal text-sm text-ink-400">{k.responseNote}</p>
            <div className="reveal pt-4">
              <h2 className="mb-3 text-lg font-bold text-forest-900">{k.faqHeading}</h2>
              <FaqAccordion items={k.faqs} />
            </div>
          </div>
          <div className="reveal rounded-3xl bg-white p-6 ring-1 ring-forest-900/8 sm:p-8">
            <LeadForm locale={locale} content={c.form} source="contact" heading={k.formHeading} />
          </div>
        </div>
      </Section>
    </>
  );
}
