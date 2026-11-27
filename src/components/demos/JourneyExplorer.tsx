"use client";

import { useId, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Check, CheckCircle2, Mail, Send } from "lucide-react";
import { useTranslations } from "next-intl";
import type { JourneyDemo, JourneyStage } from "@/content/types";
import { isRtl, type AppLocale } from "@/i18n/routing";
import { cn } from "@/lib/utils";
import { Logo } from "@/components/ui/Logo";

export function JourneyExplorer({ locale, data, headingLevel = "h3" }: { locale: AppLocale; data: JourneyDemo; headingLevel?: "h2" | "h3" }) {
  const [active, setActive] = useState(0);
  const id = useId();
  const t = useTranslations("ui");
  const touchX = useRef<number | null>(null);
  const total = data.stages.length;
  const rtl = isRtl(locale);

  const go = (index: number, focus = false) => {
    const next = (index + total) % total;
    setActive(next);
    if (focus) document.getElementById(`${id}-tab-${next}`)?.focus();
  };

  return (
    <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.25fr)] lg:gap-12">
      <div>
        <div role="tablist" aria-label={t("journeyStages")} className="relative flex flex-wrap gap-2 lg:block lg:space-y-1">
          {data.stages.map((stage, i) => {
            const selected = i === active;
            const done = i < active;
            return (
              <div key={stage.id} className="lg:relative">
                {i < total - 1 ? <span className="absolute start-[19px] top-10 hidden h-[calc(100%-1.25rem)] w-px bg-ink-100 lg:block" aria-hidden="true" /> : null}
                <button
                  id={`${id}-tab-${i}`}
                  role="tab"
                  aria-selected={selected}
                  aria-controls={`${id}-panel-${i}`}
                  tabIndex={selected ? 0 : -1}
                  onClick={() => go(i)}
                  onKeyDown={(e) => {
                    // In RTL the horizontal arrows are mirrored.
                    const forward = e.key === "ArrowDown" || e.key === (rtl ? "ArrowLeft" : "ArrowRight");
                    const backward = e.key === "ArrowUp" || e.key === (rtl ? "ArrowRight" : "ArrowLeft");
                    if (forward) {
                      e.preventDefault();
                      go(i + 1, true);
                    } else if (backward) {
                      e.preventDefault();
                      go(i - 1, true);
                    } else if (e.key === "Home") {
                      e.preventDefault();
                      go(0, true);
                    } else if (e.key === "End") {
                      e.preventDefault();
                      go(total - 1, true);
                    }
                  }}
                  className={cn(
                    "relative flex items-center gap-3 rounded-full py-1.5 pe-4 ps-1.5 text-start transition-all lg:w-full lg:rounded-2xl lg:py-2.5 lg:pe-3",
                    selected ? "bg-white shadow-soft ring-1 ring-forest-900/8" : "hover:bg-white/60",
                  )}
                >
                  <span
                    className={cn(
                      "flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-xs font-bold transition-colors",
                      selected ? "bg-forest-900 text-cream-50" : done ? "bg-mint-300 text-forest-900" : "bg-cream-200 text-ink-500",
                    )}
                  >
                    {done ? <Check className="h-4 w-4" aria-hidden="true" /> : i + 1}
                  </span>
                  <span className="min-w-0">
                    <span className={cn("block text-sm font-semibold", selected ? "text-forest-900" : "text-ink-700")}>{stage.label}</span>
                    <span className={cn("hidden text-xs text-ink-400 lg:block", !selected && "lg:hidden")}>{stage.title}</span>
                  </span>
                </button>
              </div>
            );
          })}
        </div>

        <div className="mt-6 hidden lg:block">
          <StageText stage={data.stages[active]!} as={headingLevel} />
        </div>
      </div>

      <div
        onTouchStart={(e) => {
          touchX.current = e.touches[0]?.clientX ?? null;
        }}
        onTouchEnd={(e) => {
          if (touchX.current === null) return;
          const dx = (e.changedTouches[0]?.clientX ?? touchX.current) - touchX.current;
          touchX.current = null;
          if (Math.abs(dx) < 48) return;
          const forward = rtl ? dx > 0 : dx < 0;
          go(active + (forward ? 1 : -1));
        }}
      >
        <div className="lg:hidden mb-4">
          <StageText stage={data.stages[active]!} as={headingLevel} />
        </div>
        {data.stages.map((stage, i) => (
          <div key={stage.id} id={`${id}-panel-${i}`} role="tabpanel" aria-labelledby={`${id}-tab-${i}`} hidden={i !== active} className={cn(i === active && "animate-fade-up")}>
            <StagePreview locale={locale} stage={stage} sample={data.sample} />
          </div>
        ))}
        <div className="mt-4 flex items-center justify-between gap-3">
          <p className="text-xs text-ink-400">{data.disclaimer}</p>
          <div className="flex items-center gap-2">
            <span className="text-xs text-ink-400 tabular-nums">{t("stageOf", { current: active + 1, total })}</span>
            <button type="button" onClick={() => go(active - 1)} className="btn-secondary px-3 py-2" aria-label={data.previous}>
              <ArrowLeft className="h-4 w-4 flip-rtl" aria-hidden="true" />
            </button>
            <button type="button" onClick={() => go(active + 1)} className="btn-primary px-4 py-2">
              {data.next}
              <ArrowRight className="h-4 w-4 flip-rtl" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function StageText({ stage, as: Tag = "h3" }: { stage: JourneyStage; as?: "h2" | "h3" }) {
  return (
    <div aria-live="polite">
      <Tag className="text-display-sm font-bold">{stage.title}</Tag>
      <p className="mt-2 text-ink-500 leading-relaxed">{stage.description}</p>
    </div>
  );
}

