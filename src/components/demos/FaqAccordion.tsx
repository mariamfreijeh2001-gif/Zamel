import { Plus } from "lucide-react";
import type { Faq } from "@/content/types";
import { cn } from "@/lib/utils";

export function FaqAccordion({ items, className, nameGroup }: { items: Faq[]; className?: string; nameGroup?: string }) {
  return (
    <div className={cn("divide-y divide-forest-900/8 rounded-3xl bg-white ring-1 ring-forest-900/8", className)}>
      {items.map((item, i) => (
        <details key={item.question} className="group px-5 sm:px-6" name={nameGroup} open={i === 0 && !nameGroup ? undefined : undefined}>
          <summary className="flex cursor-pointer items-center justify-between gap-4 py-5 text-start text-base font-semibold text-forest-900 marker:content-none [&::-webkit-details-marker]:hidden">
            <span>{item.question}</span>
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-cream-200 text-forest-900 transition-transform group-open:rotate-45" aria-hidden="true">
              <Plus className="h-4 w-4" />
            </span>
          </summary>
          <div className="pb-5 text-ink-500 leading-relaxed">{item.answer}</div>
        </details>
      ))}
    </div>
  );
}
