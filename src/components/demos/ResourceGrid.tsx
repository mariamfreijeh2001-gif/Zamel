"use client";

import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils";

export interface ArticleCard {
  slug: string;
  title: string;
  description: string;
  category: string;
  readingTime: number;
}

interface Props {
  articles: ArticleCard[];
  categories: Record<string, string>;
  allLabel: string;
  filterLabel: string;
  readMore: string;
  minutesRead: string;
}

export function ResourceGrid({ articles, categories, allLabel, filterLabel, readMore, minutesRead }: Props) {
  const [active, setActive] = useState<string>("all");
  const used = Object.keys(categories).filter((c) => articles.some((a) => a.category === c));
  const visible = active === "all" ? articles : articles.filter((a) => a.category === active);

  return (
    <div>
      <div className="mb-8 flex flex-wrap items-center justify-center gap-2" role="group" aria-label={filterLabel}>
        {[["all", allLabel], ...used.map((c) => [c, categories[c] ?? c])].map(([key, label]) => (
          <button
            key={key}
            type="button"
            aria-pressed={active === key}
            onClick={() => setActive(key!)}
            className={cn(
              "rounded-full px-4 py-2 text-sm font-medium ring-1 transition-colors",
              active === key ? "bg-forest-900 text-cream-50 ring-forest-900" : "bg-white text-forest-900 ring-forest-900/8 hover:bg-mint-50",
            )}
          >
            {label}
          </button>
        ))}
      </div>
      <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3" role="list">
        {visible.map((a) => (
          <li key={a.slug} className="animate-fade-up">
            <Link href={`/resources/${a.slug}`} className="group flex h-full flex-col rounded-3xl bg-white p-6 ring-1 ring-forest-900/8 transition-all hover:-translate-y-0.5 hover:shadow-lift">
              <p className="text-xs font-semibold uppercase tracking-wide text-forest-600">{categories[a.category] ?? a.category}</p>
              <h2 className="mt-3 text-lg font-bold leading-snug text-forest-900">{a.title}</h2>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-ink-500">{a.description}</p>
              <p className="mt-5 flex items-center justify-between text-xs text-ink-400">
                <span>
                  {a.readingTime} {minutesRead}
                </span>
                <span className="inline-flex items-center gap-1 font-semibold text-forest-900">
                  {readMore}
                  <ArrowRight className="h-3.5 w-3.5 flip-rtl transition-transform group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5" aria-hidden="true" />
                </span>
              </p>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
