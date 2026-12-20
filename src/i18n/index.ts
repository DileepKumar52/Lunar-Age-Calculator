import type { Lang } from './config.ts';
import type { TranslationDictionary } from './types.ts';
import { en } from './en.ts';
import { zh } from './zh.ts';
import { es } from './es.ts';
import { fr } from './fr.ts';
import { de } from './de.ts';
import { ja } from './ja.ts';
import { pt } from './pt.ts';

const DICTIONARIES: Record<Lang, TranslationDictionary> = {
  en,
  zh,
  es,
  fr,
  de,
  ja,
  pt,
};

export function getTranslations(lang: Lang): TranslationDictionary {
  return DICTIONARIES[lang] ?? en;
}

export * from './config.ts';
export type { TranslationDictionary, ZodiacKey } from './types.ts';
