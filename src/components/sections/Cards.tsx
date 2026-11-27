import { ArrowRight } from "lucide-react";
import { Link } from "@/i18n/navigation";
import type { Feature, Item, Solution } from "@/content/types";
import { cn } from "@/lib/utils";
import { Icon } from "@/components/ui/Icon";

export function FeatureCard({ feature, ctaLabel, index = 0 }: { feature: Feature; ctaLabel?: string; index?: number }) {
  return (
    <Link
      href={`/product/${feature.slug}`}
      className="reveal group card flex h-full flex-col p-6 transition-all hover:-translate-y-0.5 hover:shadow-lift"
      style={{ transitionDelay: `${Math.min(index, 6) * 60}ms` }}
    >
      <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-mint-100 text-forest-700 transition-colors group-hover:bg-mint-300 group-hover:text-forest-900">
        <Icon name={feature.icon} className="h-5 w-5" />
      </span>
      <h3 className="mt-5 text-lg font-bold text-forest-900">{feature.name}</h3>
      <p className="mt-1 text-sm font-medium text-forest-600">{feature.heading}</p>
      <p className="mt-3 flex-1 text-sm leading-relaxed text-ink-500">{feature.summary}</p>
      <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-forest-900">
        {ctaLabel ?? feature.ctaLabel}
        <ArrowRight className="h-4 w-4 flip-rtl transition-transform group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5" aria-hidden="true" />
      </span>
    </Link>
  );
}

const solutionArt: Record<Solution["slug"], string> = {
  freelancers: "from-mint-200 via-cream-100 to-cream-50",
  agencies: "from-forest-700 via-forest-800 to-forest-900",
  consultants: "from-sky-100 via-cream-100 to-cream-50",
  creatives: "from-amber-100 via-cream-100 to-cream-50",
  "small-businesses": "from-mint-100 via-mint-50 to-cream-50",
};

export function SolutionCard({ solution, ctaLabel, index = 0, headingLevel = "h3" }: { solution: Solution; ctaLabel: string; index?: number; headingLevel?: "h2" | "h3" }) {
  const dark = solution.slug === "agencies";
  const Heading = headingLevel;
  return (
    <Link
      href={`/solutions/${solution.slug}`}
      className={cn("reveal group relative flex h-full flex-col overflow-hidden rounded-3xl p-6 ring-1 ring-forest-900/8 transition-all hover:-translate-y-0.5 hover:shadow-lift", "bg-gradient-to-br", solutionArt[solution.slug], dark && "text-cream-50")}
      style={{ transitionDelay: `${Math.min(index, 6) * 60}ms` }}
    >
      <div className="relative h-28">
        <span className={cn("relative z-10 flex h-11 w-11 items-center justify-center rounded-2xl", dark ? "bg-cream-50/10 text-mint-300" : "bg-white/80 text-forest-700")}>
          <Icon name={solution.icon} className="h-5 w-5" />
        </span>
        <SolutionVignette slug={solution.slug} dark={dark} />
      </div>
      <Heading className={cn("relative text-xl font-bold", dark ? "text-cream-50" : "text-forest-900")}>{solution.name}</Heading>
      <p className={cn("relative mt-2 flex-1 text-sm leading-relaxed", dark ? "text-cream-100/75" : "text-ink-500")}>{solution.summary}</p>
      <span className={cn("relative mt-5 inline-flex items-center gap-1.5 text-sm font-semibold", dark ? "text-mint-300" : "text-forest-900")}>
        {ctaLabel} {solution.name}
        <ArrowRight className="h-4 w-4 flip-rtl transition-transform group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5" aria-hidden="true" />
      </span>
    </Link>
  );
}

