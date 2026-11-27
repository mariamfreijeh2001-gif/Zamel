"use client";

import { useEffect, useRef, useState } from "react";
import { Check, MessageSquare, Table2, BellRing, FileQuestion, HelpCircle } from "lucide-react";
import type { BeforeAfterDemo } from "@/content/types";
import type { AppLocale } from "@/i18n/routing";
import { cn } from "@/lib/utils";
import { Logo } from "@/components/ui/Logo";
import { useAutoplay } from "@/lib/useAutoplay";

const scattered = [
  { x: "4%", y: "8%", r: "-5deg" },
  { x: "52%", y: "5%", r: "4deg" },
  { x: "8%", y: "44%", r: "3deg" },
  { x: "50%", y: "40%", r: "-3deg" },
  { x: "26%", y: "74%", r: "4deg" },
];

const beforeIcons = [MessageSquare, Table2, BellRing, FileQuestion, HelpCircle];

export function BeforeAfter({ locale, data }: { locale: AppLocale; data: BeforeAfterDemo }) {
  const [after, setAfter] = useState(false);
  const [userPaused, setUserPaused] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const autoplay = useAutoplay(rootRef, userPaused);

  // Cycle between the scattered and organized states while the demo is on screen.
  useEffect(() => {
    if (!autoplay) return;
    const delay = after ? 4200 : 2600;
    const timer = window.setTimeout(() => setAfter((v) => !v), delay);
    return () => window.clearTimeout(timer);
  }, [autoplay, after]);

  return (
    <div className="reveal" ref={rootRef}>
      <div className="mx-auto mb-6 flex w-fit items-center gap-1 rounded-full bg-cream-200 p-1" role="group" aria-label={data.hint}>
        {[
          { key: false, label: data.beforeLabel },
          { key: true, label: data.afterLabel },
        ].map((opt) => (
          <button
            key={String(opt.key)}
            type="button"
            aria-pressed={after === opt.key}
            onClick={() => {
              setUserPaused(true);
              setAfter(opt.key);
            }}
            className={cn(
              "rounded-full px-4 py-2 text-sm font-semibold transition-all",
              after === opt.key ? "bg-forest-900 text-cream-50 shadow-soft" : "text-ink-500 hover:text-forest-900",
            )}
          >
            {opt.label}
          </button>
        ))}
      </div>

      <div className="relative mx-auto h-[380px] max-w-3xl sm:h-[400px]">
        {/* Background canvases */}
        <div
          className={cn(
            "absolute inset-0 rounded-3xl border-2 border-dashed border-ink-200 grid-bg transition-opacity duration-500",
            after ? "opacity-0" : "opacity-100",
          )}
          aria-hidden="true"
        />
        <div
          className={cn(
            "absolute inset-x-0 bottom-0 top-0 mx-auto max-w-md rounded-3xl bg-white shadow-lift ring-1 ring-forest-900/8 transition-all duration-700 ease-out",
            after ? "scale-100 opacity-100" : "scale-95 opacity-0",
          )}
          aria-hidden="true"
        >
          <div className="flex items-center justify-between border-b border-forest-900/8 px-5 py-3">
            <Logo locale={locale} className="scale-75 origin-start" />
            <span className="rounded-full bg-mint-100 px-2 py-0.5 text-[11px] font-semibold text-forest-700">{data.workspaceLabel}</span>
          </div>
        </div>

        {/* Chips */}
        <ul className="absolute inset-0" role="list" aria-live="polite">
          {data.before.map((label, i) => {
            const pos = scattered[i]!;
            const AfterIcon = Check;
            const BeforeIcon = beforeIcons[i] ?? HelpCircle;
            return (
              <li
                key={i}
                className="absolute w-[48%] max-w-[300px] transition-all duration-700 ease-out sm:w-[46%]"
                style={
                  after
                    ? // Physical `left` + translateX(-50%) centres the chip in both LTR and RTL.
                      { left: "50%", top: `${72 + i * 58}px`, transform: "translateX(-50%) rotate(0deg)", width: "min(84%, 360px)", maxWidth: "360px" }
                    : { insetInlineStart: pos.x, top: pos.y, transform: `rotate(${pos.r})` }
                }
              >
                <div
                  className={cn(
                    "flex items-center gap-3 rounded-xl px-3.5 py-3 text-[13px] font-medium leading-snug shadow-soft ring-1 transition-colors duration-500 sm:text-sm",
                    after ? "bg-mint-50 text-forest-900 ring-mint-300" : "bg-white text-ink-700 ring-ink-100",
                  )}
                >
                  <span className={cn("flex h-7 w-7 shrink-0 items-center justify-center rounded-lg", after ? "bg-mint-300 text-forest-900" : "bg-cream-200 text-ink-400")}>
                    {after ? <AfterIcon className="h-4 w-4" aria-hidden="true" /> : <BeforeIcon className="h-4 w-4" aria-hidden="true" />}
                  </span>
                  <span className="relative block min-w-0 flex-1">
                    <span className={cn("block transition-opacity duration-300", after ? "opacity-0 absolute inset-0" : "opacity-100")}>{label}</span>
                    <span className={cn("block transition-opacity duration-300", after ? "opacity-100" : "opacity-0 absolute inset-0")}>{data.after[i]}</span>
                  </span>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
      {/* Crawlable text version of both states */}
      <div className="sr-only">
        <p>{data.beforeLabel}</p>
        <ul>
          {data.before.map((b) => (
            <li key={b}>{b}</li>
          ))}
        </ul>
        <p>{data.afterLabel}</p>
        <ul>
          {data.after.map((a) => (
            <li key={a}>{a}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}
