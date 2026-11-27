import { Check, Minus } from "lucide-react";
import type { PricingContent } from "@/content/types";
import { cn } from "@/lib/utils";

export function ComparisonTable({ data, tiers }: { data: PricingContent["comparison"]; tiers: PricingContent["tiers"] }) {
  return (
    <div className="reveal">
      <div className="mx-auto max-w-2xl text-center">
        <h2 className="text-display-md font-bold">{data.heading}</h2>
        <p className="mt-4 text-ink-500">{data.description}</p>
      </div>
      <div className="mt-10 overflow-x-auto rounded-3xl bg-white ring-1 ring-forest-900/8">
        <table className="w-full min-w-[640px] border-collapse text-sm">
          <thead>
            <tr className="border-b border-forest-900/8">
              <th scope="col" className="px-5 py-4 text-start text-xs font-semibold uppercase tracking-wide text-ink-400">
                {data.featureColumn}
              </th>
              {tiers.map((t) => (
                <th key={t.id} scope="col" className={cn("px-5 py-4 text-center text-base font-bold", t.featured ? "text-forest-900" : "text-ink-700")}>
                  {t.name}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {data.rows.map((row, i) => (
              <tr key={row.label} className={cn("border-b border-forest-900/8 last:border-b-0", i % 2 === 1 && "bg-cream-50")}>
                <th scope="row" className="px-5 py-3.5 text-start font-medium text-ink-900">
                  {row.label}
                </th>
                {row.values.map((value, vi) => (
                  <td key={vi} className="px-5 py-3.5 text-center">
                    {value === true ? (
                      <Check className="mx-auto h-4.5 w-4.5 h-[18px] w-[18px] text-forest-600" aria-label="✓" />
                    ) : value === false ? (
                      <Minus className="mx-auto h-4 w-4 text-ink-200" aria-label="–" />
                    ) : (
                      <span className="text-ink-700">{value}</span>
                    )}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-4 text-center text-xs text-ink-400">{data.note}</p>
    </div>
  );
}
