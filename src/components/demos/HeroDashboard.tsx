"use client";

import { useEffect, useId, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import { Bell, Search } from "lucide-react";
import type { DashboardDemo, FeaturePreview } from "@/content/types";
import { isRtl, type AppLocale } from "@/i18n/routing";
import { cn, toneClasses, toneDot } from "@/lib/utils";
import { Logo } from "@/components/ui/Logo";
import { useAutoplay } from "@/lib/useAutoplay";

interface Props {
  locale: AppLocale;
  data: DashboardDemo;
  previews: FeaturePreview[];
  /** Render without the outer surface and disclaimer (the parent provides the frame). */
  bare?: boolean;
}

const tabKeys = ["overview", "clients", "projects", "invoices", "calendar"] as const;
const AUTOPLAY_MS = 4200;
type TabKey = (typeof tabKeys)[number];

export function HeroDashboard({ locale, data, previews, bare = false }: Props) {
  const [tab, setTab] = useState<TabKey>("overview");
  const [mounted, setMounted] = useState(false);
  const [highlight, setHighlight] = useState(0);
  const [userPaused, setUserPaused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const autoplay = useAutoplay(rootRef, userPaused || hovered);
  const id = useId();
  const t = useTranslations("ui");

  useEffect(() => {
    setMounted(true);
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;
    const interval = window.setInterval(() => setHighlight((h) => (h + 1) % data.activity.length), 3200);
    return () => window.clearInterval(interval);
  }, [data.activity.length]);

  // Step through the dashboard sections while nobody is interacting with it.
  useEffect(() => {
    if (!autoplay) return;
    const timer = window.setTimeout(() => setTab((current) => tabKeys[(tabKeys.indexOf(current) + 1) % tabKeys.length]!), AUTOPLAY_MS);
    return () => window.clearTimeout(timer);
  }, [autoplay, tab]);

  const rtl = isRtl(locale);
  const selectTab = (next: TabKey) => {
    setUserPaused(true);
    setTab(next);
    document.getElementById(`${id}-tab-${next}`)?.focus();
  };

  const clients = previews.find((p) => p.slug === "client-management");
  const invoices = previews.find((p) => p.slug === "invoicing");

  return (
    <div className="relative" dir={rtl ? "rtl" : "ltr"} ref={rootRef} onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)} onFocusCapture={() => setUserPaused(true)}>
      <div className={cn("overflow-hidden bg-white", !bare && "surface shadow-lift")}>
        {/* Window chrome */}
        <div className="flex items-center justify-between gap-3 border-b border-forest-900/8 bg-cream-100 px-4 py-2.5">
          <div className="flex items-center gap-3">
            <div className="flex gap-1.5" aria-hidden="true">
              <span className="h-2.5 w-2.5 rounded-full bg-ink-200" />
              <span className="h-2.5 w-2.5 rounded-full bg-ink-200" />
              <span className="h-2.5 w-2.5 rounded-full bg-ink-200" />
            </div>
            <Logo locale={locale} className="scale-[0.72] origin-start" />
          </div>
          <div className="hidden items-center gap-2 sm:flex">
            <div className="flex h-7 w-36 items-center gap-2 rounded-full bg-white px-3 text-[11px] text-ink-400 ring-1 ring-forest-900/8" aria-hidden="true">
              <Search className="h-3 w-3" />
              <span className="h-1.5 w-16 rounded bg-ink-100" />
            </div>
            <span className="relative flex h-7 w-7 items-center justify-center rounded-full bg-white ring-1 ring-forest-900/8" aria-hidden="true">
              <Bell className="h-3.5 w-3.5 text-ink-500" />
              <span className="absolute -end-0.5 -top-0.5 h-2 w-2 rounded-full bg-coral" />
            </span>
          </div>
        </div>

        <div className="grid md:grid-cols-[150px_1fr]">
          {/* Sidebar / tabs */}
          <div role="tablist" aria-label={t("dashboardNav")} className="flex gap-1 overflow-x-auto border-b border-forest-900/8 bg-cream-50 p-2 no-scrollbar md:flex-col md:border-b-0 md:border-e md:p-3">
            {data.nav.map((label, i) => {
              const key = tabKeys[i] ?? "overview";
              const selected = tab === key;
              return (
                <button
                  key={key}
                  role="tab"
                  id={`${id}-tab-${key}`}
                  aria-selected={selected}
                  aria-controls={`${id}-panel-${key}`}
                  tabIndex={selected ? 0 : -1}
                  onClick={() => selectTab(key)}
                  onKeyDown={(e) => {
                    const idx = tabKeys.indexOf(key);
                    // In RTL the horizontal arrows are mirrored.
                    const forward = e.key === "ArrowDown" || e.key === (rtl ? "ArrowLeft" : "ArrowRight");
                    const backward = e.key === "ArrowUp" || e.key === (rtl ? "ArrowRight" : "ArrowLeft");
                    if (forward) {
                      e.preventDefault();
                      selectTab(tabKeys[(idx + 1) % tabKeys.length]!);
                    } else if (backward) {
                      e.preventDefault();
                      selectTab(tabKeys[(idx - 1 + tabKeys.length) % tabKeys.length]!);
                    } else if (e.key === "Home") {
                      e.preventDefault();
                      selectTab(tabKeys[0]);
                    } else if (e.key === "End") {
                      e.preventDefault();
                      selectTab(tabKeys[tabKeys.length - 1]!);
                    }
                  }}
                  className={cn(
                    "relative shrink-0 overflow-hidden whitespace-nowrap rounded-lg px-3 py-1.5 text-start text-xs font-medium transition-colors",
                    selected ? "bg-mint-100 text-forest-700" : "text-ink-500 hover:bg-cream-200 hover:text-ink-900",
                  )}
                >
                  {label}
                  {selected && autoplay ? (
                    <span key={tab} className="absolute inset-x-0 bottom-0 h-0.5 origin-start animate-grow-x bg-forest-600" style={{ animationDuration: `${AUTOPLAY_MS}ms`, animationTimingFunction: "linear" }} aria-hidden="true" />
                  ) : null}
                </button>
              );
            })}
          </div>

          {/* Content */}
          <div className="min-h-[360px] p-4 sm:p-5">
            <div key={tab} className="animate-fade-up" style={{ animationDuration: "420ms" }}>
            <div role="tabpanel" id={`${id}-panel-overview`} aria-labelledby={`${id}-tab-overview`} hidden={tab !== "overview"}>
              <div className="flex items-end justify-between">
                <div>
                  <p className="text-sm font-semibold text-forest-900">{data.title}</p>
                  <p className="text-[11px] text-ink-500">{data.subtitle}</p>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-mint-100 px-2 py-0.5 text-[10px] font-semibold text-forest-700">
                  <span className="relative flex h-1.5 w-1.5">
                    <span className="absolute inline-flex h-full w-full animate-pulse-dot rounded-full bg-mint-500" />
                  </span>
                  {data.liveLabel}
                </span>
              </div>
              <div className="mt-3 grid grid-cols-2 gap-2 lg:grid-cols-4">
                {data.stats.map((s, i) => (
                  <div
                    key={s.label}
                    className={cn("rounded-xl bg-cream-100 p-3 ring-1 ring-forest-900/5", mounted && "animate-fade-up")}
                    style={{ animationDelay: `${i * 80}ms` }}
                  >
                    <p className="text-[10px] font-medium uppercase tracking-wide text-ink-400">{s.label}</p>
                    <p className="mt-1 text-lg font-bold text-forest-900 tabular-nums" dir="ltr">{s.value}</p>
                    {s.delta ? <p className="mt-0.5 text-[10px] text-forest-600">{s.delta}</p> : null}
                  </div>
                ))}
              </div>
              <div className="mt-3 grid gap-3 lg:grid-cols-[1.3fr_1fr]">
                <div className="rounded-xl ring-1 ring-forest-900/8 p-3">
                  <p className="text-[11px] font-semibold text-forest-900">{data.projectsTitle}</p>
                  <ul className="mt-2 space-y-2.5" role="list">
                    {data.projects.map((p, i) => (
                      <li key={p.name}>
                        <div className="flex items-center justify-between text-[11px]">
                          <span className="font-medium text-ink-900">
                            {p.name} <span className="text-ink-400">· {p.client}</span>
                          </span>
                          <span className="tabular-nums text-ink-500">{p.progress}%</span>
                        </div>
                        <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-cream-200">
                          <div
                            className={cn("h-full origin-start rounded-full bg-forest-600", mounted && "animate-grow-x")}
                            style={{ width: `${p.progress}%`, animationDelay: `${200 + i * 120}ms` }}
                          />
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="rounded-xl ring-1 ring-forest-900/8 p-3">
                  <p className="text-[11px] font-semibold text-forest-900">{data.activityTitle}</p>
                  <ul className="mt-2 space-y-1" role="list">
                    {data.activity.map((a, i) => (
                      <li
                        key={a.who + a.what}
                        className={cn(
                          "flex items-start gap-2 rounded-lg px-1.5 py-1 text-[11px] transition-colors duration-500",
                          highlight === i && mounted ? "bg-mint-50" : "bg-transparent",
                        )}
                      >
                        <span className={cn("mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full", toneDot[a.tone])} aria-hidden="true" />
                        <span className="min-w-0 flex-1 leading-snug">
                          <span className="font-semibold text-ink-900">{a.who}</span> <span className="text-ink-500">{a.what}</span>
                        </span>
                        <span className="shrink-0 text-[10px] text-ink-500">{a.when}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            <div role="tabpanel" id={`${id}-panel-clients`} aria-labelledby={`${id}-tab-clients`} hidden={tab !== "clients"}>
              <RowsPanel title={clients?.title ?? ""} rows={clients?.rows ?? []} />
            </div>
            <div role="tabpanel" id={`${id}-panel-projects`} aria-labelledby={`${id}-tab-projects`} hidden={tab !== "projects"}>
              <p className="text-sm font-semibold text-forest-900">{data.projectsTitle}</p>
              <ul className="mt-3 space-y-2" role="list">
                {data.projects.map((p) => (
                  <li key={p.name} className="rounded-xl bg-cream-100 p-3 ring-1 ring-forest-900/5">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-semibold text-ink-900">{p.name}</span>
                      <span className="text-ink-400">{p.due}</span>
                    </div>
                    <p className="text-[11px] text-ink-500">{p.client}</p>
                    <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-white">
                      <div className="h-full rounded-full bg-forest-600 transition-[width] duration-700" style={{ width: `${p.progress}%` }} />
                    </div>
                  </li>
                ))}
              </ul>
            </div>
            <div role="tabpanel" id={`${id}-panel-invoices`} aria-labelledby={`${id}-tab-invoices`} hidden={tab !== "invoices"}>
              <RowsPanel title={invoices?.title ?? ""} rows={invoices?.rows ?? []} />
            </div>
            <div role="tabpanel" id={`${id}-panel-calendar`} aria-labelledby={`${id}-tab-calendar`} hidden={tab !== "calendar"}>
              <p className="text-sm font-semibold text-forest-900">{data.appointmentsTitle}</p>
              <ul className="mt-3 space-y-2" role="list">
                {data.appointments.map((a) => (
                  <li key={a.title + a.time} className="flex items-center gap-3 rounded-xl bg-cream-100 p-3 ring-1 ring-forest-900/5">
                    <span className="w-16 shrink-0 rounded-lg bg-mint-100 px-2 py-1 text-center text-[11px] font-semibold text-forest-700 tabular-nums">{a.time}</span>
                    <span className="min-w-0">
                      <span className="block text-xs font-semibold text-ink-900">{a.title}</span>
                      <span className="block text-[11px] text-ink-500">{a.client}</span>
                    </span>
                  </li>
                ))}
              </ul>
            </div>
            </div>
          </div>
        </div>
      </div>
      {bare ? <p className="sr-only">{data.disclaimer}</p> : <p className="mt-3 text-center text-xs text-ink-400">{data.disclaimer}</p>}
    </div>
  );
}

function RowsPanel({ title, rows }: { title: string; rows: FeaturePreview["rows"] }) {
  return (
    <div>
      <p className="text-sm font-semibold text-forest-900">{title}</p>
      <ul className="mt-3 divide-y divide-forest-900/8 rounded-xl ring-1 ring-forest-900/8" role="list">
        {rows.map((r) => (
          <li key={r.primary} className="flex items-center justify-between gap-3 px-3 py-2.5">
            <span className="min-w-0">
              <span className="block truncate text-xs font-semibold text-ink-900">{r.primary}</span>
              <span className="block truncate text-[11px] text-ink-500">{r.secondary}</span>
            </span>
            <span className={cn("shrink-0 rounded-full px-2 py-0.5 text-[10px] font-semibold ring-1", toneClasses[r.tone ?? "mint"])}>{r.meta}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
