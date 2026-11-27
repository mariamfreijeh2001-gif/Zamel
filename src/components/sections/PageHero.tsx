import { cn } from "@/lib/utils";
import { Container } from "@/components/ui/Container";

interface PageHeroProps {
  eyebrow?: string;
  heading: string;
  description?: string;
  children?: React.ReactNode;
  breadcrumbs?: React.ReactNode;
  align?: "center" | "start";
  tone?: "cream" | "forest";
  className?: string;
}

export function PageHero({ eyebrow, heading, description, children, breadcrumbs, align = "center", tone = "cream", className }: PageHeroProps) {
  const dark = tone === "forest";
  return (
    <div className={cn("relative overflow-hidden", dark ? "bg-forest-900 text-cream-50" : "bg-cream", className)}>
      {!dark ? <div className="pointer-events-none absolute inset-0 grid-bg mask-fade-b opacity-60" aria-hidden="true" /> : null}
      {dark ? <div className="pointer-events-none absolute -end-32 -top-32 h-96 w-96 rounded-full bg-mint-500/10 blur-3xl" aria-hidden="true" /> : null}
      <Container className="relative pb-12 pt-10 sm:pb-16 sm:pt-14">
        {breadcrumbs ? <div className="mb-6">{breadcrumbs}</div> : null}
        <div className={cn("max-w-3xl", align === "center" && "mx-auto text-center")}>
          {eyebrow ? <p className={cn("eyebrow mb-4", dark && "text-mint-300")}>{eyebrow}</p> : null}
          <h1 className={cn("text-display-lg font-bold", dark && "text-cream-50")}>{heading}</h1>
          {description ? <p className={cn("mt-5 text-lg leading-relaxed sm:text-xl", dark ? "text-cream-100/80" : "text-ink-500")}>{description}</p> : null}
          {children ? <div className={cn("mt-8 flex flex-wrap gap-3", align === "center" && "justify-center")}>{children}</div> : null}
        </div>
      </Container>
    </div>
  );
}
