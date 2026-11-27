"use client";

import { useId, useMemo, useState } from "react";
import { Search } from "lucide-react";
import type { HelpContent } from "@/content/types";
import { slugify } from "@/lib/slug";
import { Icon } from "@/components/ui/Icon";

export function HelpSearch({ data }: { data: HelpContent }) {
  const [query, setQuery] = useState("");
  const id = useId();
  const q = query.trim().toLowerCase();
  const categories = useMemo(
    () =>
      data.categories
        .map((c) => ({ ...c, articles: q ? c.articles.filter((a) => `${a.title} ${a.body}`.toLowerCase().includes(q)) : c.articles }))
        .filter((c) => c.articles.length > 0),
    [data.categories, q],
  );

  return (
    <div>
      <div className="relative mx-auto mb-8 max-w-xl">
        <label htmlFor={`${id}-q`} className="sr-only">
          {data.searchLabel}
        </label>
        <Search className="pointer-events-none absolute start-4 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-400" aria-hidden="true" />
        <input
          id={`${id}-q`}
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={data.searchPlaceholder}
          className="w-full rounded-full border border-ink-100 bg-white py-3 pe-4 ps-11 text-sm text-ink-900 shadow-soft placeholder:text-ink-400 focus:border-forest-600 focus:outline-none focus:ring-2 focus:ring-forest-600/30"
        />
      </div>
      {!q ? (
        <nav aria-label={data.eyebrow} className="mb-10 flex flex-wrap justify-center gap-2">
          {data.categories.map((cat) => (
            <a key={cat.title} href={`#${slugify(cat.title)}`} className="rounded-full bg-white px-4 py-2 text-sm font-medium text-forest-900 ring-1 ring-forest-900/8 hover:bg-mint-50">
              {cat.title}
            </a>
          ))}
        </nav>
      ) : null}
      {categories.length === 0 ? (
        <p className="rounded-3xl bg-white p-8 text-center text-ink-500 ring-1 ring-forest-900/8">{data.noResults}</p>
      ) : (
        <div className="grid gap-6 lg:grid-cols-2">
          {categories.map((cat) => (
            <section key={cat.title} id={slugify(cat.title)} aria-labelledby={`${slugify(cat.title)}-h`} className="scroll-mt-24 rounded-3xl bg-white p-6 ring-1 ring-forest-900/8 sm:p-8">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-mint-100 text-forest-700">
                  <Icon name={cat.icon} className="h-5 w-5" />
                </span>
                <div>
                  <h2 id={`${slugify(cat.title)}-h`} className="text-lg font-bold text-forest-900">
                    {cat.title}
                  </h2>
                  <p className="text-sm text-ink-500">{cat.description}</p>
                </div>
              </div>
              <div className="mt-5 divide-y divide-forest-900/8">
                {cat.articles.map((a) => (
                  <details key={a.title} className="group py-3" open={q ? true : undefined}>
                    <summary className="flex cursor-pointer items-center justify-between gap-3 text-sm font-semibold text-forest-900 [&::-webkit-details-marker]:hidden">
                      {a.title}
                      <span className="text-ink-300 transition-transform group-open:rotate-45" aria-hidden="true">
                        +
                      </span>
                    </summary>
                    <p className="mt-2 text-sm leading-relaxed text-ink-500">{a.body}</p>
                  </details>
                ))}
              </div>
            </section>
          ))}
        </div>
      )}
    </div>
  );
}
