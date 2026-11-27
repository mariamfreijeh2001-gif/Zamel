import type { Solution } from "@/content/types";
import { Logo } from "@/components/ui/Logo";
import type { AppLocale } from "@/i18n/routing";

export function SnapshotStats({ locale, data }: { locale: AppLocale; data: Solution["snapshot"] }) {
  return (
    <div className="reveal surface overflow-hidden bg-white shadow-lift">
      <div className="flex items-center justify-between border-b border-forest-900/8 bg-cream-100 px-4 py-2.5">
        <Logo locale={locale} className="scale-75 origin-start" />
        <span className="text-xs font-medium text-ink-500">{data.heading}</span>
      </div>
      <div className="grid gap-3 p-4 sm:grid-cols-3 sm:p-5">
        {data.stats.map((s) => (
          <div key={s.label} className="rounded-xl bg-cream-100 p-4 ring-1 ring-forest-900/5">
            <p className="text-[10px] font-medium uppercase tracking-wide text-ink-400">{s.label}</p>
            <p className="mt-1 text-xl font-bold text-forest-900 tabular-nums" dir="ltr">
              {s.value}
            </p>
            {s.hint ? <p className="mt-0.5 text-[11px] text-forest-600">{s.hint}</p> : null}
          </div>
        ))}
      </div>
      <p className="px-4 pb-4 text-center text-[11px] text-ink-400">{data.note}</p>
    </div>
  );
}
