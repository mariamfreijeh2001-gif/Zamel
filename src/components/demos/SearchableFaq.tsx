"use client";

import { useId, useMemo, useState } from "react";
import { Plus, Search } from "lucide-react";
import type { Faq } from "@/content/types";

interface Props {
  groups: { title: string; items: Faq[] }[];
  searchLabel: string;
  searchPlaceholder: string;
  noResults: string;
}

export function SearchableFaq({ groups, searchLabel, searchPlaceholder, noResults }: Props) {
  const [query, setQuery] = useState("");
  const id = useId();
  const q = query.trim().toLowerCase();
  const filtered = useMemo(
    () =>
      groups
        .map((g) => ({ ...g, items: q ? g.items.filter((i) => `${i.question} ${i.answer}`.toLowerCase().includes(q)) : g.items }))
        .filter((g) => g.items.length > 0),
    [groups, q],
  );
  const count = filtered.reduce((n, g) => n + g.items.length, 0);

  return (
    <div>
      <div className="relative mx-auto mb-10 max-w-xl">
        <label htmlFor={`${id}-q`} className="sr-only">
          {searchLabel}
        </label>
        <Search className="pointer-events-none absolute start-4 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-400" aria-hidden="true" />
        <input
          id={`${id}-q`}
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={searchPlaceholder}
          className="w-full rounded-full border border-ink-100 bg-white py-3 pe-4 ps-11 text-sm text-ink-900 shadow-soft placeholder:text-ink-400 focus:border-forest-600 focus:outline-none focus:ring-2 focus:ring-forest-600/30"
        />
      </div>
      <p className="sr-only" aria-live="polite">
        {count}
      </p>
      {filtered.length === 0 ? (
        <p className="rounded-3xl bg-white p-8 text-center text-ink-500 ring-1 ring-forest-900/8">{noResults}</p>
      ) : (
        <div className="space-y-12">
          {filtered.map((group) => (
            <div key={group.title}>
              <h2 className="mb-5 text-display-sm font-bold">{group.title}</h2>
              <div className="divide-y divide-forest-900/8 rounded-3xl bg-white ring-1 ring-forest-900/8">
                {group.items.map((item) => (
                  <details key={item.question} className="group px-5 sm:px-6" open={q ? true : undefined}>
                    <summary className="flex cursor-pointer items-center justify-between gap-4 py-5 text-start text-base font-semibold text-forest-900 [&::-webkit-details-marker]:hidden">
                      <span>{item.question}</span>
                      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-cream-200 text-forest-900 transition-transform group-open:rotate-45" aria-hidden="true">
                        <Plus className="h-4 w-4" />
                      </span>
                    </summary>
                    <div className="pb-5 leading-relaxed text-ink-500">{item.answer}</div>
                  </details>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
