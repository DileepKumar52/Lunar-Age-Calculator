export const SUPPORTED_LANGS = ['en', 'zh', 'es', 'fr', 'de', 'ja', 'pt'] as const;
export type Lang = (typeof SUPPORTED_LANGS)[number];

export const NON_DEFAULT_LANGS = ['zh', 'es', 'fr', 'de', 'ja', 'pt'] as const;

export type RouteSlug =
  | ''
  | 'how-it-works'
  | 'about'
  | 'contact'
  | 'privacy-policy'
  | 'terms-and-conditions';

export interface LangMeta {
  code: Lang;
  nativeName: string;
  shortLabel: string;
  htmlLang: string;
  hreflang: string;
  ogLocale: string;
  intlLocale: string;
}

export const LANG_META: Record<Lang, LangMeta> = {
  en: {
    code: 'en',
    nativeName: 'English',
    shortLabel: 'EN',
    htmlLang: 'en',
    hreflang: 'en',
    ogLocale: 'en_US',
    intlLocale: 'en-US',
  },
  zh: {
    code: 'zh',
    nativeName: '简体中文',
    shortLabel: '中文',
    htmlLang: 'zh-Hans',
    hreflang: 'zh',
    ogLocale: 'zh_CN',
    intlLocale: 'zh-CN',
  },
  es: {
    code: 'es',
    nativeName: 'Español',
    shortLabel: 'ES',
    htmlLang: 'es',
    hreflang: 'es',
    ogLocale: 'es_ES',
    intlLocale: 'es-ES',
  },
  fr: {
    code: 'fr',
    nativeName: 'Français',
    shortLabel: 'FR',
    htmlLang: 'fr',
    hreflang: 'fr',
    ogLocale: 'fr_FR',
    intlLocale: 'fr-FR',
  },
  de: {
    code: 'de',
    nativeName: 'Deutsch',
    shortLabel: 'DE',
    htmlLang: 'de',
    hreflang: 'de',
    ogLocale: 'de_DE',
    intlLocale: 'de-DE',
  },
  ja: {
    code: 'ja',
    nativeName: '日本語',
    shortLabel: 'JA',
    htmlLang: 'ja',
    hreflang: 'ja',
    ogLocale: 'ja_JP',
    intlLocale: 'ja-JP',
  },
  pt: {
    code: 'pt',
    nativeName: 'Português',
    shortLabel: 'PT',
    htmlLang: 'pt',
    hreflang: 'pt',
    ogLocale: 'pt_PT',
    intlLocale: 'pt-PT',
  },
};

export const SITE_ORIGIN = 'https://chineselunaragecalculator.com';

export function isSupportedLang(value: string | undefined): value is Lang {
  return Boolean(value && (SUPPORTED_LANGS as readonly string[]).includes(value));
}

export function localizedPath(lang: Lang, slug: RouteSlug): string {
  if (lang === 'en') {
    return slug === '' ? '/' : `/${slug}`;
  }
  return slug === '' ? `/${lang}` : `/${lang}/${slug}`;
}

export function localizedFaqHref(lang: Lang): string {
  return lang === 'en' ? '/#faq' : `/${lang}#faq`;
}
