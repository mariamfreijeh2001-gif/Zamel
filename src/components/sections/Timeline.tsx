import { cn } from "@/lib/utils";

export interface TimelineItem {
  time?: string;
  title: string;
  description: string;
}

export function Timeline({ items, className }: { items: TimelineItem[]; className?: string }) {
  return (
    <ol className={cn("relative space-y-0", className)} role="list">
      {items.map((item, i) => (
        <li key={item.title} className="reveal relative flex gap-5 pb-8 last:pb-0" style={{ transitionDelay: `${i * 60}ms` }}>
          {i < items.length - 1 ? <span className="absolute start-[19px] top-10 h-[calc(100%-1.5rem)] w-px bg-ink-100" aria-hidden="true" /> : null}
          <span className="relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-forest-900 text-xs font-bold text-cream-50 ring-4 ring-cream">
            {i + 1}
          </span>
          <div className="min-w-0 pt-1.5">
            {item.time ? <p className="text-xs font-semibold uppercase tracking-wide text-forest-600">{item.time}</p> : null}
            <h3 className="mt-0.5 text-base font-bold text-forest-900">{item.title}</h3>
            <p className="mt-1.5 text-sm leading-relaxed text-ink-500">{item.description}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}
