import type { TranslationDictionary } from './types.ts';

export const en: TranslationDictionary = {
  siteName: 'Chinese Lunar Age Calculator',
  brandShort: 'Lunar Age Calculator',
  skipToContent: 'Skip to main content',
  nav: {
    primaryNavLabel: 'Primary navigation',
    mobileNavLabel: 'Mobile navigation',
    calculator: 'Calculator',
    howItWorks: 'How It Works',
    faq: 'FAQ',
    about: 'About',
    contact: 'Contact',
    languageLabel: 'Select language',
    toggleTheme: 'Toggle color theme',
    switchToLight: 'Switch to light mode',
    switchToDark: 'Switch to dark mode',
    toggleMenu: 'Toggle navigation menu',
  },
  footer: {
    description:
      'Accurate traditional Chinese lunar age (虚岁, Xūsuì) calculation with exact Chinese New Year boundary handling.',
    guidesHeading: 'Calculator & Guides',
    legalHeading: 'Support & Legal',
    homeLink: 'Lunar Age Calculator',
    howItWorksLink: 'How Chinese Lunar Age Works',
    faqLink: 'Frequently Asked Questions',
    aboutLink: 'About Us',
    contactLink: 'Contact Us',
    privacyLink: 'Privacy Policy',
    termsLink: 'Terms and Conditions',
    copyright: 'chineselunaragecalculator.com. All calculations run locally in your browser.',
    poweredBy: 'Powered by lunar-javascript',
  },
  calculator: {
    eyebrow: 'Calculator',
    heading: 'Calculate Your Chinese Lunar Age',
    rangeLabel: 'Range: 1900–2100',
    birthDateLabel: 'Date of Birth',
    birthDateHelp: 'Gregorian (solar) birth date',
    targetDateLabel: 'Calculate As Of Date',
    targetDateHelp: 'Defaults to today’s date',
    useToday: 'Use Today',
    calculateBtn: 'Calculate Lunar Age',
    clearBtn: 'Clear',
    tryBoundary: 'Try boundary:',
    lunarAgeEyebrow: 'Traditional Chinese Lunar Age (虚岁, Xūsuì)',
    suiUnit: 'sui (虚岁)',
    elapsedLabel: 'Elapsed in current traditional age period',
    westernAgeEyebrow: 'Western Age (周岁, Gregorian)',
    westernBreakdownLabel: 'Exact Gregorian breakdown',
    copySummary: 'Copy Summary',
    copied: 'Copied',
    copyUnavailable: 'Copy unavailable',
    lunarDobLabel: 'Chinese Lunar Birth Date',
    zodiacLabel: 'Birth Year Zodiac & Stem-Branch',
    nextCnyLabel: 'Next Lunar Age Increment',
    leapPrefix: 'Leap ',
    units: {
      year: ['year', 'years'],
      month: ['month', 'months'],
      lunarMonth: ['lunar month', 'lunar months'],
      week: ['week', 'weeks'],
      day: ['day', 'days'],
    },
    zodiacs: {
      鼠: 'Rat',
      牛: 'Ox',
      虎: 'Tiger',
      兔: 'Rabbit',
      龙: 'Dragon',
      蛇: 'Snake',
      马: 'Horse',
      羊: 'Goat',
      猴: 'Monkey',
      鸡: 'Rooster',
      狗: 'Dog',
      猪: 'Pig',
    },
    templates: {
      lunarDate: 'Lunar {year}, {leap}Month {month}, Day {day} ({zhMonth}月{zhDay})',
      zodiacDisplay: 'Year of the {zodiac} ({ganZhi} · {zodiacZh})',
      nextCny: '{date} (turns {nextAge})',
      periodFromCny: 'Elapsed since Chinese New Year ({date}) in Lunar Year {lunarYear}.',
      periodFromBirth: 'Elapsed since your lunar birth date ({date}) in Lunar Year {lunarYear}.',
      ageDiff: 'Traditional lunar age is {diff} higher than Western age on {date}.',
      boundaryBefore:
        'Chinese New Year in {year} fell on {cnyDate}. Because your birth date ({birthDate}) was before Chinese New Year, your lunar birth year is {lunarYear} ({zodiac}).',
      boundaryOnOrAfter:
        'Chinese New Year in {year} fell on {cnyDate}. Because your birth date ({birthDate}) was on or after Chinese New Year, your lunar birth year is {lunarYear} ({zodiac}).',
      summaryTitleLunar: 'Traditional Chinese Lunar Age (Xūsuì): {age} sui (elapsed: {elapsed})',
      summaryTitleWestern: 'Western Age (Gregorian): {breakdown}',
      summaryBirth: 'Birth Date: {date}',
      summaryLunarBirth: 'Lunar Birth Date: Lunar {year}, {leap}Month {month}, Day {day} ({zodiac})',
      summaryAsOf: 'As Of Date: {date}',
    },
    errors: {
      MISSING_BIRTH_DATE: 'Enter your date of birth to calculate your Chinese lunar age.',
      INVALID_BIRTH_DATE: 'Enter a valid calendar date of birth (YYYY-MM-DD).',
      INVALID_TARGET_DATE: 'Enter a valid calculation date (YYYY-MM-DD).',
      OUT_OF_RANGE_BIRTH_DATE: 'Supported birth years are 1900 through 2100.',
      OUT_OF_RANGE_TARGET_DATE: 'Supported calculation years are 1900 through 2100.',
      BIRTH_AFTER_TARGET: 'Date of birth cannot be later than the calculation date.',
    },
  },
  home: {
    seoTitle: 'Lunar Age Calculator — Chinese Age by Date of Birth (虚岁)',
    seoDescription:
      'Free Chinese Lunar Age Calculator by date of birth. Find your traditional 虚岁 (Xūsuì) age for 2026 with exact Chinese New Year boundaries and Western age breakdown.',
    appDescription:
      'Chinese Lunar Age Calculator by date of birth. Calculate your traditional Chinese age (虚岁 / Xūsuì) and exact Western age with Chinese New Year boundary accuracy.',
    heroEyebrow: 'Traditional Chinese Age · 虚岁 / Xūsuì',
    h1: 'Lunar Age Calculator',
    heroIntro:
      'Use this Chinese Lunar Age Calculator by date of birth to find your traditional 虚岁 (Xūsuì) age alongside your exact Western age—updated for 2026 (Year of the Horse, 丙午) with precise Chinese New Year boundaries.',
    rulesEyebrow: 'Age Reckoning Rules',
    rulesHeading: 'How Chinese Lunar Age Differs from Western Age',
    rulesLead:
      'Unlike a standard Western age calculator that counts completed solar years since birth, traditional East Asian age reckoning counts Chinese lunar calendar years.',
    rules: [
      {
        num: '01',
        title: '1 at Birth',
        body: 'A newborn starts at 1 year old (一岁) on the day they are born, accounting for time spent in the womb.',
      },
      {
        num: '02',
        title: 'Chinese New Year Increment',
        body: 'Everyone adds 1 year on Chinese New Year (春节), such as February 17, 2026 in 2026, not on their personal birthday.',
      },
      {
        num: '03',
        title: '1 or 2 Years Higher',
        body: 'Your Chinese lunar age is always 1 or 2 years higher than your international (Western) age, depending on Chinese New Year dates.',
      },
    ],
    boundaryEyebrow: 'Boundary Precision',
    boundaryHeading: 'Why the Chinese New Year Boundary Matters',
    boundaryLead:
      'Because Chinese New Year falls between January 21 and February 20, two people born one day apart in January or February can have different lunar birth years and zodiac signs—an important detail for 2026 lunar age calculations and traditional cultural customs.',
    tableHeaders: [
      'Gregorian Birth Date',
      'Chinese New Year (1990)',
      'Lunar Birth Year',
      'Lunar Age on Jan 27, 1990',
    ],
    tableRows: [
      ['Jan 26, 1990', 'Jan 27, 1990', '1989 (Snake)', '2 years old'],
      ['Jan 27, 1990', 'Jan 27, 1990', '1990 (Horse)', '1 year old'],
    ],
    ctaMethod: 'Read Calculation Method',
    ctaFaq: 'Browse Lunar Age FAQs',
    faqEyebrow: 'FAQ',
    faqHeading: 'Frequently Asked Questions',
    faqLeadPrefix:
      'Clear answers to common questions about calculating traditional Chinese lunar age (虚岁, Xūsuì) by date of birth, Chinese New Year boundaries, and how it compares to Western age. For step-by-step math, see ',
    faqLeadLink: 'How It Works',
    faqLeadSuffix: '.',
    faqs: [
      {
        question: 'What is my Chinese lunar age (虚岁 / Xūsuì) and how old am I in lunar years?',
        answer:
          'Your Chinese lunar age (虚岁, Xūsuì) is your traditional age counted in Chinese lunar calendar years rather than completed solar years. You start at 1 sui (虚岁) at birth and gain 1 year on each Chinese New Year, so your lunar age is always 1 or 2 years higher than your Western age. Enter your birth date in our Lunar Age Calculator to see your exact completed sui plus elapsed lunar months, weeks, and days.',
      },
      {
        question: 'What is a Lunar Age Calculator and how do I find my lunar age by date of birth?',
        answer:
          'A Lunar Age Calculator converts your Gregorian (solar) date of birth and a target date into the traditional Chinese lunisolar calendar, then calculates your Xūsuì age. To find your lunar age, select your birth date and either today’s date or a custom “as of” date—our calculator automatically checks Chinese New Year boundaries and displays both your traditional lunar age and exact Western age.',
      },
      {
        question: 'What is the formula for calculating Chinese lunar age vs. Western age?',
        answer:
          'The formula for traditional Chinese lunar age is: Lunar Age = (Target Chinese Lunar Year − Birth Chinese Lunar Year) + 1. By contrast, Western (Gregorian) age counts completed calendar years, months, weeks, and days elapsed from your exact birth date to the target date.',
      },
      {
        question: 'What Chinese lunar year are we in (2026)?',
        answer:
          'Chinese Lunar Year 2026 is the Year of the Horse (丙午), which began on Chinese New Year (February 17, 2026) and runs through February 5, 2027. Any Gregorian date in 2026 before February 17, 2026 belongs to the previous lunar year.',
      },
      {
        question: 'How do you calculate a Chinese lunar year?',
        answer:
          'A Chinese lunar year begins on Chinese New Year (the first day of the first lunar month, falling between January 21 and February 20) and ends on the day before the next Chinese New Year. Because lunar months follow moon phases (29 or 30 days), the calendar cannot be approximated by subtracting Gregorian years alone—our calculator uses astronomical lunisolar rules via lunar-javascript.',
      },
      {
        question: 'Why is my Chinese lunar age 1 or 2 years older than my Western age?',
        answer:
          'Two rules create the difference: first, traditional Chinese age reckoning counts a newborn as 1 year old at birth (rather than 0). Second, everyone gains a year on Chinese New Year instead of on their personal birthday. Before your birthday in a given year—or if you were born just before Chinese New Year—your lunar age is 2 years higher than your Western age; otherwise, it is 1 year higher.',
      },
      {
        question: 'What is the difference between a lunar birthday and a Gregorian birthday?',
        answer:
          'A Gregorian birthday falls on the same solar calendar date every year (such as June 15). A Chinese lunar birthday falls on the same lunar month and lunar day (for example, the 5th day of the 5th lunar month), which shifts across different Gregorian dates each year because the lunar year is typically 354 or 355 days long—or 383–385 days in a leap-month year.',
      },
      {
        question: 'How do you calculate a mother’s lunar age for traditional baby gender prediction charts?',
        answer:
          'In traditional Chinese folklore, the Chinese Gender Prediction Chart uses the mother’s Chinese lunar age (虚岁) at conception and the lunar month of conception. You can calculate the mother’s lunar age by entering her date of birth and setting the “Calculate As Of Date” to the conception date. Please note that traditional baby gender charts are a cultural custom for entertainment only and have no scientific or medical accuracy for predicting a baby’s sex.',
      },
      {
        question: 'Do Chinese leap months affect my lunar age?',
        answer:
          'No. A Chinese leap month (闰月) is an extra month inserted within an existing lunar year roughly every 2 to 3 years to keep the lunar calendar aligned with the seasons. It does not change the lunar year count used for Xūsuì, though our calculator accurately includes leap months when counting elapsed lunar months within your current age period.',
      },
      {
        question: 'How accurate is the Chinese lunar calendar in this calculator?',
        answer:
          'Calendar conversions are powered by lunar-javascript, which models the traditional Chinese lunisolar calendar—including exact Chinese New Year dates, 29- and 30-day lunar months, leap months, and Heavenly Stems and Earthly Branches (干支)—across Gregorian dates from January 1, 1900 through December 31, 2100.',
      },
      {
        question: 'Is my birth date stored or sent to a server?',
        answer:
          'No. All calendar conversions and age calculations run locally in your browser. Your birth date is never transmitted to or stored on any backend server.',
      },
    ],
  },
  howItWorks: {
    seoTitle: 'How Chinese Lunar Age Works (虚岁 / Xūsuì) — Lunar Age Calculator',
    seoDescription:
      'Learn the exact formula behind traditional Chinese lunar age (虚岁 / Xūsuì), Chinese New Year boundaries, leap months, and how it compares to Western age.',
    breadcrumb: 'How It Works',
    eyebrow: 'Calculation Method',
    h1: 'How Traditional Chinese Lunar Age Works',
    lead: 'Traditional Chinese age reckoning, known as Xūsuì (虚岁, often translated as “nominal age” or “lunar age”), counts the number of Chinese lunar calendar years a person has lived in.',
    formulaEyebrow: 'Formula',
    formulaHeading: 'The Two-Step Calculation',
    formulaIntro: 'Accurate calculation separates calendar conversion from age arithmetic:',
    steps: [
      {
        num: 'Step 01',
        title: 'Convert Both Dates to the Chinese Lunar Calendar',
        body: 'First, your Gregorian birth date and the target date (today, or a chosen date) are converted to their corresponding Chinese lunar years. Because Chinese New Year falls on the first day of the first lunar month (between January 21 and February 20), any Gregorian date before Chinese New Year belongs to the previous lunar year.',
      },
      {
        num: 'Step 02',
        title: 'Apply the Xūsuì Formula',
        body: 'Once both lunar years are known, the traditional Chinese lunar age is:',
        formula: 'Lunar Age = (Target Lunar Year − Birth Lunar Year) + 1',
        note: 'Adding 1 reflects the traditional convention that a baby is already 1 year old at birth.',
      },
    ],
    comparisonEyebrow: 'Comparison',
    comparisonHeading: 'Xūsuì (虚岁) vs. Zhōusuì (周岁)',
    comparisonHeaders: ['Feature', 'Chinese Lunar Age (虚岁)', 'Western / Actual Age (周岁)'],
    comparisonRows: [
      ['Age at birth', '1 year old', '0 years old'],
      ['When age increases', 'Every Chinese New Year', 'Every personal birthday'],
      ['Calendar basis', 'Traditional Chinese lunisolar calendar', 'Gregorian solar calendar'],
      ['Typical difference', '1 or 2 years higher', 'Baseline (0)'],
    ],
    leapEyebrow: 'Edge Cases',
    leapHeading: 'What About Chinese Leap Months?',
    leapBodyPrefix:
      'The Chinese lunisolar calendar inserts an extra leap month (闰月) roughly every 2 to 3 years to stay aligned with the solar seasons. A leap month occurs within the same lunar year, so it does not change your lunar birth year or your Xūsuì age. Our calculator still detects and displays leap months accurately in your lunar birth date summary. See our ',
    leapFaqLink: 'Lunar Age FAQ',
    leapBodySuffix: ' for more edge-case answers.',
    ctaHeading: 'Ready to check your lunar age?',
    ctaBody: 'Enter your birth date for an instant breakdown.',
    ctaBtn: 'Open Lunar Age Calculator',
  },
  about: {
    seoTitle: 'About Us — Chinese Lunar Age Calculator',
    seoDescription:
      'Learn about chineselunaragecalculator.com, our accurate traditional Chinese lunar age (虚岁 / Xūsuì) calculations, and our privacy-first static design.',
    breadcrumb: 'About Us',
    eyebrow: 'About',
    h1: 'About Chinese Lunar Age Calculator',
    lead: 'chineselunaragecalculator.com is a single-purpose reference tool built to help people calculate their traditional Chinese lunar age (虚岁, Xūsuì) accurately and without distraction.',
    whyHeading: 'Why We Built This Tool',
    whyP1: 'Many online age calculators oversimplify Chinese lunar age by just adding 1 to your Gregorian age. That shortcut is often wrong—especially for anyone born in January or February, or when checking an age just before or after Chinese New Year.',
    whyP2Prefix:
      'Our calculator converts your Gregorian date of birth to the Chinese lunisolar calendar using lunar-javascript and applies traditional Xūsuì rules separately so Chinese New Year boundaries are always handled accurately. Read the full ',
    whyMethodLink: 'calculation method',
    whyOr: ' or browse our ',
    whyFaqLink: 'frequently asked questions',
    privacyHeading: 'Built for Speed and Privacy',
    privacyBody:
      'The entire website is static and lightweight. Every calculation runs directly in your browser—your birth date is never uploaded, logged, or stored on a server.',
    ctaCalc: 'Use the Lunar Age Calculator',
    ctaContact: 'Contact Us',
  },
  contact: {
    seoTitle: 'Contact Us — Chinese Lunar Age Calculator',
    seoDescription:
      'Get in touch with chineselunaragecalculator.com to report a calendar edge case, suggest an improvement, or ask a question.',
    breadcrumb: 'Contact Us',
    eyebrow: 'Contact',
    h1: 'Contact Us',
    leadPrefix:
      'Have a question about a Chinese New Year boundary, spotted a display issue, or want to share feedback? Reach out directly by email, or check our ',
    leadFaqLink: 'FAQ',
    leadSuffix: ' for quick answers.',
    cardEyebrow: 'Direct Email',
    cardHeading: 'Email Support',
    cardIntro: 'Send your message to:',
    copyEmail: 'Copy Email',
    copied: 'Copied',
    copyUnavailable: 'Copy unavailable',
    cardNote:
      'If you are reporting a calculation question, please include the Gregorian birth date and the target date you tested so we can verify the lunar conversion.',
    ctaBack: 'Back to Lunar Age Calculator',
  },
  privacy: {
    seoTitle: 'Privacy Policy — Chinese Lunar Age Calculator',
    seoDescription:
      'Read the privacy policy for chineselunaragecalculator.com. All lunar age calculations run locally in your browser with no personal data collection.',
    eyebrow: 'Legal',
    h1: 'Privacy Policy',
    effectiveDate: 'Effective date: December 17, 2026',
    sections: [
      {
        title: '1. Local Browser Calculations',
        body: 'chineselunaragecalculator.com is a static website. When you enter a birth date or target date into the Lunar Age Calculator, all calendar conversions and age calculations happen locally inside your web browser. We do not transmit, collect, or store your date of birth on any server.',
      },
      {
        title: '2. URL Parameters',
        body: 'When you calculate an age, the page may update the browser URL query string (such as ?dob=1990-01-26) so you can bookmark or share a result. These parameters remain in your browser unless you choose to share the link.',
      },
      {
        title: '3. Cookies and Tracking',
        body: 'This website does not set advertising cookies, tracking pixels, or user-profiling storage. Standard web hosting infrastructure may record basic, aggregated access logs (such as page requests and response status codes) for reliability and security.',
      },
      {
        title: '4. Contact',
        body: 'If you have questions about this Privacy Policy, email us at ',
        isContact: true,
      },
    ],
  },
  terms: {
    seoTitle: 'Terms and Conditions — Chinese Lunar Age Calculator',
    seoDescription:
      'Terms and conditions for using chineselunaragecalculator.com and its traditional Chinese lunar age calculation tools.',
    eyebrow: 'Legal',
    h1: 'Terms and Conditions',
    effectiveDate: 'Effective date: December 17, 2026',
    sections: [
      {
        title: '1. Informational Use',
        body: 'chineselunaragecalculator.com provides traditional Chinese lunar age (虚岁, Xūsuì) calculations and educational explanations for general informational and cultural reference only. Results should not be used as legal proof of age or for official government, medical, or financial filings where Gregorian age is required.',
      },
      {
        title: '2. Supported Date Range',
        body: 'Calendar conversions are supported for Gregorian dates from January 1, 1900 through December 31, 2100. While we strive for complete accuracy using lunar-javascript, the site is provided “as is” without warranties of any kind.',
      },
      {
        title: '3. Acceptable Use',
        body: 'You agree not to disrupt, overload, or attempt unauthorized access to the website or its hosting infrastructure.',
      },
      {
        title: '4. Contact',
        body: 'Questions about these Terms and Conditions may be sent to ',
        isContact: true,
      },
    ],
  },
  notFound: {
    seoTitle: 'Page Not Found (404) — Chinese Lunar Age Calculator',
    seoDescription: 'The page you requested could not be found on chineselunaragecalculator.com.',
    eyebrow: 'Error 404',
    h1: 'Page Not Found',
    body: 'The page you are looking for does not exist or may have moved. You can return to the Lunar Age Calculator or browse our guides below.',
    ctaHome: 'Go to Lunar Age Calculator',
    ctaMethod: 'How It Works',
    ctaFaq: 'FAQ',
  },
};
