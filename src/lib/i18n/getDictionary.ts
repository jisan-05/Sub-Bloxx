import type { Locale } from './config';

// Dictionary type definition
export type Dictionary = typeof import('@/dictionaries/en.json');

const dictionaries: Record<Locale, () => Promise<Dictionary>> = {
  en: () => import('@/dictionaries/en.json').then((m) => m.default) as Promise<Dictionary>,
  ar: () => import('@/dictionaries/ar.json').then((m) => m.default) as Promise<Dictionary>,
};

export async function getDictionary(locale: Locale) {
  return dictionaries[locale]();
}
