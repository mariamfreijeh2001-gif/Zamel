"use client";

import { useId, useState } from "react";
import { ArrowRight } from "lucide-react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { isRtl, type AppLocale } from "@/i18n/routing";
import type { Feature, FeaturePreview } from "@/content/types";
import { cn, toneClasses } from "@/lib/utils";
import { Icon } from "@/components/ui/Icon";
import { Logo } from "@/components/ui/Logo";

interface Props {
  locale: AppLocale;
  features: Feature[];
  previews: FeaturePreview[];
  /** Heading level for the active panel title; "h2" when the tabs sit directly under the page h1. */
  headingLevel?: "h2" | "h3";
}

export function FeatureTabs({ locale, features, previews, headingLevel = "h3" }: Props) {
  const Heading = headingLevel;
  const [active, setActive] = useState(0);
  const id = useId();
  const t = useTranslations("ui");

  const rtl = isRtl(locale);

  const select = (index: number) => {
    const next = (index + features.length) % features.length;
    setActive(next);
    document.getElementById(`${id}-tab-${next}`)?.focus();
  };

  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.3fr)] lg:gap-10">
      <div role="tablist" aria-label={t("tabList")} className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-2 no-scrollbar lg:mx-0 lg:flex-col lg:gap-1 lg:overflow-visible lg:px-0 lg:pb-0">
        {features.map((f, i) => {
          const selected = i === active;
          return (
            <button
              key={f.slug}
              id={`${id}-tab-${i}`}
              role="tab"
              aria-selected={selected}
              aria-controls={`${id}-panel-${i}`}
              tabIndex={selected ? 0 : -1}
              onClick={() => setActive(i)}
              onKeyDown={(e) => {
                // In RTL the horizontal arrows are mirrored.
                const forward = e.key === "ArrowDown" || e.key === (rtl ? "ArrowLeft" : "ArrowRight");
                const backward = e.key === "ArrowUp" || e.key === (rtl ? "ArrowRight" : "ArrowLeft");
                if (forward) {
                  e.preventDefault();
                  select(active + 1);
                } else if (backward) {
                  e.preventDefault();
                  select(active - 1);
                } else if (e.key === "Home") {
                  e.preventDefault();
                  select(0);
                } else if (e.key === "End") {
                  e.preventDefault();
                  select(features.length - 1);
                }
              }}
              className={cn(
                "group flex shrink-0 items-center gap-3 rounded-2xl px-4 py-3 text-start transition-all lg:w-full",
                selected ? "bg-forest-900 text-cream-50 shadow-soft" : "text-ink-700 hover:bg-white hover:shadow-soft",
              )}
            >
              <span className={cn("flex h-9 w-9 shrink-0 items-center justify-center rounded-xl transition-colors", selected ? "bg-mint-300 text-forest-900" : "bg-mint-100 text-forest-700")}>
                <Icon name={f.icon} className="h-[18px] w-[18px]" />
              </span>
              <span className="min-w-0">
                <span className="block whitespace-nowrap text-sm font-semibold lg:whitespace-normal">{f.name}</span>
                <span className={cn("hidden text-xs lg:block", selected ? "text-cream-100/70" : "text-ink-400")}>{f.heading}</span>
              </span>
            </button>
          );
        })}
      </div>

      <div className="relative">
        {features.map((f, i) => {
          const preview = previews.find((p) => p.slug === f.slug);
          return (
            <div key={f.slug} id={`${id}-panel-${i}`} role="tabpanel" aria-labelledby={`${id}-tab-${i}`} hidden={i !== active} className={cn(i === active && "animate-fade-up")}>
              <div className="surface overflow-hidden bg-white shadow-lift">
                <div className="flex items-center justify-between border-b border-forest-900/8 bg-cream-100 px-4 py-2.5">
                  <Logo locale={locale} className="scale-75 origin-start" />
                  <span className="text-xs font-medium text-ink-500">{preview?.title}</span>
                </div>
                <div className="p-4 sm:p-5">
                  <ul className="divide-y divide-forest-900/8 rounded-xl ring-1 ring-forest-900/8" role="list">
                    {(preview?.rows ?? []).map((r, ri) => (
                      <li key={r.primary} className="flex items-center justify-between gap-3 px-3.5 py-3 animate-fade-up" style={{ animationDelay: `${ri * 60}ms` }}>
                        <span className="min-w-0">
                          <span className="block truncate text-sm font-semibold text-ink-900">{r.primary}</span>
                          <span className="block truncate text-xs text-ink-500">{r.secondary}</span>
                        </span>
                        <span className={cn("shrink-0 rounded-full px-2.5 py-1 text-[11px] font-semibold ring-1", toneClasses[r.tone ?? "mint"])}>{r.meta}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
              <div className="mt-6">
                <Heading className="text-display-sm font-bold">{f.heading}</Heading>
                <p className="mt-3 text-ink-500 leading-relaxed">{f.summary}</p>
                <Link href={`/product/${f.slug}`} className="group mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-forest-700 hover:text-forest-900">
                  <span className="underline decoration-mint-400 decoration-2 underline-offset-4">{f.ctaLabel}</span>
                  <ArrowRight className="h-4 w-4 flip-rtl transition-transform group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5" aria-hidden="true" />
                </Link>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
