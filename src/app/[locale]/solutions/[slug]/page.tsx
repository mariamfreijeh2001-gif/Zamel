import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { X } from "lucide-react";
import { routing } from "@/i18n/routing";
import { getSolution, solutionSlugs } from "@/content";
import { buildMetadata, breadcrumbJsonLd } from "@/lib/seo";
import { absoluteUrl, signupUrl } from "@/lib/site";
import { resolveLocale, resolveLocaleForMetadata, type SlugParams } from "@/lib/page";
import { PageHero } from "@/components/sections/PageHero";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Section, SectionHeading } from "@/components/ui/Section";
import { CtaLink } from "@/components/ui/CtaLink";
import { JsonLd } from "@/components/ui/JsonLd";
import { FeatureCard, ItemGrid } from "@/components/sections/Cards";
import { FinalCta } from "@/components/sections/FinalCta";
import { Timeline } from "@/components/sections/Timeline";
import { SnapshotStats } from "@/components/sections/SnapshotStats";

export function generateStaticParams() {
  return routing.locales.flatMap((locale) => solutionSlugs.map((slug) => ({ locale, slug })));
}

export async function generateMetadata({ params }: { params: SlugParams }): Promise<Metadata> {
  const r = await resolveLocaleForMetadata(params);
  const { slug } = await params;
  if (!r) return {};
  const solution = getSolution(r.locale, slug);
  if (!solution) return {};
  return buildMetadata({ locale: r.locale, path: `/solutions/${slug}`, title: solution.meta.title, description: solution.meta.description });
}

export default async function SolutionPage({ params }: { params: SlugParams }) {
  const { locale, content: c } = await resolveLocale(params);
  const { slug } = await params;
  const solution = getSolution(locale, slug);
  if (!solution) notFound();
  const modules = solution.modules.map((m) => c.features.find((f) => f.slug === m)).filter((f): f is NonNullable<typeof f> => Boolean(f));

  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: c.common.breadcrumbHome, url: absoluteUrl(`/${locale}`) },
          { name: c.nav.solutions, url: absoluteUrl(`/${locale}/solutions`) },
          { name: solution.name, url: absoluteUrl(`/${locale}/solutions/${solution.slug}`) },
        ])}
      />
      <PageHero
        tone="forest"
        eyebrow={solution.hero.eyebrow}
        heading={solution.hero.heading}
        description={solution.hero.description}
        align="start"
        breadcrumbs={
          <div className="[&_a]:text-cream-100/70 [&_a:hover]:text-cream-50 [&_span]:text-cream-50 [&_svg]:text-cream-100/40 text-cream-100/70">
            <Breadcrumbs items={[{ label: c.common.breadcrumbHome, href: "/" }, { label: c.nav.solutions, href: "/solutions" }, { label: solution.name }]} />
          </div>
        }
      >
        <CtaLink href={signupUrl ?? "/get-started"} variant="mint" arrow>
          {signupUrl ? c.common.getStarted : c.common.requestEarlyAccess}
        </CtaLink>
        <CtaLink href="/product" variant="light" className="bg-transparent text-cream-50 ring-1 ring-cream-50/30 hover:bg-cream-50/10 hover:text-cream-50">
          {c.common.explorePlatform}
        </CtaLink>
      </PageHero>

      <Section tone="cream" size="lg">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.3fr] lg:gap-16">
          <div className="reveal">
            <h2 className="text-display-sm font-bold">{solution.challenges.heading}</h2>
            <ul className="mt-6 space-y-3" role="list">
              {solution.challenges.items.map((item) => (
                <li key={item} className="flex items-start gap-3 rounded-2xl bg-white px-4 py-3 text-sm text-ink-700 ring-1 ring-forest-900/8">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-coral-100 text-coral-600">
                    <X className="h-3 w-3" aria-hidden="true" />
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="reveal text-display-sm font-bold">{solution.howItHelps.heading}</h2>
            <ItemGrid items={solution.howItHelps.items} columns={2} className="mt-6" />
          </div>
        </div>
      </Section>

      <Section tone="white" size="lg" labelledBy="solution-workflow-heading">
        <SectionHeading id="solution-workflow-heading" eyebrow={c.common.workflowHeading} heading={solution.workflow.heading} />
        <ol className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-4" role="list">
          {solution.workflow.steps.map((step, i) => (
            <li key={step.title} className="reveal rounded-3xl bg-cream p-6 ring-1 ring-forest-900/8" style={{ transitionDelay: `${i * 70}ms` }}>
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-forest-900 text-xs font-bold text-cream-50">{i + 1}</span>
              <h3 className="mt-4 text-base font-bold text-forest-900">{step.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-ink-500">{step.description}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section tone="cream" size="lg" labelledBy="day-heading">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
          <div>
            <h2 id="day-heading" className="reveal text-display-md font-bold">
              {solution.dayInLife.heading}
            </h2>
            <p className="reveal mt-4 text-ink-500">{solution.dayInLife.description}</p>
            <Timeline items={solution.dayInLife.items} className="mt-10" />
          </div>
          <div className="lg:sticky lg:top-24">
            <SnapshotStats locale={locale} data={solution.snapshot} />
          </div>
        </div>
      </Section>

      <Section tone="mint" size="lg" labelledBy="solution-modules-heading">
        <SectionHeading id="solution-modules-heading" heading={c.common.modulesHeading} />
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {modules.map((f, i) => (
            <FeatureCard key={f.slug} feature={f} ctaLabel={c.common.exploreFeature} index={i} />
          ))}
        </div>
      </Section>

      <FinalCta heading={solution.cta.heading} description={solution.cta.description} primary={c.common.requestEarlyAccess} secondary={c.common.explorePlatform} />
    </>
  );
}
