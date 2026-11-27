import type { AppLocale } from "@/i18n/routing";
import type { Feature, FeatureSlug, LocaleContent, Solution, SolutionSlug } from "./types";
import en from "./en";
import ar from "./ar";

const content: Record<AppLocale, LocaleContent> = { en, ar };

export function getContent(locale: AppLocale): LocaleContent {
  return content[locale];
}

export const featureSlugs: FeatureSlug[] = en.features.map((f) => f.slug);
export const solutionSlugs: SolutionSlug[] = en.solutions.map((s) => s.slug);

export function getFeature(locale: AppLocale, slug: string): Feature | undefined {
  return content[locale].features.find((f) => f.slug === slug);
}

export function getSolution(locale: AppLocale, slug: string): Solution | undefined {
  return content[locale].solutions.find((s) => s.slug === slug);
}

export function isFeatureSlug(slug: string): slug is FeatureSlug {
  return (featureSlugs as string[]).includes(slug);
}

export function isSolutionSlug(slug: string): slug is SolutionSlug {
  return (solutionSlugs as string[]).includes(slug);
}

export type { LocaleContent } from "./types";
