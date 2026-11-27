import { Check, X } from "lucide-react";

export function BeforeAfterList({ heading, description, rows, beforeLabel, afterLabel }: { heading: string; description: string; rows: { before: string; after: string }[]; beforeLabel: string; afterLabel: string }) {
  return (
    <div>
      <div className="reveal mx-auto max-w-2xl text-center">
        <h2 className="text-display-md font-bold">{heading}</h2>
        <p className="mt-4 text-ink-500">{description}</p>
      </div>
      <div className="mt-10 grid gap-5 lg:grid-cols-2">
        <div className="reveal rounded-3xl bg-white p-6 ring-1 ring-forest-900/8 sm:p-8">
          <p className="text-xs font-semibold uppercase tracking-wide text-ink-400">{beforeLabel}</p>
          <ul className="mt-4 space-y-3" role="list">
            {rows.map((r) => (
              <li key={r.before} className="flex items-start gap-3 text-sm text-ink-700">
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-coral-100 text-coral-600">
                  <X className="h-3 w-3" aria-hidden="true" />
                </span>
                {r.before}
              </li>
            ))}
          </ul>
        </div>
        <div className="reveal rounded-3xl bg-forest-900 p-6 text-cream-50 ring-1 ring-forest-900 sm:p-8" style={{ transitionDelay: "80ms" }}>
          <p className="text-xs font-semibold uppercase tracking-wide text-mint-300">{afterLabel}</p>
          <ul className="mt-4 space-y-3" role="list">
            {rows.map((r) => (
              <li key={r.after} className="flex items-start gap-3 text-sm text-cream-100">
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-mint-300 text-forest-900">
                  <Check className="h-3 w-3" aria-hidden="true" />
                </span>
                {r.after}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
