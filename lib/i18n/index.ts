import { es } from "./es";
import { en } from "./en";
import type { Dictionary, Locale } from "./types";

export type { Dictionary, Locale } from "./types";

export const locales: Locale[] = ["en", "es"];
export const defaultLocale: Locale = "en";

const dictionaries: Record<Locale, Dictionary> = { es, en };

export function hasLocale(locale: string): locale is Locale {
  return locale === "es" || locale === "en";
}

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale];
}

export function getDictionaryForLocale(locale: string): Dictionary {
  return dictionaries[hasLocale(locale) ? locale : defaultLocale];
}
