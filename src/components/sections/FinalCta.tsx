import { CtaLink } from "@/components/ui/CtaLink";
import { Container } from "@/components/ui/Container";
import { signupUrl } from "@/lib/site";

interface FinalCtaProps {
  heading: string;
  description: string;
  primary: string;
  secondary?: string;
  secondaryHref?: string;
  primaryHref?: string;
}

export function FinalCta({ heading, description, primary, secondary, secondaryHref = "/product", primaryHref }: FinalCtaProps) {
  const href = primaryHref ?? signupUrl ?? "/get-started";
  return (
    <section className="px-4 pb-20 pt-4 sm:px-6 sm:pb-28 lg:px-8" aria-labelledby="final-cta-heading">
      <Container className="px-0 sm:px-0 lg:px-0">
        <div className="reveal relative overflow-hidden rounded-4xl bg-forest-900 px-6 py-16 text-center text-cream-50 sm:px-12 sm:py-24">
          <div className="pointer-events-none absolute -start-24 -top-24 h-72 w-72 rounded-full bg-mint-500/15 blur-3xl" aria-hidden="true" />
          <div className="pointer-events-none absolute -bottom-32 -end-16 h-80 w-80 rounded-full bg-mint-300/10 blur-3xl" aria-hidden="true" />
          <div className="relative mx-auto max-w-2xl">
            <h2 id="final-cta-heading" className="text-display-lg font-bold text-cream-50">
              {heading}
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-cream-100/80">{description}</p>
            <div className="mt-9 flex flex-wrap justify-center gap-3">
              <CtaLink href={href} variant="mint" size="lg" arrow>
                {primary}
              </CtaLink>
              {secondary ? (
                <CtaLink href={secondaryHref} variant="light" size="lg" className="bg-transparent text-cream-50 ring-1 ring-cream-50/30 hover:bg-cream-50/10 hover:text-cream-50">
                  {secondary}
                </CtaLink>
              ) : null}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
