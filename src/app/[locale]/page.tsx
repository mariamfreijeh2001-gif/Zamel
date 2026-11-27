import type { Metadata } from "next";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { buildMetadata, faqJsonLd, softwareApplicationJsonLd } from "@/lib/seo";
import { signupUrl } from "@/lib/site";
import { localeStaticParams, resolveLocale, resolveLocaleForMetadata, type LocaleParams } from "@/lib/page";
import { Section, SectionHeading } from "@/components/ui/Section";
import { Container } from "@/components/ui/Container";
import { CtaLink, TextLink } from "@/components/ui/CtaLink";
import { JsonLd } from "@/components/ui/JsonLd";
import { Icon } from "@/components/ui/Icon";
import { HeroDashboard } from "@/components/demos/HeroDashboard";
import { FaqAccordion } from "@/components/demos/FaqAccordion";
import { LeadForm } from "@/components/demos/LeadForm";
import { cn } from "@/lib/utils";

export const generateStaticParams = localeStaticParams;

export async function generateMetadata({ params }: { params: LocaleParams }): Promise<Metadata> {
  const r = await resolveLocaleForMetadata(params);
  if (!r) return {};
  return buildMetadata({ locale: r.locale, path: "/", title: r.content.home.meta.title, description: r.content.home.meta.description });
}

const imageSizes: Record<string, { w: number; h: number }> = {
  dashboard: { w: 2400, h: 1280 },
  clients: { w: 2400, h: 1040 },
  proposal: { w: 1800, h: 1200 },
  invoice: { w: 2000, h: 1080 },
  portal: { w: 2000, h: 1080 },
  calendar: { w: 2400, h: 1240 },
};

