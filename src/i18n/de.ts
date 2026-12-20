import type { TranslationDictionary } from './types.ts';

export const de: TranslationDictionary = {
  siteName: 'Chinesischer Mondalter-Rechner',
  brandShort: 'Mondalter-Rechner',
  skipToContent: 'Zum Hauptinhalt springen',
  nav: {
    primaryNavLabel: 'Hauptnavigation',
    mobileNavLabel: 'Mobile Navigation',
    calculator: 'Rechner',
    howItWorks: 'Funktionsweise',
    faq: 'FAQ',
    about: 'Über uns',
    contact: 'Kontakt',
    languageLabel: 'Sprache wählen',
    toggleTheme: 'Farbschema wechseln',
    switchToLight: 'Zum hellen Modus wechseln',
    switchToDark: 'Zum dunklen Modus wechseln',
    toggleMenu: 'Navigationsmenü umschalten',
  },
  footer: {
    description:
      'Präzise Berechnung des traditionellen chinesischen Mondalters (虚岁, Xūsuì) mit exakter Berücksichtigung des chinesischen Neujahrs.',
    guidesHeading: 'Rechner & Leitfäden',
    legalHeading: 'Support & Rechtliches',
    homeLink: 'Mondalter-Rechner',
    howItWorksLink: 'Wie das Mondalter funktioniert',
    faqLink: 'Häufig gestellte Fragen',
    aboutLink: 'Über uns',
    contactLink: 'Kontakt',
    privacyLink: 'Datenschutz',
    termsLink: 'Nutzungsbedingungen',
    copyright: 'chineselunaragecalculator.com. Alle Berechnungen erfolgen lokal im Browser.',
    poweredBy: 'Kalenderumrechnung durch lunar-javascript',
  },
  calculator: {
    eyebrow: 'Rechner',
    heading: 'Chinesisches Mondalter berechnen',
    rangeLabel: 'Zeitraum: 1900–2100',
    birthDateLabel: 'Geburtsdatum',
    birthDateHelp: 'Gregorianisches (Sonnen-)Geburtsdatum',
    targetDateLabel: 'Berechnen zum Datum',
    targetDateHelp: 'Standardmäßig das heutige Datum',
    useToday: 'Heute verwenden',
    calculateBtn: 'Mondalter berechnen',
    clearBtn: 'Zurücksetzen',
    tryBoundary: 'Grenzwert testen:',
    lunarAgeEyebrow: 'Traditionelles chinesisches Mondalter (虚岁, Xūsuì)',
    suiUnit: 'Sui (虚岁)',
    elapsedLabel: 'Vergangene Zeit in der aktuellen Altersperiode',
    westernAgeEyebrow: 'Westliches Alter (周岁, Gregorianisch)',
    westernBreakdownLabel: 'Exakte gregorianische Aufschlüsselung',
    copySummary: 'Zusammenfassung kopieren',
    copied: 'Kopiert',
    copyUnavailable: 'Kopieren nicht möglich',
    lunarDobLabel: 'Chinesisches Mond-Geburtsdatum',
    zodiacLabel: 'Tierkreiszeichen & Himmelsstamm/Erdzweig',
    nextCnyLabel: 'Nächster Mondalter-Wechsel',
    leapPrefix: 'Schalt-',
    units: {
      year: ['Jahr', 'Jahre'],
      month: ['Monat', 'Monate'],
      lunarMonth: ['Mondmonat', 'Mondmonate'],
      week: ['Woche', 'Wochen'],
      day: ['Tag', 'Tage'],
    },
    zodiacs: {
      鼠: 'Ratte',
      牛: 'Büffel',
      虎: 'Tiger',
      兔: 'Hase',
      龙: 'Drache',
      蛇: 'Schlange',
      马: 'Pferd',
      羊: 'Ziege',
      猴: 'Affe',
      鸡: 'Hahn',
      狗: 'Hund',
      猪: 'Schwein',
    },
    templates: {
      lunarDate: 'Mondjahr {year}, {leap}Monat {month}, Tag {day} ({zhMonth}月{zhDay})',
      zodiacDisplay: '{zodiac} ({ganZhi} · {zodiacZh})',
      nextCny: '{date} (wird {nextAge})',
      periodFromCny: 'Vergangen seit dem chinesischen Neujahr ({date}) im Mondjahr {lunarYear}.',
      periodFromBirth: 'Vergangen seit dem Mond-Geburtsdatum ({date}) im Mondjahr {lunarYear}.',
      ageDiff: 'Das traditionelle Mondalter ist am {date} um {diff} höher als das westliche Alter.',
      boundaryBefore:
        'Das chinesische Neujahr {year} fiel auf den {cnyDate}. Da Ihr Geburtsdatum ({birthDate}) davor lag, ist Ihr Mond-Geburtsjahr {lunarYear} ({zodiac}).',
      boundaryOnOrAfter:
        'Das chinesische Neujahr {year} fiel auf den {cnyDate}. Da Ihr Geburtsdatum ({birthDate}) auf oder nach diesem Datum lag, ist Ihr Mond-Geburtsjahr {lunarYear} ({zodiac}).',
      summaryTitleLunar: 'Chinesisches Mondalter (Xūsuì): {age} Sui (vergangen: {elapsed})',
      summaryTitleWestern: 'Westliches Alter (Gregorianisch): {breakdown}',
      summaryBirth: 'Geburtsdatum: {date}',
      summaryLunarBirth: 'Mond-Geburtsdatum: Jahr {year}, {leap}Monat {month}, Tag {day} ({zodiac})',
      summaryAsOf: 'Stichtag: {date}',
    },
    errors: {
      MISSING_BIRTH_DATE: 'Bitte geben Sie Ihr Geburtsdatum ein.',
      INVALID_BIRTH_DATE: 'Bitte geben Sie ein gültiges Geburtsdatum ein (JJJJ-MM-TT).',
      INVALID_TARGET_DATE: 'Bitte geben Sie ein gültiges Stichtagsdatum ein (JJJJ-MM-TT).',
      OUT_OF_RANGE_BIRTH_DATE: 'Unterstützte Geburtsjahre sind 1900 bis 2100.',
      OUT_OF_RANGE_TARGET_DATE: 'Unterstützte Berechnungsjahre sind 1900 bis 2100.',
      BIRTH_AFTER_TARGET: 'Das Geburtsdatum darf nicht nach dem Stichtag liegen.',
    },
  },
  home: {
    seoTitle: 'Mondalter-Rechner — Chinesisches Alter nach Geburtsdatum (虚岁)',
    seoDescription:
      'Kostenloser Chinesischer Mondalter-Rechner nach Geburtsdatum. Berechnen Sie Ihr traditionelles 虚岁 (Xūsuì) Alter für 2026 mit exaktem chinesischem Neujahr.',
    appDescription:
      'Chinesischer Mondalter-Rechner nach Geburtsdatum: traditionelles Alter (虚岁 / Xūsuì) und exaktes westliches Alter.',
    heroEyebrow: 'Traditionelles Chinesisches Alter · 虚岁 / Xūsuì',
    h1: 'Mondalter-Rechner',
    heroIntro:
      'Berechnen Sie mit diesem Chinesischen Mondalter-Rechner nach Geburtsdatum Ihr traditionelles 虚岁 (Xūsuì) Alter sowie Ihr exaktes westliches Alter—aktualisiert für 2026 (Jahr des Pferdes, 丙午) mit präzisen Neujahrsgrenzen.',
    rulesEyebrow: 'Rechenregeln',
    rulesHeading: 'Unterschied zwischen chinesischem Mondalter und westlichem Alter',
    rulesLead:
      'Im Gegensatz zu einem westlichen Altersrechner, der vollendete Sonnenjahre zählt, orientiert sich die traditionelle ostasiatische Zählweise an chinesischen Mondjahren.',
    rules: [
      {
        num: '01',
        title: '1 Jahr bei der Geburt',
        body: 'Ein Neugeborenes beginnt am Tag der Geburt mit 1 Jahr (一岁), da die Zeit im Mutterleib mitgezählt wird.',
      },
      {
        num: '02',
        title: 'Zuwachs am chinesischen Neujahr',
        body: 'Alle Menschen werden am chinesischen Neujahr (春节), z. B. am 17. Februar 2026, ein Jahr älter—nicht am eigenen Geburtstag.',
      },
      {
        num: '03',
        title: '1 oder 2 Jahre älter',
        body: 'Das chinesische Mondalter liegt je nach Neujahrsdatum stets 1 oder 2 Jahre über dem internationalen (westlichen) Alter.',
      },
    ],
    boundaryEyebrow: 'Grenzgenauigkeit',
    boundaryHeading: 'Warum das chinesische Neujahr entscheidend ist',
    boundaryLead:
      'Da das chinesische Neujahr zwischen dem 21. Januar und dem 20. Februar liegt, können zwei im Abstand von einem Tag geborene Menschen unterschiedliche Mondjahre und Tierkreiszeichen haben.',
    tableHeaders: [
      'Gregorianisches Datum',
      'Chinesisches Neujahr (1990)',
      'Mond-Geburtsjahr',
      'Mondalter am 27. Jan. 1990',
    ],
    tableRows: [
      ['26. Jan. 1990', '27. Jan. 1990', '1989 (Schlange)', '2 Jahre'],
      ['27. Jan. 1990', '27. Jan. 1990', '1990 (Pferd)', '1 Jahr'],
    ],
    ctaMethod: 'Berechnungsmethode lesen',
    ctaFaq: 'Häufige Fragen ansehen',
    faqEyebrow: 'FAQ',
    faqHeading: 'Häufig gestellte Fragen',
    faqLeadPrefix:
      'Klare Antworten zur Berechnung des traditionellen chinesischen Mondalters (虚岁, Xūsuì) nach Geburtsdatum und zum Vergleich mit dem westlichen Alter. Details zur Formel finden Sie unter ',
    faqLeadLink: 'Funktionsweise',
    faqLeadSuffix: '.',
    faqs: [
      {
        question: 'Was ist mein chinesisches Mondalter (虚岁 / Xūsuì) und wie alt bin ich in Mondjahren?',
        answer:
          'Ihr chinesisches Mondalter (虚岁, Xūsuì) zählt die erlebten chinesischen Mondkalenderjahre statt vollendeter Sonnenjahre. Bei der Geburt beträgt es 1 Sui und steigt an jedem chinesischen Neujahr um 1 Jahr—es liegt somit 1 oder 2 Jahre über Ihrem westlichen Alter.',
      },
      {
        question: 'Was ist ein Mondalter-Rechner und wie finde ich mein Mondalter nach Geburtsdatum?',
        answer:
          'Ein Mondalter-Rechner wandelt Ihr gregorianisches Geburtsdatum und ein Zieldatum in den chinesischen Lunisolarkalender um und bestimmt daraus Ihr Xūsuì-Alter sowie Ihr exaktes westliches Alter.',
      },
      {
        question: 'Wie lautet die Formel für das chinesische Mondalter im Vergleich zum westlichen Alter?',
        answer:
          'Die Formel lautet: Mondalter = (Ziel-Mondjahr − Geburts-Mondjahr) + 1. Das westliche Alter zählt hingegen exakt die seit der Geburt vergangenen Kalenderjahre, Monate, Wochen und Tage.',
      },
      {
        question: 'In welchem chinesischen Mondjahr befinden wir uns (2026)?',
        answer:
          'Das chinesische Mondjahr 2026 ist das Jahr des Pferdes (丙午). Es begann am 17. Februar 2026 und endet am 5. Februar 2027. Daten vor dem 17. Februar 2026 gehören noch zum vorherigen Mondjahr.',
      },
      {
        question: 'Wie wird ein chinesisches Mondjahr berechnet?',
        answer:
          'Ein Mondjahr beginnt am chinesischen Neujahr (zwischen 21. Januar und 20. Februar) und endet am Tag vor dem nächsten Neujahr. Da Mondmonate 29 oder 30 Tage dauern, nutzt unser Rechner astronomische Regeln über lunar-javascript.',
      },
      {
        question: 'Warum ist mein chinesisches Mondalter 1 oder 2 Jahre höher als mein westliches Alter?',
        answer:
          'Weil Neugeborene mit 1 Jahr starten und alle am chinesischen Neujahr älter werden. Vor Ihrem Geburtstag—oder bei Geburt kurz vor Neujahr—beträgt der Unterschied 2 Jahre, sonst 1 Jahr.',
      },
      {
        question: 'Was ist der Unterschied zwischen einem Mondgeburtstag und einem gregorianischen Geburtstag?',
        answer:
          'Ein gregorianischer Geburtstag fällt jedes Jahr auf dasselbe Sonnendatum. Ein Mondgeburtstag fällt auf denselben Mondmonat und Mondtag und verschiebt sich jährlich im gregorianischen Kalender (354–355 Tage pro Mondjahr, bzw. 383–385 Tage in Schaltjahren).',
      },
      {
        question: 'Wie berechnet man das Mondalter der Mutter für traditionelle Baby-Geschlechtstabellen?',
        answer:
          'In der chinesischen Folklore verwendet der traditionelle Baby-Geschlechtskalender das Mondalter (虚岁) der Mutter bei der Empfängnis und den Mondmonat. Geben Sie das Geburtsdatum der Mutter und das Empfängnisdatum als Stichtag ein. Hinweis: Solche Tabellen sind reines Brauchtum zur Unterhaltung ohne wissenschaftliche oder medizinische Aussagekraft.',
      },
      {
        question: 'Beeinflussen chinesische Schaltmonate mein Mondalter?',
        answer:
          'Nein. Ein Schaltmonat (闰月) wird alle 2 bis 3 Jahre innerhalb desselben Mondjahres eingefügt, ändert aber das Mondjahr nicht. Unser Rechner berücksichtigt Schaltmonate jedoch exakt bei der verstrichenen Mondmonatsdauer.',
      },
      {
        question: 'Wie genau ist der chinesische Mondkalender in diesem Rechner?',
        answer:
          'Die Umrechnung nutzt lunar-javascript und bildet den Lunisolarkalender (Neujahrsdaten, 29-/30-Tage-Monate, Schaltmonate, Himmelsstämme und Erdzweige 干支) von 1900 bis 2100 präzise ab.',
      },
      {
        question: 'Wird mein Geburtsdatum gespeichert oder an einen Server gesendet?',
        answer:
          'Nein. Alle Berechnungen laufen lokal in Ihrem Browser ab. Es werden keine Geburtsdaten übertragen oder gespeichert.',
      },
    ],
  },
  howItWorks: {
    seoTitle: 'Wie das chinesische Mondalter funktioniert (虚岁 / Xūsuì)',
    seoDescription:
      'Erfahren Sie die exakte Formel hinter dem traditionellen chinesischen Mondalter (虚岁 / Xūsuì), Neujahrsgrenzen und Schaltmonaten.',
    breadcrumb: 'Funktionsweise',
    eyebrow: 'Berechnungsmethode',
    h1: 'Wie das traditionelle chinesische Mondalter funktioniert',
    lead: 'Die traditionelle chinesische Altersrechnung (Xūsuì, 虚岁) zählt die Anzahl der chinesischen Mondkalenderjahre, in denen ein Mensch gelebt hat.',
    formulaEyebrow: 'Formel',
    formulaHeading: 'Die zweistufige Berechnung',
    formulaIntro: 'Eine präzise Berechnung trennt Kalenderumrechnung und Altersarithmetik:',
    steps: [
      {
        num: 'Schritt 01',
        title: 'Beide Daten in den chinesischen Mondkalender umrechnen',
        body: 'Geburtsdatum und Zieldatum werden in die jeweiligen chinesischen Mondjahre umgerechnet. Daten vor dem chinesischen Neujahr gehören zum vorherigen Mondjahr.',
      },
      {
        num: 'Schritt 02',
        title: 'Xūsuì-Formel anwenden',
        body: 'Sind beide Mondjahre bekannt, lautet die Formel:',
        formula: 'Mondalter = (Ziel-Mondjahr − Geburts-Mondjahr) + 1',
        note: 'Das +1 spiegelt die Tradition wider, dass ein Kind bei der Geburt bereits 1 Jahr alt ist.',
      },
    ],
    comparisonEyebrow: 'Vergleich',
    comparisonHeading: 'Xūsuì (虚岁) vs. Zhōusuì (周岁)',
    comparisonHeaders: ['Merkmal', 'Chinesisches Mondalter (虚岁)', 'Westliches Alter (周岁)'],
    comparisonRows: [
      ['Alter bei Geburt', '1 Jahr', '0 Jahre'],
      ['Zeitpunkt des Anstiegs', 'Jedes chinesische Neujahr', 'Jeder persönliche Geburtstag'],
      ['Kalenderbasis', 'Chinesischer Lunisolarkalender', 'Gregorianischer Sonnenkalender'],
      ['Typischer Unterschied', '1 oder 2 Jahre höher', 'Basiswert (0)'],
    ],
    leapEyebrow: 'Sonderfälle',
    leapHeading: 'Was ist mit chinesischen Schaltmonaten?',
    leapBodyPrefix:
      'Ein Schaltmonat (闰月) liegt innerhalb desselben Mondjahres und verändert das Xūsuì-Alter nicht. Unser Rechner erkennt und zeigt ihn dennoch genau an. Weitere Antworten finden Sie in unserer ',
    leapFaqLink: 'Mondalter-FAQ',
    leapBodySuffix: '.',
    ctaHeading: 'Bereit, Ihr Mondalter zu prüfen?',
    ctaBody: 'Geben Sie Ihr Geburtsdatum für eine sofortige Aufschlüsselung ein.',
    ctaBtn: 'Mondalter-Rechner öffnen',
  },
  about: {
    seoTitle: 'Über uns — Chinesischer Mondalter-Rechner',
    seoDescription:
      'Erfahren Sie mehr über chineselunaragecalculator.com, unsere präzise Xūsuì-Berechnung und das datenschutzfreundliche statische Design.',
    breadcrumb: 'Über uns',
    eyebrow: 'Über uns',
    h1: 'Über den Chinesischen Mondalter-Rechner',
    lead: 'chineselunaragecalculator.com ist ein fokussiertes Referenzwerkzeug zur genauen Berechnung des traditionellen chinesischen Mondalters (虚岁, Xūsuì).',
    whyHeading: 'Warum wir dieses Tool entwickelt haben',
    whyP1: 'Viele Online-Rechner addieren pauschal 1 zum gregorianischen Alter. Das ist bei Geburten im Januar oder Februar oder rund um das chinesische Neujahr oft falsch.',
    whyP2Prefix:
      'Unser Rechner nutzt lunar-javascript für die exakte Kalenderumrechnung und wendet die Xūsuì-Regeln getrennt an. Lesen Sie die vollständige ',
    whyMethodLink: 'Berechnungsmethode',
    whyOr: ' oder besuchen Sie die ',
    whyFaqLink: 'häufig gestellten Fragen',
    privacyHeading: 'Schnell und datenschutzfreundlich',
    privacyBody:
      'Die gesamte Website ist statisch. Alle Berechnungen laufen direkt in Ihrem Browser ab—Ihre Daten werden niemals an einen Server gesendet.',
    ctaCalc: 'Rechner verwenden',
    ctaContact: 'Kontakt',
  },
  contact: {
    seoTitle: 'Kontakt — Chinesischer Mondalter-Rechner',
    seoDescription:
      'Kontaktieren Sie chineselunaragecalculator.com bei Fragen zu Kalender-Grenzfällen oder Verbesserungsvorschlägen.',
    breadcrumb: 'Kontakt',
    eyebrow: 'Kontakt',
    h1: 'Kontakt',
    leadPrefix:
      'Haben Sie eine Frage zu einer Neujahrsgrenze oder Feedback? Schreiben Sie uns per E-Mail oder werfen Sie einen Blick in die ',
    leadFaqLink: 'FAQ',
    leadSuffix: '.',
    cardEyebrow: 'Direkte E-Mail',
    cardHeading: 'E-Mail-Support',
    cardIntro: 'Senden Sie Ihre Nachricht an:',
    copyEmail: 'E-Mail kopieren',
    copied: 'Kopiert',
    copyUnavailable: 'Kopieren nicht möglich',
    cardNote:
      'Bei Fragen zu einer Berechnung geben Sie bitte das getestete Geburts- und Stichtagsdatum an.',
    ctaBack: 'Zurück zum Rechner',
  },
  privacy: {
    seoTitle: 'Datenschutz — Chinesischer Mondalter-Rechner',
    seoDescription:
      'Datenschutzerklärung von chineselunaragecalculator.com: Alle Berechnungen erfolgen lokal im Browser ohne Datenerfassung.',
    eyebrow: 'Rechtliches',
    h1: 'Datenschutzerklärung',
    effectiveDate: 'Stand: 17. Dezember 2026',
    sections: [
      {
        title: '1. Lokale Berechnungen im Browser',
        body: 'chineselunaragecalculator.com ist eine statische Website. Alle Kalenderumrechnungen und Altersberechnungen finden lokal in Ihrem Browser statt. Es werden keine Geburtsdaten übertragen oder gespeichert.',
      },
      {
        title: '2. URL-Parameter',
        body: 'Bei einer Berechnung kann die URL aktualisiert werden (z. B. ?dob=1990-01-26), damit Sie Ergebnisse speichern oder teilen können.',
      },
      {
        title: '3. Cookies und Tracking',
        body: 'Diese Website setzt keine Werbe-Cookies oder Tracking-Pixel. Das Webhosting kann lediglich aggregierte Zugriffsprotokolle aus Sicherheitsgründen erfassen.',
      },
      {
        title: '4. Kontakt',
        body: 'Bei Fragen zum Datenschutz schreiben Sie an ',
        isContact: true,
      },
    ],
  },
  terms: {
    seoTitle: 'Nutzungsbedingungen — Chinesischer Mondalter-Rechner',
    seoDescription:
      'Nutzungsbedingungen für chineselunaragecalculator.com und den chinesischen Mondalter-Rechner.',
    eyebrow: 'Rechtliches',
    h1: 'Nutzungsbedingungen',
    effectiveDate: 'Stand: 17. Dezember 2026',
    sections: [
      {
        title: '1. Informationszweck',
        body: 'chineselunaragecalculator.com bietet Berechnungen des traditionellen chinesischen Mondalters (虚岁, Xūsuì) ausschließlich zu Informations- und Kulturzwecken und nicht als amtlichen Altersnachweis.',
      },
      {
        title: '2. Unterstützter Datumsbereich',
        body: 'Kalenderumrechnungen werden vom 1. Januar 1900 bis 31. Dezember 2100 über lunar-javascript unterstützt. Die Nutzung erfolgt ohne Gewähr.',
      },
      {
        title: '3. Zulässige Nutzung',
        body: 'Sie verpflichten sich, die Website oder deren Infrastruktur nicht zu stören oder unbefugt darauf zuzugreifen.',
      },
      {
        title: '4. Kontakt',
        body: 'Fragen zu diesen Nutzungsbedingungen richten Sie bitte an ',
        isContact: true,
      },
    ],
  },
  notFound: {
    seoTitle: 'Seite nicht gefunden (404) — Chinesischer Mondalter-Rechner',
    seoDescription: 'Die angeforderte Seite wurde auf chineselunaragecalculator.com nicht gefunden.',
    eyebrow: 'Fehler 404',
    h1: 'Seite nicht gefunden',
    body: 'Die gesuchte Seite existiert nicht oder wurde verschoben. Kehren Sie zum Mondalter-Rechner zurück oder lesen Sie unsere Leitfäden.',
    ctaHome: 'Zum Mondalter-Rechner',
    ctaMethod: 'Funktionsweise',
    ctaFaq: 'FAQ',
  },
};
