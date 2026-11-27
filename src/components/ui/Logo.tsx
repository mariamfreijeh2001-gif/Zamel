import type { AppLocale } from "@/i18n/routing";
import { cn } from "@/lib/utils";

export function Logo({ locale, className, light = false }: { locale: AppLocale; className?: string; light?: boolean }) {
  return (
    <span className={cn("inline-flex items-baseline gap-1.5 select-none", light ? "text-cream-50" : "text-forest-900", className)}>
      {locale === "ar" ? (
        <>
          <span className="font-ar text-[1.55rem] font-bold leading-none">زميل</span>
          <span className={cn("inline-block h-[0.42em] w-[0.42em] translate-y-[-0.05em] rounded-full", light ? "bg-mint-300" : "bg-mint-500")} aria-hidden="true" />
        </>
      ) : (
        <>
          <span className="font-en text-[1.45rem] font-extrabold leading-none tracking-tight">zameel</span>
          <span className={cn("inline-block h-[0.42em] w-[0.42em] translate-y-[-0.05em] rounded-full", light ? "bg-mint-300" : "bg-mint-500")} aria-hidden="true" />
        </>
      )}
    </span>
  );
}
