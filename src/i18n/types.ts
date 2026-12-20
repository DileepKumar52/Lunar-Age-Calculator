export type ZodiacKey =
  | '鼠'
  | '牛'
  | '虎'
  | '兔'
  | '龙'
  | '蛇'
  | '马'
  | '羊'
  | '猴'
  | '鸡'
  | '狗'
  | '猪';

export interface TranslationDictionary {
  siteName: string;
  brandShort: string;
  skipToContent: string;
  nav: {
    primaryNavLabel: string;
    mobileNavLabel: string;
    calculator: string;
    howItWorks: string;
    faq: string;
    about: string;
    contact: string;
    languageLabel: string;
    toggleTheme: string;
    switchToLight: string;
    switchToDark: string;
    toggleMenu: string;
  };
  footer: {
    description: string;
    guidesHeading: string;
    legalHeading: string;
    homeLink: string;
    howItWorksLink: string;
    faqLink: string;
    aboutLink: string;
    contactLink: string;
    privacyLink: string;
    termsLink: string;
    copyright: string;
    poweredBy: string;
  };
  calculator: {
    eyebrow: string;
    heading: string;
    rangeLabel: string;
    birthDateLabel: string;
    birthDateHelp: string;
    targetDateLabel: string;
    targetDateHelp: string;
    useToday: string;
    calculateBtn: string;
    clearBtn: string;
    tryBoundary: string;
    lunarAgeEyebrow: string;
    suiUnit: string;
    elapsedLabel: string;
    westernAgeEyebrow: string;
    westernBreakdownLabel: string;
    copySummary: string;
    copied: string;
    copyUnavailable: string;
    lunarDobLabel: string;
    zodiacLabel: string;
    nextCnyLabel: string;
    leapPrefix: string;
    units: {
      year: [string, string];
      month: [string, string];
      lunarMonth: [string, string];
      week: [string, string];
      day: [string, string];
    };
    zodiacs: Record<ZodiacKey, string>;
    templates: {
      lunarDate: string; // {year}, {leap}, {month}, {day}, {zhMonth}, {zhDay}
      zodiacDisplay: string; // {zodiac}, {ganZhi}, {zodiacZh}
      nextCny: string; // {date}, {nextAge}
      periodFromCny: string; // {date}, {lunarYear}
      periodFromBirth: string; // {date}, {lunarYear}
      ageDiff: string; // {diff}
      boundaryBefore: string; // {year}, {cnyDate}, {birthDate}, {lunarYear}, {zodiac}
      boundaryOnOrAfter: string; // {year}, {cnyDate}, {birthDate}, {lunarYear}, {zodiac}
      summaryTitleLunar: string; // {age}, {elapsed}
      summaryTitleWestern: string; // {breakdown}
      summaryBirth: string; // {date}
      summaryLunarBirth: string; // {year}, {leap}, {month}, {day}, {zodiac}
      summaryAsOf: string; // {date}
    };
    errors: {
      MISSING_BIRTH_DATE: string;
      INVALID_BIRTH_DATE: string;
      INVALID_TARGET_DATE: string;
      OUT_OF_RANGE_BIRTH_DATE: string;
      OUT_OF_RANGE_TARGET_DATE: string;
      BIRTH_AFTER_TARGET: string;
    };
  };
  home: {
    seoTitle: string;
    seoDescription: string;
    appDescription: string;
    heroEyebrow: string;
    h1: string;
    heroIntro: string;
    rulesEyebrow: string;
    rulesHeading: string;
    rulesLead: string;
    rules: Array<{ num: string; title: string; body: string }>;
    boundaryEyebrow: string;
    boundaryHeading: string;
    boundaryLead: string;
    tableHeaders: [string, string, string, string];
    tableRows: Array<[string, string, string, string]>;
    ctaMethod: string;
    ctaFaq: string;
    faqEyebrow: string;
    faqHeading: string;
    faqLeadPrefix: string;
    faqLeadLink: string;
    faqLeadSuffix: string;
    faqs: Array<{ question: string; answer: string }>;
  };
  howItWorks: {
    seoTitle: string;
    seoDescription: string;
    breadcrumb: string;
    eyebrow: string;
    h1: string;
    lead: string;
    formulaEyebrow: string;
    formulaHeading: string;
    formulaIntro: string;
    steps: Array<{ num: string; title: string; body: string; formula?: string; note?: string }>;
    comparisonEyebrow: string;
    comparisonHeading: string;
    comparisonHeaders: [string, string, string];
    comparisonRows: Array<[string, string, string]>;
    leapEyebrow: string;
    leapHeading: string;
    leapBodyPrefix: string;
    leapFaqLink: string;
    leapBodySuffix: string;
    ctaHeading: string;
    ctaBody: string;
    ctaBtn: string;
  };
  about: {
    seoTitle: string;
    seoDescription: string;
    breadcrumb: string;
    eyebrow: string;
    h1: string;
    lead: string;
    whyHeading: string;
    whyP1: string;
    whyP2Prefix: string;
    whyMethodLink: string;
    whyOr: string;
    whyFaqLink: string;
    privacyHeading: string;
    privacyBody: string;
    ctaCalc: string;
    ctaContact: string;
  };
  contact: {
    seoTitle: string;
    seoDescription: string;
    breadcrumb: string;
    eyebrow: string;
    h1: string;
    leadPrefix: string;
    leadFaqLink: string;
    leadSuffix: string;
    cardEyebrow: string;
    cardHeading: string;
    cardIntro: string;
    copyEmail: string;
    copied: string;
    copyUnavailable: string;
    cardNote: string;
    ctaBack: string;
  };
  privacy: {
    seoTitle: string;
    seoDescription: string;
    eyebrow: string;
    h1: string;
    effectiveDate: string;
    sections: Array<{ title: string; body: string; isContact?: boolean }>;
  };
  terms: {
    seoTitle: string;
    seoDescription: string;
    eyebrow: string;
    h1: string;
    effectiveDate: string;
    sections: Array<{ title: string; body: string; isContact?: boolean }>;
  };
  notFound: {
    seoTitle: string;
    seoDescription: string;
    eyebrow: string;
    h1: string;
    body: string;
    ctaHome: string;
    ctaMethod: string;
    ctaFaq: string;
  };
}
