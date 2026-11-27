import type { Metadata } from "next";
import { hasLocale } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { routing } from "@/i18n/routing";
import { getContent } from "@/content";
import { buildMetadata, faqJsonLd, softwareApplicationJsonLd } from "@/lib/seo";
import { signupUrl } from "@/lib/site";
import { Section, SectionHeading } from "@/components/ui/Section";
import { Container } from "@/components/ui/Container";
import { CtaLink, TextLink } from "@/components/ui/CtaLink";
import { JsonLd } from "@/components/ui/JsonLd";
import { Icon } from "@/components/ui/Icon";
import { HeroDashboard } from "@/components/demos/HeroDashboard";
import { BeforeAfter } from "@/components/demos/BeforeAfter";
import { FeatureTabs } from "@/components/demos/FeatureTabs";
import { JourneyExplorer } from "@/components/demos/JourneyExplorer";
import { FaqAccordion } from "@/components/demos/FaqAccordion";
import { ItemGrid, SolutionCard } from "@/components/sections/Cards";
import { FinalCta } from "@/components/sections/FinalCta";

type Params = Promise<{ locale: string }>;

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) return {};
  const { home } = getContent(locale);
  return buildMetadata({ locale, path: "/", title: home.meta.title, description: home.meta.description });
}

export default async function HomePage({ params }: { params: Params }) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);
  const c = getContent(locale);
  const { home } = c;
  const getStartedHref = signupUrl ?? "/get-started";

  return (
    <>
      <JsonLd data={[softwareApplicationJsonLd(locale), faqJsonLd(home.faq.items)]} />

      {/* Hero */}
      <section className="relative overflow-hidden" aria-labelledby="hero-heading">
        <div className="pointer-events-none absolute inset-0 grid-bg mask-fade-b opacity-70" aria-hidden="true" />
        <div className="pointer-events-none absolute -start-40 top-20 h-96 w-96 rounded-full bg-mint-300/40 blur-3xl" aria-hidden="true" />
        <Container className="relative pb-10 pt-14 sm:pt-20 lg:pb-16 lg:pt-24">
          <div className="mx-auto max-w-3xl text-center">
            <p className="eyebrow mb-5 animate-fade-up">{home.hero.eyebrow}</p>
            <h1 id="hero-heading" className="text-display-xl font-extrabold animate-fade-up" style={{ animationDelay: "60ms" }}>
              {home.hero.heading}
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-ink-500 sm:text-xl animate-fade-up" style={{ animationDelay: "120ms" }}>
              {home.hero.description}
            </p>
            <div className="mt-9 flex flex-wrap justify-center gap-3 animate-fade-up" style={{ animationDelay: "180ms" }}>
              <CtaLink href={getStartedHref} size="lg" arrow>
                {signupUrl ? home.hero.primaryCta : c.common.requestEarlyAccess}
              </CtaLink>
              <CtaLink href="/product" variant="secondary" size="lg">
                {home.hero.secondaryCta}
              </CtaLink>
            </div>
            <p className="mt-5 text-sm text-ink-400 animate-fade-up" style={{ animationDelay: "240ms" }}>
              {home.hero.microcopy}
            </p>
          </div>
          <div className="mx-auto mt-14 max-w-5xl animate-fade-up" style={{ animationDelay: "320ms" }}>
            <HeroDashboard locale={locale} data={c.dashboard} previews={c.featurePreviews} />
          </div>
        </Container>
      </section>

      {/* Regional positioning */}
      <Section labelledBy="regional-heading" tone="cream" size="md">
        <SectionHeading id="regional-heading" heading={home.regional.heading} description={home.regional.description} />
        <ItemGrid items={home.regional.items} className="mt-12" />
      </Section>

      {/* Problem + before/after */}
      <Section labelledBy="problem-heading" tone="white" size="lg">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div className="reveal">
            <h2 id="problem-heading" className="text-display-md font-bold">
              {home.problem.heading}
            </h2>
            <p className="mt-6 text-lg font-medium leading-relaxed text-ink-700">{home.problem.lead}</p>
            <p className="mt-4 leading-relaxed text-ink-500">{home.problem.description}</p>
            <div className="mt-8">
              <TextLink href="/how-it-works">{c.nav.howItWorks}</TextLink>
            </div>
          </div>
          <BeforeAfter locale={locale} data={c.beforeAfter} />
        </div>
      </Section>

      {/* Features */}
      <Section id="features" labelledBy="features-heading" tone="cream" size="lg">
        <SectionHeading id="features-heading" eyebrow={home.features.eyebrow} heading={home.features.heading} description={home.features.description} />
        <div className="reveal mt-14">
          <FeatureTabs locale={locale} features={c.features} previews={c.featurePreviews} />
        </div>
      </Section>

      {/* Journey */}
      <Section labelledBy="journey-heading" tone="mint" size="lg">
        <SectionHeading id="journey-heading" eyebrow={home.journey.eyebrow} heading={c.journey.heading} description={c.journey.description} />
        <div className="reveal mt-14">
          <JourneyExplorer locale={locale} data={c.journey} />
        </div>
      </Section>

      {/* Solutions */}
      <Section labelledBy="solutions-heading" tone="cream" size="lg">
        <SectionHeading id="solutions-heading" eyebrow={home.solutions.eyebrow} heading={home.solutions.heading} description={home.solutions.description} />
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {c.solutions.map((s, i) => (
            <SolutionCard key={s.slug} solution={s} ctaLabel={c.common.exploreSolution} index={i} />
          ))}
        </div>
      </Section>

      {/* Why Zameel */}
      <Section labelledBy="why-heading" tone="forest" size="lg">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
          <div className="reveal">
            <p className="eyebrow text-mint-300">{home.why.eyebrow}</p>
            <h2 id="why-heading" className="mt-4 text-display-md font-bold text-cream-50">
              {home.why.heading}
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-cream-100/75">{home.why.description}</p>
          </div>
          <ItemGrid items={home.why.items} columns={2} light />
        </div>
      </Section>

      {/* Security */}
      <Section labelledBy="security-heading" tone="white" size="md">
        <SectionHeading id="security-heading" eyebrow={home.security.eyebrow} heading={home.security.heading} description={home.security.description} />
        <ul className="mt-12 grid gap-5 sm:grid-cols-3" role="list">
          {home.security.items.map((item, i) => (
            <li key={item.title} className="reveal rounded-3xl bg-cream p-6 ring-1 ring-forest-900/8" style={{ transitionDelay: `${i * 60}ms` }}>
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-mint-100 text-forest-700">
                <Icon name={item.icon ?? "shield"} className="h-5 w-5" />
              </span>
              <h3 className="mt-4 text-base font-bold text-forest-900">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-500">{item.description}</p>
            </li>
          ))}
        </ul>
        <p className="reveal mx-auto mt-8 max-w-2xl text-center text-sm text-ink-400">{home.security.note}</p>
      </Section>

      {/* Pricing teaser */}
      <Section labelledBy="pricing-heading" tone="cream" size="md">
        <div className="reveal mx-auto flex max-w-4xl flex-col items-center gap-8 rounded-4xl bg-white p-8 text-center ring-1 ring-forest-900/8 sm:p-12 lg:flex-row lg:text-start">
          <div className="flex-1">
            <p className="eyebrow">{home.pricing.eyebrow}</p>
            <h2 id="pricing-heading" className="mt-3 text-display-sm font-bold">
              {home.pricing.heading}
            </h2>
            <p className="mt-3 text-ink-500">{home.pricing.description}</p>
          </div>
          <div className="flex flex-wrap justify-center gap-3">
            {c.pricing.tiers.map((t) => (
              <span key={t.id} className="rounded-full bg-cream-200 px-4 py-2 text-sm font-semibold text-forest-900">
                {t.name}
              </span>
            ))}
            <CtaLink href="/pricing" arrow className="w-full justify-center sm:w-auto">
              {home.pricing.ctaLabel}
            </CtaLink>
          </div>
        </div>
      </Section>

      {/* FAQ */}
      <Section labelledBy="faq-heading" tone="cream" size="md">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.6fr]">
          <div className="reveal">
            <p className="eyebrow">{home.faq.eyebrow}</p>
            <h2 id="faq-heading" className="mt-3 text-display-md font-bold">
              {home.faq.heading}
            </h2>
            <p className="mt-4 text-ink-500">{home.faq.description}</p>
            <div className="mt-6">
              <TextLink href="/faq">{home.faq.moreLabel}</TextLink>
            </div>
          </div>
          <div className="reveal">
            <FaqAccordion items={home.faq.items} nameGroup="home-faq" />
          </div>
        </div>
      </Section>

      <FinalCta heading={home.finalCta.heading} description={home.finalCta.description} primary={home.finalCta.primaryCta} secondary={home.finalCta.secondaryCta} />
    </>
  );
}
