import { Check } from "lucide-react";
import type { FeatureSlug, JourneyDemo } from "@/content/types";
import type { AppLocale } from "@/i18n/routing";
import { Logo } from "@/components/ui/Logo";

/** Sample document rendered for proposal, contract and invoice feature pages. */
export function DocumentPreview({ locale, slug, sample }: { locale: AppLocale; slug: FeatureSlug; sample: JourneyDemo["sample"] }) {
  const L = sample.labels;
  const kind = slug === "proposals" ? "proposal" : slug === "contracts" ? "agreement" : "invoice";
  const title = kind === "proposal" ? sample.proposalTitle : kind === "agreement" ? sample.agreementTitle : sample.invoiceNumber;
  const badge = kind === "proposal" ? L.viewed : kind === "agreement" ? L.active : L.due;
  return (
    <div className="reveal mx-auto max-w-2xl rounded-3xl bg-white p-6 shadow-lift ring-1 ring-forest-900/8 sm:p-10">
      <div className="flex items-start justify-between gap-4 border-b border-forest-900/8 pb-5">
        <div>
          <Logo locale={locale} />
          <p className="mt-2 text-xs text-ink-400">{sample.clientCompany}</p>
        </div>
        <div className="text-end">
          <p className="text-[10px] font-semibold uppercase tracking-wide text-ink-400">{kind === "proposal" ? L.proposal : kind === "agreement" ? L.agreement : L.invoice}</p>
          <p className="mt-1 text-sm font-bold text-forest-900" dir={kind === "invoice" ? "ltr" : undefined}>
            {title}
          </p>
          <span className="mt-2 inline-block rounded-full bg-mint-100 px-2.5 py-1 text-[11px] font-semibold text-forest-700">{badge}</span>
        </div>
      </div>
      {kind === "agreement" ? (
        <ul className="mt-6 space-y-3" role="list">
          {sample.agreementPoints.map((p) => (
            <li key={p} className="flex items-start gap-3 text-sm text-ink-700">
              <Check className="mt-0.5 h-4 w-4 shrink-0 text-forest-600" aria-hidden="true" />
              {p}
            </li>
          ))}
        </ul>
      ) : (
        <ul className="mt-6 divide-y divide-forest-900/8" role="list">
          {sample.lineItems.map((item) => (
            <li key={item.label} className="flex items-center justify-between py-3 text-sm">
              <span className="text-ink-700">{item.label}</span>
              <span className="font-semibold tabular-nums text-ink-900" dir="ltr">
                {item.amount}
              </span>
            </li>
          ))}
          <li className="flex items-center justify-between py-3 text-base">
            <span className="font-bold text-forest-900">{sample.totalLabel}</span>
            <span className="font-bold tabular-nums text-forest-900" dir="ltr">
              {sample.total}
            </span>
          </li>
        </ul>
      )}
      <div className="mt-6 flex flex-wrap items-center gap-2 border-t border-forest-900/8 pt-5 text-xs text-ink-400">
        <span>{L.portal}</span>
        {kind === "invoice" ? (
          <span>
            · {sample.invoiceDueLabel}: {sample.invoiceDue}
          </span>
        ) : null}
      </div>
    </div>
  );
}