function Window({ locale, title, children, badge }: { locale: AppLocale; title: string; children: React.ReactNode; badge?: React.ReactNode }) {
  return (
    <div className="surface overflow-hidden bg-white shadow-lift">
      <div className="flex items-center justify-between gap-3 border-b border-forest-900/8 bg-cream-100 px-4 py-2.5">
        <div className="flex items-center gap-3">
          <Logo locale={locale} className="scale-75 origin-start" />
          <span className="text-xs font-medium text-ink-500">{title}</span>
        </div>
        {badge}
      </div>
      <div className="p-5 sm:p-6">{children}</div>
    </div>
  );
}

function Badge({ tone, children }: { tone: "mint" | "amber" | "sky" | "ink"; children: React.ReactNode }) {
  const tones = {
    mint: "bg-mint-100 text-forest-700",
    amber: "bg-amber-100 text-amber-600",
    sky: "bg-sky-100 text-sky-600",
    ink: "bg-cream-200 text-ink-500",
  };
  return <span className={cn("inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-semibold", tones[tone])}>{children}</span>;
}

function Field({ label, value, dirLtr = false }: { label: string; value: string; dirLtr?: boolean }) {
  return (
    <div className="rounded-xl bg-cream-100 px-3.5 py-2.5">
      <p className="text-[10px] font-medium uppercase tracking-wide text-ink-400">{label}</p>
      <p className="mt-0.5 text-sm font-semibold text-ink-900" dir={dirLtr ? "ltr" : undefined}>
        {value}
      </p>
    </div>
  );
}

function FakeButton({ children, primary = false }: { children: React.ReactNode; primary?: boolean }) {
  return (
    <span className={cn("inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-semibold", primary ? "bg-forest-900 text-cream-50" : "bg-cream-200 text-forest-900")} aria-hidden="true">
      {children}
    </span>
  );
}

