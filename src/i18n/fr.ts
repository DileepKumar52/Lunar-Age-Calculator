import type { TranslationDictionary } from './types.ts';

export const fr: TranslationDictionary = {
  siteName: 'Calculateur d’Âge Lunaire Chinois',
  brandShort: 'Âge Lunaire',
  skipToContent: 'Aller au contenu principal',
  nav: {
    primaryNavLabel: 'Navigation principale',
    mobileNavLabel: 'Navigation mobile',
    calculator: 'Calculateur',
    howItWorks: 'Fonctionnement',
    faq: 'FAQ',
    about: 'À propos',
    contact: 'Contact',
    languageLabel: 'Choisir la langue',
    toggleTheme: 'Changer de thème',
    switchToLight: 'Passer en mode clair',
    switchToDark: 'Passer en mode sombre',
    toggleMenu: 'Ouvrir le menu',
  },
  footer: {
    description:
      'Calcul précis de l’âge lunaire chinois traditionnel (虚岁, Xūsuì) avec gestion exacte du Nouvel An chinois.',
    guidesHeading: 'Calculateur et Guides',
    legalHeading: 'Support et Mentions',
    homeLink: 'Calculateur d’Âge Lunaire',
    howItWorksLink: 'Comment fonctionne l’âge lunaire',
    faqLink: 'Foire aux questions',
    aboutLink: 'À propos',
    contactLink: 'Contact',
    privacyLink: 'Politique de confidentialité',
    termsLink: 'Conditions d’utilisation',
    copyright: 'chineselunaragecalculator.com. Tous les calculs s’effectuent localement.',
    poweredBy: 'Conversions calendaires par lunar-javascript',
  },
  calculator: {
    eyebrow: 'Calculateur',
    heading: 'Calculez votre âge lunaire chinois',
    rangeLabel: 'Plage : 1900–2100',
    birthDateLabel: 'Date de naissance',
    birthDateHelp: 'Date de naissance grégorienne (solaire)',
    targetDateLabel: 'Calculer à la date du',
    targetDateHelp: 'Par défaut : date du jour',
    useToday: 'Aujourd’hui',
    calculateBtn: 'Calculer l’âge lunaire',
    clearBtn: 'Effacer',
    tryBoundary: 'Tester une limite :',
    lunarAgeEyebrow: 'Âge lunaire chinois traditionnel (虚岁, Xūsuì)',
    suiUnit: 'sui (虚岁)',
    elapsedLabel: 'Écoulé dans la période d’âge traditionnelle en cours',
    westernAgeEyebrow: 'Âge occidental (周岁, Grégorien)',
    westernBreakdownLabel: 'Détail grégorien exact',
    copySummary: 'Copier le résumé',
    copied: 'Copié',
    copyUnavailable: 'Copie impossible',
    lunarDobLabel: 'Date de naissance lunaire',
    zodiacLabel: 'Zodiaque et Tige-Branche de naissance',
    nextCnyLabel: 'Prochain changement d’âge lunaire',
    leapPrefix: 'intercalaire ',
    units: {
      year: ['an', 'ans'],
      month: ['mois', 'mois'],
      lunarMonth: ['mois lunaire', 'mois lunaires'],
      week: ['semaine', 'semaines'],
      day: ['jour', 'jours'],
    },
    zodiacs: {
      鼠: 'Rat',
      牛: 'Bœuf',
      虎: 'Tigre',
      兔: 'Lapin',
      龙: 'Dragon',
      蛇: 'Serpent',
      马: 'Cheval',
      羊: 'Chèvre',
      猴: 'Singe',
      鸡: 'Coq',
      狗: 'Chien',
      猪: 'Cochon',
    },
    templates: {
      lunarDate: 'Année lunaire {year}, Mois {leap}{month}, Jour {day} ({zhMonth}月{zhDay})',
      zodiacDisplay: '{zodiac} ({ganZhi} · {zodiacZh})',
      nextCny: '{date} (passe à {nextAge})',
      periodFromCny: 'Écoulé depuis le Nouvel An chinois ({date}) de l’année lunaire {lunarYear}.',
      periodFromBirth: 'Écoulé depuis votre naissance lunaire ({date}) en année lunaire {lunarYear}.',
      ageDiff: 'L’âge lunaire traditionnel dépasse l’âge occidental de {diff} le {date}.',
      boundaryBefore:
        'Le Nouvel An chinois de {year} a eu lieu le {cnyDate}. Comme votre naissance ({birthDate}) précède cette date, votre année lunaire de naissance est {lunarYear} ({zodiac}).',
      boundaryOnOrAfter:
        'Le Nouvel An chinois de {year} a eu lieu le {cnyDate}. Comme votre naissance ({birthDate}) a eu lieu le jour même ou après, votre année lunaire de naissance est {lunarYear} ({zodiac}).',
      summaryTitleLunar: 'Âge lunaire chinois traditionnel (Xūsuì) : {age} sui (écoulé : {elapsed})',
      summaryTitleWestern: 'Âge occidental (Grégorien) : {breakdown}',
      summaryBirth: 'Date de naissance : {date}',
      summaryLunarBirth: 'Date lunaire : Année {year}, {leap}Mois {month}, Jour {day} ({zodiac})',
      summaryAsOf: 'Date de référence : {date}',
    },
    errors: {
      MISSING_BIRTH_DATE: 'Veuillez saisir votre date de naissance pour calculer votre âge lunaire.',
      INVALID_BIRTH_DATE: 'Veuillez saisir une date de naissance valide (AAAA-MM-JJ).',
      INVALID_TARGET_DATE: 'Veuillez saisir une date de calcul valide (AAAA-MM-JJ).',
      OUT_OF_RANGE_BIRTH_DATE: 'Les années de naissance prises en charge vont de 1900 à 2100.',
      OUT_OF_RANGE_TARGET_DATE: 'Les années de calcul prises en charge vont de 1900 à 2100.',
      BIRTH_AFTER_TARGET: 'La date de naissance ne peut pas être postérieure à la date de calcul.',
    },
  },
  home: {
    seoTitle: 'Calculateur d’Âge Lunaire Chinois — Par Date de Naissance (虚岁)',
    seoDescription:
      'Calculateur gratuit d’âge lunaire chinois par date de naissance. Découvrez votre âge traditionnel 虚岁 (Xūsuì) pour 2026 avec les dates exactes du Nouvel An chinois.',
    appDescription:
      'Calculateur d’âge lunaire chinois par date de naissance : âge traditionnel 虚岁 (Xūsuì) et âge occidental exact.',
    heroEyebrow: 'Âge Traditionnel Chinois · 虚岁 / Xūsuì',
    h1: 'Calculateur d’Âge Lunaire',
    heroIntro:
      'Utilisez ce Calculateur d’Âge Lunaire Chinois par date de naissance pour connaître votre âge traditionnel 虚岁 (Xūsuì) et votre âge occidental exact—mis à jour pour 2026 (Année du Cheval, 丙午) selon le Nouvel An chinois.',
    rulesEyebrow: 'Règles de Calcul',
    rulesHeading: 'Différence entre âge lunaire chinois et âge occidental',
    rulesLead:
      'Contrairement à un calculateur d’âge occidental basé sur les années solaires révolues, la tradition est-asiatique compte les années du calendrier lunaire chinois.',
    rules: [
      {
        num: '01',
        title: '1 an à la naissance',
        body: 'Un nouveau-né a déjà 1 an (一岁) le jour de sa naissance, en tenant compte du temps passé dans le ventre maternel.',
      },
      {
        num: '02',
        title: 'Passage au Nouvel An chinois',
        body: 'Chacun gagne 1 an lors du Nouvel An chinois (春节), comme le 17 février 2026, et non le jour de son anniversaire personnel.',
      },
      {
        num: '03',
        title: '1 ou 2 ans de plus',
        body: 'Votre âge lunaire chinois est toujours supérieur de 1 ou 2 ans à votre âge international (occidental).',
      },
    ],
    boundaryEyebrow: 'Précision des Limites',
    boundaryHeading: 'Pourquoi la limite du Nouvel An chinois est essentielle',
    boundaryLead:
      'Le Nouvel An chinois tombant entre le 21 janvier et le 20 février, deux personnes nées à un jour d’intervalle peuvent appartenir à des années lunaires et des signes différents.',
    tableHeaders: [
      'Date Grégorienne',
      'Nouvel An Chinois (1990)',
      'Année Lunaire',
      'Âge Lunaire le 27 janv. 1990',
    ],
    tableRows: [
      ['26 janv. 1990', '27 janv. 1990', '1989 (Serpent)', '2 ans'],
      ['27 janv. 1990', '27 janv. 1990', '1990 (Cheval)', '1 an'],
    ],
    ctaMethod: 'Voir la Méthode de Calcul',
    ctaFaq: 'Consulter la FAQ',
    faqEyebrow: 'FAQ',
    faqHeading: 'Foire aux Questions',
    faqLeadPrefix:
      'Réponses claires sur le calcul de l’âge lunaire chinois traditionnel (虚岁, Xūsuì) par date de naissance, le Nouvel An chinois et l’âge occidental. Voir la méthode détaillée sur ',
    faqLeadLink: 'Fonctionnement',
    faqLeadSuffix: '.',
    faqs: [
      {
        question: 'Quel est mon âge lunaire chinois (虚岁 / Xūsuì) et quel âge ai-je en années lunaires ?',
        answer:
          'Votre âge lunaire chinois (虚岁, Xūsuì) compte le nombre d’années lunaires chinoises vécues. On commence à 1 sui à la naissance et on ajoute 1 an à chaque Nouvel An chinois, soit toujours 1 ou 2 ans de plus que l’âge occidental. Saisissez votre date de naissance ci-dessus pour obtenir votre âge en sui et la durée écoulée en mois, semaines et jours lunaires.',
      },
      {
        question: 'Qu’est-ce qu’un calculateur d’âge lunaire et comment trouver mon âge par date de naissance ?',
        answer:
          'Un calculateur d’âge lunaire convertit votre date de naissance grégorienne et une date cible dans le calendrier luni-solaire chinois pour calculer votre âge Xūsuì. Sélectionnez votre date de naissance et la date souhaitée pour afficher simultanément les deux systèmes.',
      },
      {
        question: 'Quelle est la formule de l’âge lunaire chinois par rapport à l’âge occidental ?',
        answer:
          'La formule traditionnelle est : Âge lunaire = (Année lunaire cible − Année lunaire de naissance) + 1. L’âge occidental (grégorien) compte quant à lui les années, mois, semaines et jours calendaires complets écoulés depuis la naissance.',
      },
      {
        question: 'En quelle année lunaire chinoise sommes-nous (2026) ?',
        answer:
          'L’année lunaire chinoise 2026 est l’Année du Cheval (丙午), qui a débuté le 17 février 2026 et s’achève le 5 février 2027. Toute date grégorienne antérieure au 17 février 2026 appartient à l’année lunaire précédente.',
      },
      {
        question: 'Comment calcule-t-on une année lunaire chinoise ?',
        answer:
          'Une année lunaire chinoise commence au Nouvel An chinois (entre le 21 janvier et le 20 février) et se termine la veille du Nouvel An suivant. Les mois lunaires comptant 29 ou 30 jours, notre calculateur s’appuie sur les règles astronomiques de lunar-javascript.',
      },
      {
        question: 'Pourquoi mon âge lunaire chinois a-t-il 1 ou 2 ans de plus que mon âge occidental ?',
        answer:
          'Deux règles expliquent cet écart : on compte 1 an dès la naissance, et tout le monde vieillit d’un an au Nouvel An chinois plutôt qu’à son anniversaire. Avant votre anniversaire—ou si vous êtes né juste avant le Nouvel An chinois—l’écart est de 2 ans ; sinon il est de 1 an.',
      },
      {
        question: 'Quelle est la différence entre un anniversaire lunaire et un anniversaire grégorien ?',
        answer:
          'L’anniversaire grégorien tombe à la même date solaire chaque année. L’anniversaire lunaire correspond au même mois et au même jour lunaires, ce qui décale sa date grégorienne chaque année (l’année lunaire durant 354–355 jours, ou 383–385 jours avec un mois intercalaire).',
      },
      {
        question: 'Comment calculer l’âge lunaire de la mère pour le calendrier chinois de prédiction du sexe ?',
        answer:
          'Dans le folklore chinois traditionnel, le tableau chinois de prédiction du sexe utilise l’âge lunaire (虚岁) de la mère à la conception et le mois lunaire de conception. Indiquez la date de naissance de la mère et réglez la date de calcul sur la date de conception. Ce tableau relève uniquement de la tradition culturelle et n’a aucune validité scientifique ou médicale.',
      },
      {
        question: 'Les mois intercalaires chinois modifient-ils l’âge lunaire ?',
        answer:
          'Non. Un mois intercalaire (闰月) est inséré au sein d’une même année lunaire tous les 2 à 3 ans pour rester aligné sur les saisons. Il ne modifie pas l’année lunaire utilisée pour Xūsuì, mais notre outil le prend bien en compte dans le décompte des mois lunaires écoulés.',
      },
      {
        question: 'Quelle est la précision du calendrier lunaire utilisé ?',
        answer:
          'Les conversions reposent sur lunar-javascript, qui modélise le calendrier luni-solaire chinois traditionnel (dates du Nouvel An chinois, mois de 29/30 jours, mois intercalaires et cycle sexagésimal 干支) de 1900 à 2100.',
      },
      {
        question: 'Ma date de naissance est-elle enregistrée sur un serveur ?',
        answer:
          'Non. Tous les calculs s’exécutent localement dans votre navigateur. Vos dates ne sont jamais transmises ni stockées sur un serveur.',
      },
    ],
  },
  howItWorks: {
    seoTitle: 'Fonctionnement de l’Âge Lunaire Chinois (虚岁 / Xūsuì)',
    seoDescription:
      'Découvrez la formule exacte de l’âge lunaire chinois traditionnel (虚岁 / Xūsuì), les limites du Nouvel An chinois et les mois intercalaires.',
    breadcrumb: 'Fonctionnement',
    eyebrow: 'Méthode de Calcul',
    h1: 'Comment fonctionne l’âge lunaire chinois traditionnel',
    lead: 'Le calcul traditionnel chinois, appelé Xūsuì (虚岁), compte le nombre d’années du calendrier lunaire chinois traversées par une personne.',
    formulaEyebrow: 'Formule',
    formulaHeading: 'Le calcul en deux étapes',
    formulaIntro: 'Un calcul exact sépare la conversion calendaire de l’arithmétique d’âge :',
    steps: [
      {
        num: 'Étape 01',
        title: 'Convertir les deux dates dans le calendrier lunaire chinois',
        body: 'Votre date de naissance grégorienne et la date cible sont converties en années lunaires chinoises. Toute date antérieure au Nouvel An chinois appartient à l’année lunaire précédente.',
      },
      {
        num: 'Étape 02',
        title: 'Appliquer la formule Xūsuì',
        body: 'Une fois les deux années lunaires connues, la formule est :',
        formula: 'Âge Lunaire = (Année Lunaire Cible − Année Lunaire de Naissance) + 1',
        note: 'L’ajout de 1 reflète la convention traditionnelle selon laquelle un nouveau-né a 1 an à la naissance.',
      },
    ],
    comparisonEyebrow: 'Comparaison',
    comparisonHeading: 'Xūsuì (虚岁) vs Zhōusuì (周岁)',
    comparisonHeaders: ['Critère', 'Âge Lunaire Chinois (虚岁)', 'Âge Occidental (周岁)'],
    comparisonRows: [
      ['Âge à la naissance', '1 an', '0 an'],
      ['Moment du changement', 'Chaque Nouvel An chinois', 'Chaque anniversaire personnel'],
      ['Base calendaire', 'Calendrier luni-solaire chinois', 'Calendrier solaire grégorien'],
      ['Écart habituel', '1 ou 2 ans de plus', 'Référence (0)'],
    ],
    leapEyebrow: 'Cas Particuliers',
    leapHeading: 'Qu’en est-il des mois intercalaires chinois ?',
    leapBodyPrefix:
      'Le calendrier luni-solaire ajoute un mois intercalaire (闰月) tous les 2 à 3 ans au sein de la même année lunaire. Il ne modifie donc pas votre âge Xūsuì, mais notre calculateur l’affiche avec exactitude. Consultez notre ',
    leapFaqLink: 'FAQ sur l’âge lunaire',
    leapBodySuffix: ' pour en savoir plus.',
    ctaHeading: 'Prêt à calculer votre âge lunaire ?',
    ctaBody: 'Saisissez votre date de naissance pour un résultat détaillé.',
    ctaBtn: 'Ouvrir le Calculateur',
  },
  about: {
    seoTitle: 'À propos — Calculateur d’Âge Lunaire Chinois',
    seoDescription:
      'Découvrez chineselunaragecalculator.com, notre calculateur d’âge lunaire chinois (虚岁 / Xūsuì) précis et respectueux de la vie privée.',
    breadcrumb: 'À propos',
    eyebrow: 'À propos',
    h1: 'À propos du Calculateur d’Âge Lunaire Chinois',
    lead: 'chineselunaragecalculator.com est un outil dédié conçu pour calculer votre âge lunaire chinois traditionnel (虚岁, Xūsuì) avec exactitude et sobriété.',
    whyHeading: 'Pourquoi cet outil',
    whyP1: 'De nombreux calculateurs ajoutent simplement 1 à l’âge grégorien. Ce raccourci est souvent faux pour les personnes nées en janvier ou février ou autour du Nouvel An chinois.',
    whyP2Prefix:
      'Notre outil convertit votre date de naissance via lunar-javascript et applique séparément les règles traditionnelles Xūsuì. Consultez la ',
    whyMethodLink: 'méthode de calcul',
    whyOr: ' ou parcourez la ',
    whyFaqLink: 'foire aux questions',
    privacyHeading: 'Rapidité et confidentialité',
    privacyBody:
      'Le site est entièrement statique et léger. Chaque calcul s’exécute dans votre navigateur : votre date de naissance n’est jamais envoyée ni enregistrée sur un serveur.',
    ctaCalc: 'Utiliser le Calculateur',
    ctaContact: 'Nous Contacter',
  },
  contact: {
    seoTitle: 'Contact — Calculateur d’Âge Lunaire Chinois',
    seoDescription:
      'Contactez chineselunaragecalculator.com pour signaler un cas particulier ou poser une question.',
    breadcrumb: 'Contact',
    eyebrow: 'Contact',
    h1: 'Contact',
    leadPrefix:
      'Une question sur le Nouvel An chinois ou une remarque ? Écrivez-nous par e-mail ou consultez notre ',
    leadFaqLink: 'FAQ',
    leadSuffix: ' pour des réponses rapides.',
    cardEyebrow: 'E-mail Direct',
    cardHeading: 'Support par E-mail',
    cardIntro: 'Envoyez votre message à :',
    copyEmail: 'Copier l’e-mail',
    copied: 'Copié',
    copyUnavailable: 'Copie impossible',
    cardNote:
      'Pour toute question sur un calcul, merci d’indiquer la date de naissance grégorienne et la date cible testées.',
    ctaBack: 'Retour au Calculateur',
  },
  privacy: {
    seoTitle: 'Politique de confidentialité — Calculateur d’Âge Lunaire Chinois',
    seoDescription:
      'Consultez la politique de confidentialité de chineselunaragecalculator.com. Tous les calculs restent locaux dans votre navigateur.',
    eyebrow: 'Mentions Légales',
    h1: 'Politique de confidentialité',
    effectiveDate: 'Date d’entrée en vigueur : 17 décembre 2026',
    sections: [
      {
        title: '1. Calculs locaux dans le navigateur',
        body: 'chineselunaragecalculator.com est un site statique. Toutes les conversions et tous les calculs s’effectuent localement dans votre navigateur sans transmission ni stockage sur serveur.',
      },
      {
        title: '2. Paramètres d’URL',
        body: 'Lors d’un calcul, la page peut mettre à jour l’URL (par exemple ?dob=1990-01-26) pour faciliter le partage ou l’ajout aux favoris.',
      },
      {
        title: '3. Cookies et suivi',
        body: 'Ce site n’utilise ni cookies publicitaires ni traceurs. L’hébergement peut conserver des journaux techniques agrégés pour assurer la sécurité et la fiabilité.',
      },
      {
        title: '4. Contact',
        body: 'Pour toute question relative à la confidentialité, écrivez à ',
        isContact: true,
      },
    ],
  },
  terms: {
    seoTitle: 'Conditions d’utilisation — Calculateur d’Âge Lunaire Chinois',
    seoDescription:
      'Conditions d’utilisation de chineselunaragecalculator.com et de ses outils de calcul d’âge lunaire.',
    eyebrow: 'Mentions Légales',
    h1: 'Conditions d’utilisation',
    effectiveDate: 'Date d’entrée en vigueur : 17 décembre 2026',
    sections: [
      {
        title: '1. Usage informatif',
        body: 'chineselunaragecalculator.com fournit des calculs d’âge lunaire chinois (虚岁, Xūsuì) à titre purement informatif et culturel. Ils ne constituent pas une preuve légale d’âge.',
      },
      {
        title: '2. Plage de dates prise en charge',
        body: 'Les conversions couvrent la période du 1er janvier 1900 au 31 décembre 2100 via lunar-javascript. Le site est fourni « en l’état », sans garantie.',
      },
      {
        title: '3. Usage acceptable',
        body: 'Vous vous engagez à ne pas perturber ni tenter d’accéder sans autorisation au site ou à son infrastructure.',
      },
      {
        title: '4. Contact',
        body: 'Pour toute question sur ces conditions, écrivez à ',
        isContact: true,
      },
    ],
  },
  notFound: {
    seoTitle: 'Page introuvable (404) — Calculateur d’Âge Lunaire Chinois',
    seoDescription: 'La page demandée est introuvable sur chineselunaragecalculator.com.',
    eyebrow: 'Erreur 404',
    h1: 'Page introuvable',
    body: 'La page recherchée n’existe pas ou a été déplacée. Vous pouvez revenir au calculateur ou consulter nos guides.',
    ctaHome: 'Aller au Calculateur',
    ctaMethod: 'Fonctionnement',
    ctaFaq: 'FAQ',
  },
};
