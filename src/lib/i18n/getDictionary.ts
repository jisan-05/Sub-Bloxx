import type { Locale } from './config';
import enDict from '@/dictionaries/en.json';
import arDict from '@/dictionaries/ar.json';

// Dictionary type derived from the English JSON shape
export type Dictionary = typeof enDict;

const dictionaries: Record<Locale, Dictionary> = {
  en: enDict,
  ar: arDict as unknown as Dictionary,
};

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale] ?? dictionaries.en;
}