function StagePreview({ locale, stage, sample }: { locale: AppLocale; stage: JourneyStage; sample: JourneyDemo["sample"] }) {
  const L = sample.labels;
  switch (stage.preview) {
    case "inquiry":
      return (
        <Window locale={locale} title={L.newInquiry ?? ""} badge={<Badge tone="sky">{L.newInquiry}</Badge>}>
          <div className="flex items-start gap-3">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-sky-100 text-sky-600">
              <Mail className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <p className="text-base font-bold text-forest-900">{sample.clientCompany}</p>
              <p className="text-sm text-ink-500">{sample.clientName}</p>
            </div>
          </div>
          <div className="mt-4 grid gap-2 sm:grid-cols-2">
            <Field label={L.service ?? ""} value={sample.service} />
            <Field label={L.source ?? ""} value={sample.source} />
            <Field label={L.email ?? ""} value={sample.email} dirLtr />
            <Field label={sample.budgetLabel} value={sample.budget} />
          </div>
          <div className="mt-4 flex gap-2">
            <FakeButton primary>{L.convert}</FakeButton>
          </div>
        </Window>
      );
    case "client":
      return (
        <Window locale={locale} title={L.clientRecord ?? ""} badge={<Badge tone="mint">{L.activeClient}</Badge>}>
          <div className="flex items-center gap-3">
            <span className="flex h-11 w-11 items-center justify-center rounded-full bg-forest-900 text-sm font-bold text-cream-50">{sample.clientCompany.slice(0, 1)}</span>
            <div>
              <p className="text-base font-bold text-forest-900">{sample.clientCompany}</p>
              <p className="text-sm text-ink-500">
                {sample.clientName} · {sample.email}
              </p>
            </div>
          </div>
          <div className="mt-4 grid gap-2 sm:grid-cols-3">
            <Field label={L.stage ?? ""} value={L.activeClient ?? ""} />
            <Field label={L.service ?? ""} value={sample.service} />
            <Field label={L.source ?? ""} value={sample.source} />
          </div>
          <p className="mt-4 text-[10px] font-medium uppercase tracking-wide text-ink-400">{L.history}</p>
          <ul className="mt-1.5 space-y-1.5 text-sm" role="list">
            <li className="flex items-center gap-2 text-ink-700">
              <span className="h-1.5 w-1.5 rounded-full bg-sky" aria-hidden="true" /> {L.newInquiry} · {sample.service}
            </li>
            <li className="flex items-center gap-2 text-ink-700">
              <span className="h-1.5 w-1.5 rounded-full bg-mint-500" aria-hidden="true" /> {L.lead} → {L.activeClient}
            </li>
          </ul>
        </Window>
      );
    case "proposal":
      return (
        <Window locale={locale} title={L.proposal ?? ""} badge={<Badge tone="sky">{L.viewed}</Badge>}>
          <p className="text-[10px] font-medium uppercase tracking-wide text-ink-400">{L.proposal}</p>
          <p className="mt-1 text-base font-bold text-forest-900">{sample.proposalTitle}</p>
          <p className="text-sm text-ink-500">{sample.clientCompany}</p>
          <ul className="mt-4 divide-y divide-forest-900/8 rounded-xl ring-1 ring-forest-900/8" role="list">
            {sample.lineItems.map((item) => (
              <li key={item.label} className="flex items-center justify-between px-3.5 py-2.5 text-sm">
                <span className="text-ink-700">{item.label}</span>
                <span className="font-semibold tabular-nums text-ink-900" dir="ltr">{item.amount}</span>
              </li>
            ))}
            <li className="flex items-center justify-between bg-cream-100 px-3.5 py-2.5 text-sm">
              <span className="font-semibold text-forest-900">{sample.totalLabel}</span>
              <span className="font-bold tabular-nums text-forest-900" dir="ltr">{sample.total}</span>
            </li>
          </ul>
          <div className="mt-4 flex flex-wrap gap-2">
            <FakeButton primary>
              <Send className="h-3.5 w-3.5 flip-rtl" /> {L.share}
            </FakeButton>
            <Badge tone="ink">{L.sent}</Badge>
            <Badge tone="sky">{L.viewed}</Badge>
          </div>
        </Window>
      );
    case "agreement":
      return (
        <Window locale={locale} title={L.agreement ?? ""} badge={<Badge tone="mint">{L.active}</Badge>}>
          <p className="text-base font-bold text-forest-900">{sample.agreementTitle}</p>
          <p className="text-sm text-ink-500">{sample.clientCompany}</p>
          <ul className="mt-4 space-y-2" role="list">
            {sample.agreementPoints.map((p) => (
              <li key={p} className="flex items-start gap-2.5 rounded-xl bg-cream-100 px-3.5 py-2.5 text-sm text-ink-700">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-forest-600" aria-hidden="true" />
                {p}
              </li>
            ))}
          </ul>
          <div className="mt-4 flex items-center gap-2 text-xs text-ink-500">
            <Badge tone="mint">{L.accepted}</Badge>
            <span>{L.portal}</span>
          </div>
        </Window>
      );
    case "project": {
      const done = sample.tasks.filter((t) => t.done).length;
      const pct = Math.round((done / sample.tasks.length) * 100);
      return (
        <Window locale={locale} title={L.project ?? ""} badge={<Badge tone="sky">{pct}%</Badge>}>
          <p className="text-base font-bold text-forest-900">{sample.proposalTitle}</p>
          <p className="text-sm text-ink-500">{sample.clientCompany}</p>
          <div className="mt-4">
            <div className="flex items-center justify-between text-xs text-ink-500">
              <span>{L.progress}</span>
              <span className="tabular-nums">
                {done}/{sample.tasks.length}
              </span>
            </div>
            <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-cream-200">
              <div className="h-full origin-start animate-grow-x rounded-full bg-forest-600" style={{ width: `${pct}%` }} />
            </div>
          </div>
          <p className="mt-4 text-[10px] font-medium uppercase tracking-wide text-ink-400">{L.tasks}</p>
          <ul className="mt-1.5 space-y-1.5" role="list">
            {sample.tasks.map((task) => (
              <li key={task.title} className="flex items-center gap-2.5 rounded-xl bg-cream-100 px-3.5 py-2.5 text-sm">
                <span className={cn("flex h-5 w-5 items-center justify-center rounded-md ring-1", task.done ? "bg-forest-900 text-cream-50 ring-forest-900" : "bg-white ring-ink-200")} aria-hidden="true">
                  {task.done ? <Check className="h-3.5 w-3.5" /> : null}
                </span>
                <span className={cn(task.done ? "text-ink-400 line-through" : "text-ink-900")}>{task.title}</span>
              </li>
            ))}
          </ul>
        </Window>
      );
    }
    case "invoice":
      return (
        <Window locale={locale} title={L.invoice ?? ""} badge={<Badge tone="amber">{L.due}</Badge>}>
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-[10px] font-medium uppercase tracking-wide text-ink-400">{L.invoice}</p>
              <p className="mt-1 text-base font-bold text-forest-900" dir="ltr">{sample.invoiceNumber}</p>
              <p className="text-sm text-ink-500">{sample.clientCompany}</p>
            </div>
            <div className="text-end">
              <p className="text-[10px] font-medium uppercase tracking-wide text-ink-400">{sample.invoiceDueLabel}</p>
              <p className="mt-1 text-sm font-semibold text-ink-900">{sample.invoiceDue}</p>
            </div>
          </div>
          <ul className="mt-4 divide-y divide-forest-900/8 rounded-xl ring-1 ring-forest-900/8" role="list">
            <li className="flex items-center justify-between px-3.5 py-2.5 text-sm">
              <span className="text-ink-700">
                {sample.proposalTitle} · {L.deposit}
              </span>
              <span className="font-semibold tabular-nums text-ink-900" dir="ltr">{sample.total}</span>
            </li>
            <li className="flex items-center justify-between bg-cream-100 px-3.5 py-2.5 text-sm">
              <span className="font-semibold text-forest-900">{L.amount}</span>
              <span className="font-bold tabular-nums text-forest-900" dir="ltr">{sample.total}</span>
            </li>
          </ul>
          <div className="mt-4 flex flex-wrap items-center gap-2">
            <FakeButton primary>
              <Send className="h-3.5 w-3.5 flip-rtl" /> {L.share}
            </FakeButton>
            <Badge tone="ink">{L.sent}</Badge>
            <Badge tone="amber">{L.due}</Badge>
            <Badge tone="mint">{L.paid}</Badge>
          </div>
        </Window>
      );
    case "complete":
      return (
        <Window locale={locale} title={sample.completeTitle} badge={<Badge tone="mint">{L.paid}</Badge>}>
          <div className="flex flex-col items-center py-4 text-center">
            <span className="flex h-16 w-16 items-center justify-center rounded-full bg-mint-100 text-forest-700">
              <CheckCircle2 className="h-8 w-8" aria-hidden="true" />
            </span>
            <p className="mt-4 text-lg font-bold text-forest-900">{sample.completeTitle}</p>
            <p className="mt-1 max-w-sm text-sm text-ink-500">{sample.completeText}</p>
          </div>
          <ul className="mt-2 grid gap-1.5 sm:grid-cols-2" role="list">
            {[L.newInquiry, L.clientRecord, L.proposal, L.agreement, L.project, L.invoice].map((item) => (
              <li key={item} className="flex items-center gap-2 rounded-lg bg-cream-100 px-3 py-2 text-xs text-ink-700">
                <Check className="h-3.5 w-3.5 text-forest-600" aria-hidden="true" />
                {item}
              </li>
            ))}
          </ul>
        </Window>
      );
    default:
      return null;
  }
}