/** Abstract product vignette per industry: small UI fragments rather than stock photography. */
function SolutionVignette({ slug, dark }: { slug: Solution["slug"]; dark: boolean }) {
  const base = cn("pointer-events-none absolute end-0 top-0 w-40 rotate-[2deg] rounded-2xl p-3 text-[10px] shadow-soft ring-1 transition-transform duration-500 group-hover:-translate-y-1 group-hover:rotate-0", dark ? "bg-forest-800/80 text-cream-100 ring-cream-50/10" : "bg-white/90 text-ink-700 ring-forest-900/8");
  const bar = (w: string, tone = dark ? "bg-cream-50/20" : "bg-cream-300") => <span className={cn("block h-1.5 rounded", w, tone)} />;
  switch (slug) {
    case "freelancers":
      return (
        <div className={base} aria-hidden="true">
          <div className="flex items-center justify-between font-semibold">
            <span>INV-0231</span>
            <span className="rounded-full bg-mint-300 px-1.5 py-0.5 text-forest-900">Paid</span>
          </div>
          <div className="mt-2 space-y-1.5">
            {bar("w-3/4")}
            {bar("w-1/2")}
            {bar("w-2/3")}
          </div>
        </div>
      );
    case "agencies":
      return (
        <div className={base} aria-hidden="true">
          <div className="flex gap-1">
            {[72, 45, 88].map((p) => (
              <span key={p} className="flex-1">
                <span className="block h-1.5 rounded bg-cream-50/15">
                  <span className="block h-full rounded bg-mint-400" style={{ width: `${p}%` }} />
                </span>
              </span>
            ))}
          </div>
          <div className="mt-2 flex -space-x-1.5 rtl:space-x-reverse">
            {["A", "N", "F", "+3"].map((a) => (
              <span key={a} className="flex h-5 w-5 items-center justify-center rounded-full bg-mint-300 text-[8px] font-bold text-forest-900 ring-2 ring-forest-800">
                {a}
              </span>
            ))}
          </div>
        </div>
      );
    case "consultants":
      return (
        <div className={base} aria-hidden="true">
          <div className="flex items-center gap-2">
            <span className="rounded-md bg-forest-900 px-1.5 py-0.5 font-semibold text-cream-50">10:00</span>
            {bar("w-16")}
          </div>
          <div className="mt-1.5 flex items-center gap-2">
            <span className="rounded-md bg-cream-200 px-1.5 py-0.5 font-semibold">13:30</span>
            {bar("w-12")}
          </div>
          <div className="mt-1.5 flex items-center gap-2">
            <span className="rounded-md bg-cream-200 px-1.5 py-0.5 font-semibold">Thu</span>
            {bar("w-20")}
          </div>
        </div>
      );
    case "creatives":
      return (
        <div className={base} aria-hidden="true">
          <div className="grid grid-cols-3 gap-1">
            {["bg-amber/60", "bg-mint-300", "bg-sky/50", "bg-cream-300", "bg-coral/40", "bg-forest-600/60"].map((c, i) => (
              <span key={i} className={cn("block h-6 rounded-md", c)} />
            ))}
          </div>
          <div className="mt-2 flex items-center justify-between font-semibold">
            <span>Delivery</span>
            <span className="rounded-full bg-mint-300 px-1.5 py-0.5 text-forest-900">Shared</span>
          </div>
        </div>
      );
    case "small-businesses":
      return (
        <div className={base} aria-hidden="true">
          <div className="flex items-end gap-1 h-10">
            {[40, 65, 50, 80, 70, 95].map((h, i) => (
              <span key={i} className={cn("flex-1 rounded-t", i === 5 ? "bg-forest-600" : "bg-mint-300")} style={{ height: `${h}%` }} />
            ))}
          </div>
          <div className="mt-1.5">{bar("w-2/3")}</div>
        </div>
      );
    default:
      return null;
  }
}

export function ItemGrid({ items, columns = 4, light = false, className }: { items: Item[]; columns?: 2 | 3 | 4; light?: boolean; className?: string }) {
  const cols = { 2: "sm:grid-cols-2", 3: "sm:grid-cols-2 lg:grid-cols-3", 4: "sm:grid-cols-2 lg:grid-cols-4" }[columns];
  return (
    <ul className={cn("grid gap-5", cols, className)} role="list">
      {items.map((item, i) => (
        <li key={item.title} className={cn("reveal rounded-3xl p-6", light ? "bg-cream-50/5 ring-1 ring-cream-50/10" : "bg-white ring-1 ring-forest-900/8")} style={{ transitionDelay: `${Math.min(i, 6) * 60}ms` }}>
          {item.icon ? (
            <span className={cn("flex h-10 w-10 items-center justify-center rounded-xl", light ? "bg-mint-300/15 text-mint-300" : "bg-mint-100 text-forest-700")}>
              <Icon name={item.icon} className="h-5 w-5" />
            </span>
          ) : null}
          <h3 className={cn("mt-4 text-base font-bold", light ? "text-cream-50" : "text-forest-900")}>{item.title}</h3>
          <p className={cn("mt-2 text-sm leading-relaxed", light ? "text-cream-100/70" : "text-ink-500")}>{item.description}</p>
        </li>
      ))}
    </ul>
  );
}
