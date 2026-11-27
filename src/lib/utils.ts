export function cn(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(" ");
}

export const toneClasses = {
  mint: "bg-mint-100 text-forest-700 ring-mint-300",
  amber: "bg-amber-100 text-amber-600 ring-amber/40",
  sky: "bg-sky-100 text-sky-600 ring-sky/40",
  coral: "bg-coral-100 text-coral-600 ring-coral/40",
} as const;

export const toneDot = {
  mint: "bg-mint-500",
  amber: "bg-amber",
  sky: "bg-sky",
  coral: "bg-coral",
} as const;

export function formatDate(date: string, locale: string): string {
  try {
    return new Intl.DateTimeFormat(locale === "ar" ? "ar-QA" : "en-GB", {
      year: "numeric",
      month: "long",
      day: "numeric",
    }).format(new Date(date));
  } catch {
    return date;
  }
}
