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
        <div className="reveal relative overflow-hidden rounded-3xl border border-ink-100 bg-cream-100 px-6 py-16 text-center sm:px-12 sm:py-20">
          <div className="relative mx-auto max-w-2xl">
            <h2 id="final-cta-heading" className="text-display-lg font-semibold">
              {heading}
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-ink-500">{description}</p>
            <div className="mt-9 flex flex-wrap justify-center gap-3">
              <CtaLink href={href} variant="primary" size="lg" arrow>
                {primary}
              </CtaLink>
              {secondary ? (
                <CtaLink href={secondaryHref} variant="secondary" size="lg">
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