export default async function HomePage({ params }: { params: LocaleParams }) {
  const { locale, content: c } = await resolveLocale(params);
  const { home } = c;
  const getStartedHref = signupUrl ?? "/get-started";

  return (
    <>
      <JsonLd data={[softwareApplicationJsonLd(locale), faqJsonLd(home.faq.items)]} />

      {/* Hero: text + live product preview bleeding off the edge */}
      <section className="relative overflow-hidden bg-white" aria-labelledby="hero-heading">
        <Container className="relative grid items-center gap-12 pb-16 pt-14 lg:min-h-[calc(100vh-4rem)] lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] lg:gap-10 lg:py-16">
          <div className="max-w-xl">
            <p className="pill-note animate-fade-up">
              <span className="h-1.5 w-1.5 rounded-full bg-forest-600" aria-hidden="true" />
              {home.hero.pill}
            </p>
            <h1 id="hero-heading" className="mt-6 text-display-xl font-semibold">
              {home.hero.heading}
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-ink-500 sm:text-xl animate-fade-up" style={{ animationDelay: "120ms" }}>
              {home.hero.description}
            </p>
            <div className="mt-8 flex flex-wrap gap-3 animate-fade-up" style={{ animationDelay: "180ms" }}>
              <CtaLink href={getStartedHref} arrow>
                {signupUrl ? home.hero.primaryCta : c.common.requestEarlyAccess}
              </CtaLink>
              <CtaLink href="/contact" variant="secondary" arrow>
                {c.common.bookDemo}
              </CtaLink>
            </div>
            <p className="mt-4 text-sm text-ink-400 animate-fade-up" style={{ animationDelay: "240ms" }}>
              {home.hero.microcopy}
            </p>
          </div>
          <div className="relative lg:-me-[18vw] xl:-me-[14vw]">
            <div className="frame">
              <HeroDashboard locale={locale} data={c.dashboard} previews={c.featurePreviews} bare />
            </div>
          </div>
        </Container>
      </section>

      {/* Platform: heading + big product image + compact feature grid */}
      <Section labelledBy="features-heading" tone="white" size="lg">
        <SectionHeading id="features-heading" eyebrow={home.features.eyebrow} heading={home.features.heading} description={home.features.description} />
        <div className="reveal mx-auto mt-12 max-w-5xl frame">
          <Image src={`/images/${locale}/clients.png`} alt={home.features.imageAlt} width={imageSizes.clients!.w} height={imageSizes.clients!.h} sizes="(min-width: 1024px) 1024px, 100vw" className="h-auto w-full" />
        </div>
        <ul className="mt-14 grid gap-x-8 gap-y-8 sm:grid-cols-2 lg:grid-cols-3" role="list">
          {c.features.map((f, i) => (
            <li key={f.slug} className="reveal" style={{ transitionDelay: `${Math.min(i, 6) * 40}ms` }}>
              <Link href={`/product/${f.slug}`} className="group flex gap-4">
                <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-mint-100 text-forest-700 transition-colors group-hover:bg-mint-200">
                  <Icon name={f.icon} className="h-4 w-4" />
                </span>
                <span>
                  <span className="block text-base font-semibold text-ink-900 group-hover:text-forest-700">{f.name}</span>
                  <span className="mt-1 block text-sm leading-relaxed text-ink-500">{f.summary}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      {/* How it works: three steps with ghost numbers */}
      <Section labelledBy="steps-heading" tone="cream" size="lg">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.1fr] lg:items-end">
          <div className="reveal">
            <p className="eyebrow">{home.steps.eyebrow}</p>
            <h2 id="steps-heading" className="mt-3 text-display-md font-semibold">
              {home.steps.heading}
            </h2>
          </div>
          <p className="reveal text-lg text-ink-500 lg:max-w-md lg:justify-self-end">{home.steps.description}</p>
        </div>
        <ol className="mt-14 grid gap-10 md:grid-cols-3" role="list">
          {home.steps.items.map((step, i) => (
            <li key={step.title} className="reveal relative pt-14" style={{ transitionDelay: `${i * 80}ms` }}>
              <span className="pointer-events-none absolute start-0 top-0 select-none text-[5rem] font-semibold leading-none tracking-tight text-ink-100" aria-hidden="true">
                0{i + 1}
              </span>
              <h3 className="relative text-xl font-semibold">{step.title}</h3>
              <p className="relative mt-2 text-ink-500 leading-relaxed">{step.description}</p>
            </li>
          ))}
        </ol>
        <div className="reveal mt-12">
          <CtaLink href="/how-it-works" arrow>
            {home.steps.cta}
          </CtaLink>
        </div>
      </Section>

      {/* Spotlights: alternating image + text */}
      <Section labelledBy="spotlights-heading" tone="white" size="lg">
        <SectionHeading id="spotlights-heading" eyebrow={home.spotlights.eyebrow} heading={home.spotlights.heading} description={home.spotlights.description} />
        <div className="mt-16 space-y-20 lg:space-y-28">
          {home.spotlights.items.map((item, i) => {
            const size = imageSizes[item.image]!;
            return (
              <div key={item.slug} className={cn("grid items-center gap-8 lg:grid-cols-2 lg:gap-16", i % 2 === 1 && "lg:[&>*:first-child]:order-2")}>
                <div className="reveal frame">
                  <Image src={`/images/${locale}/${item.image}.png`} alt={item.imageAlt} width={size.w} height={size.h} sizes="(min-width: 1024px) 50vw, 100vw" className="h-auto w-full" />
                </div>
                <div className="reveal lg:px-6">
                  <p className="eyebrow">{item.eyebrow}</p>
                  <h3 className="mt-3 text-display-md font-semibold">{item.heading}</h3>
                  <p className="mt-4 text-lg leading-relaxed text-ink-500">{item.description}</p>
                  <div className="mt-6">
                    <TextLink href={`/product/${item.slug}`}>{item.cta}</TextLink>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </Section>

      {/* Solutions strip */}
      <Section labelledBy="solutions-heading" tone="cream" size="md">
        <div className="grid gap-8 lg:grid-cols-[1fr_1.4fr] lg:items-center">
          <div className="reveal">
            <p className="eyebrow">{home.solutions.eyebrow}</p>
            <h2 id="solutions-heading" className="mt-3 text-display-md font-semibold">
              {home.solutions.heading}
            </h2>
            <p className="mt-4 text-ink-500">{home.solutions.description}</p>
          </div>
          <ul className="reveal grid gap-3 sm:grid-cols-2" role="list">
            {c.solutions.map((s) => (
              <li key={s.slug}>
                <Link href={`/solutions/${s.slug}`} className="group flex items-center gap-3 rounded-2xl border border-ink-100 bg-white px-4 py-3.5 transition-colors hover:border-ink-300">
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-mint-100 text-forest-700">
                    <Icon name={s.icon} className="h-4 w-4" />
                  </span>
                  <span className="flex-1 text-sm font-semibold text-ink-900">{s.name}</span>
                  <ArrowRight className="h-4 w-4 flip-rtl text-ink-300 transition-transform group-hover:translate-x-0.5 group-hover:text-forest-600 rtl:group-hover:-translate-x-0.5" aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      {/* Pricing */}
      <Section labelledBy="pricing-heading" tone="white" size="lg">
        <SectionHeading id="pricing-heading" eyebrow={home.pricing.eyebrow} heading={home.pricing.heading} description={home.pricing.description} />
        <div className="mt-12 grid gap-5 lg:grid-cols-3">
          {c.pricing.tiers.map((tier, i) => (
            <div key={tier.id} className={cn("reveal flex flex-col rounded-2xl border bg-white p-7", tier.featured ? "border-forest-600 shadow-lift" : "border-ink-100")} style={{ transitionDelay: `${i * 70}ms` }}>
              {tier.featured ? <span className="mb-4 w-fit rounded-full bg-mint-100 px-2.5 py-1 text-xs font-semibold text-forest-700">{c.pricing.eyebrow}</span> : null}
              <h3 className="text-xl font-semibold">{tier.name}</h3>
              <p className="mt-1 text-sm text-ink-500">{tier.audience}</p>
              <ul className="mt-6 flex-1 space-y-2.5 text-sm text-ink-700" role="list">
                {tier.highlights.slice(0, 4).map((h) => (
                  <li key={h} className="flex items-start gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-forest-600" aria-hidden="true" />
                    {h}
                  </li>
                ))}
              </ul>
              <CtaLink href="/pricing" variant={tier.featured ? "primary" : "secondary"} className="mt-8 w-full">
                {tier.cta}
              </CtaLink>
            </div>
          ))}
        </div>
        <div className="reveal mt-8 text-center">
          <TextLink href="/pricing">{home.pricing.ctaLabel}</TextLink>
        </div>
      </Section>

      {/* FAQ */}
      <Section labelledBy="faq-heading" tone="cream" size="lg">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.6fr]">
          <div className="reveal">
            <p className="eyebrow">{home.faq.eyebrow}</p>
            <h2 id="faq-heading" className="mt-3 text-display-md font-semibold">
              {home.faq.heading}
            </h2>
            <p className="mt-4 text-ink-500">{home.faq.description}</p>
            <div className="mt-6">
              <TextLink href="/faq">{home.faq.moreLabel}</TextLink>
            </div>
          </div>
          <div className="reveal">
            <FaqAccordion items={home.faq.items.slice(0, 6)} nameGroup="home-faq" />
          </div>
        </div>
      </Section>

      {/* Contact */}
      <Section labelledBy="contact-heading" tone="white" size="lg">
        <div className="mx-auto max-w-2xl">
          <div className="reveal text-center">
            <p className="eyebrow">{home.contact.eyebrow}</p>
            <h2 id="contact-heading" className="mt-3 text-display-md font-semibold">
              {home.contact.heading}
            </h2>
            <p className="mt-4 text-ink-500">{home.contact.description}</p>
          </div>
          <div className="reveal mt-10 rounded-2xl border border-ink-100 bg-white p-6 sm:p-8">
            <LeadForm locale={locale} content={c.form} source="early-access" />
          </div>
        </div>
      </Section>
    </>
  );
}
