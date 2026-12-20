import type { TranslationDictionary } from './types.ts';

export const es: TranslationDictionary = {
  siteName: 'Calculadora de Edad Lunar China',
  brandShort: 'Edad Lunar',
  skipToContent: 'Ir al contenido principal',
  nav: {
    primaryNavLabel: 'Navegación principal',
    mobileNavLabel: 'Navegación móvil',
    calculator: 'Calculadora',
    howItWorks: 'Cómo Funciona',
    faq: 'Preguntas',
    about: 'Acerca de',
    contact: 'Contacto',
    languageLabel: 'Seleccionar idioma',
    toggleTheme: 'Cambiar tema de color',
    switchToLight: 'Cambiar a modo claro',
    switchToDark: 'Cambiar a modo oscuro',
    toggleMenu: 'Abrir menú de navegación',
  },
  footer: {
    description:
      'Cálculo preciso de la edad lunar china tradicional (虚岁, Xūsuì) con manejo exacto del Año Nuevo Chino.',
    guidesHeading: 'Calculadora y Guías',
    legalHeading: 'Soporte y Legal',
    homeLink: 'Calculadora de Edad Lunar',
    howItWorksLink: 'Cómo Funciona la Edad Lunar',
    faqLink: 'Preguntas Frecuentes',
    aboutLink: 'Acerca de Nosotros',
    contactLink: 'Contacto',
    privacyLink: 'Política de Privacidad',
    termsLink: 'Términos y Condiciones',
    copyright: 'chineselunaragecalculator.com. Todos los cálculos se ejecutan en tu navegador.',
    poweredBy: 'Conversión de calendario con lunar-javascript',
  },
  calculator: {
    eyebrow: 'Calculadora',
    heading: 'Calcula Tu Edad Lunar China',
    rangeLabel: 'Rango: 1900–2100',
    birthDateLabel: 'Fecha de Nacimiento',
    birthDateHelp: 'Fecha de nacimiento gregoriana (solar)',
    targetDateLabel: 'Calcular a Fecha de',
    targetDateHelp: 'Por defecto es la fecha de hoy',
    useToday: 'Usar Hoy',
    calculateBtn: 'Calcular Edad Lunar',
    clearBtn: 'Limpiar',
    tryBoundary: 'Probar límite:',
    lunarAgeEyebrow: 'Edad Lunar China Tradicional (虚岁, Xūsuì)',
    suiUnit: 'sui (虚岁)',
    elapsedLabel: 'Transcurrido en el período de edad tradicional actual',
    westernAgeEyebrow: 'Edad Occidental (周岁, Gregoriana)',
    westernBreakdownLabel: 'Desglose gregoriano exacto',
    copySummary: 'Copiar Resumen',
    copied: 'Copiado',
    copyUnavailable: 'Copia no disponible',
    lunarDobLabel: 'Fecha Lunar de Nacimiento',
    zodiacLabel: 'Signo del Zodiaco y Tronco-Rama',
    nextCnyLabel: 'Próximo Cambio de Edad Lunar',
    leapPrefix: 'Bisiesto ',
    units: {
      year: ['año', 'años'],
      month: ['mes', 'meses'],
      lunarMonth: ['mes lunar', 'meses lunares'],
      week: ['semana', 'semanas'],
      day: ['día', 'días'],
    },
    zodiacs: {
      鼠: 'Rata',
      牛: 'Buey',
      虎: 'Tigre',
      兔: 'Conejo',
      龙: 'Dragón',
      蛇: 'Serpiente',
      马: 'Caballo',
      羊: 'Cabra',
      猴: 'Mono',
      鸡: 'Gallo',
      狗: 'Perro',
      猪: 'Cerdo',
    },
    templates: {
      lunarDate: 'Año lunar {year}, Mes {leap}{month}, Día {day} ({zhMonth}月{zhDay})',
      zodiacDisplay: '{zodiac} ({ganZhi} · {zodiacZh})',
      nextCny: '{date} (cumple {nextAge})',
      periodFromCny: 'Transcurrido desde el Año Nuevo Chino ({date}) del año lunar {lunarYear}.',
      periodFromBirth: 'Transcurrido desde tu fecha lunar de nacimiento ({date}) en el año lunar {lunarYear}.',
      ageDiff: 'La edad lunar tradicional es {diff} mayor que la edad occidental el {date}.',
      boundaryBefore:
        'El Año Nuevo Chino de {year} cayó el {cnyDate}. Como tu fecha de nacimiento ({birthDate}) fue anterior al Año Nuevo Chino, tu año lunar de nacimiento es {lunarYear} ({zodiac}).',
      boundaryOnOrAfter:
        'El Año Nuevo Chino de {year} cayó el {cnyDate}. Como tu fecha de nacimiento ({birthDate}) fue en o después del Año Nuevo Chino, tu año lunar de nacimiento es {lunarYear} ({zodiac}).',
      summaryTitleLunar: 'Edad Lunar China Tradicional (Xūsuì): {age} sui (transcurrido: {elapsed})',
      summaryTitleWestern: 'Edad Occidental (Gregoriana): {breakdown}',
      summaryBirth: 'Fecha de nacimiento: {date}',
      summaryLunarBirth: 'Fecha lunar de nacimiento: Año {year}, {leap}Mes {month}, Día {day} ({zodiac})',
      summaryAsOf: 'Fecha de cálculo: {date}',
    },
    errors: {
      MISSING_BIRTH_DATE: 'Ingresa tu fecha de nacimiento para calcular tu edad lunar china.',
      INVALID_BIRTH_DATE: 'Ingresa una fecha de nacimiento válida (AAAA-MM-DD).',
      INVALID_TARGET_DATE: 'Ingresa una fecha de cálculo válida (AAAA-MM-DD).',
      OUT_OF_RANGE_BIRTH_DATE: 'Los años de nacimiento compatibles van de 1900 a 2100.',
      OUT_OF_RANGE_TARGET_DATE: 'Los años de cálculo compatibles van de 1900 a 2100.',
      BIRTH_AFTER_TARGET: 'La fecha de nacimiento no puede ser posterior a la fecha de cálculo.',
    },
  },
  home: {
    seoTitle: 'Calculadora de Edad Lunar China — Por Fecha de Nacimiento (虚岁)',
    seoDescription:
      'Calculadora gratuita de edad lunar china por fecha de nacimiento. Descubre tu edad tradicional 虚岁 (Xūsuì) para 2026 con límites exactos del Año Nuevo Chino.',
    appDescription:
      'Calculadora de Edad Lunar China por fecha de nacimiento. Calcula tu edad china tradicional (虚岁 / Xūsuì) y edad occidental exacta.',
    heroEyebrow: 'Edad Tradicional China · 虚岁 / Xūsuì',
    h1: 'Calculadora de Edad Lunar',
    heroIntro:
      'Usa esta Calculadora de Edad Lunar China por fecha de nacimiento para conocer tu edad tradicional 虚岁 (Xūsuì) junto con tu edad occidental exacta—actualizada para 2026 (Año del Caballo, 丙午) con límites precisos del Año Nuevo Chino.',
    rulesEyebrow: 'Reglas de Cómputo',
    rulesHeading: 'En qué se diferencia la edad lunar china de la occidental',
    rulesLead:
      'A diferencia de una calculadora de edad occidental que cuenta años solares cumplidos, el sistema tradicional de Asia Oriental cuenta años del calendario lunar chino.',
    rules: [
      {
        num: '01',
        title: '1 año al nacer',
        body: 'Un recién nacido comienza con 1 año (一岁) el día de su nacimiento, considerando el tiempo en el vientre.',
      },
      {
        num: '02',
        title: 'Suma en el Año Nuevo Chino',
        body: 'Todas las personas suman 1 año en el Año Nuevo Chino (春节), como el 17 de febrero de 2026, y no en su cumpleaños personal.',
      },
      {
        num: '03',
        title: '1 o 2 años mayor',
        body: 'Tu edad lunar china es siempre 1 o 2 años mayor que tu edad internacional (occidental), según la fecha del Año Nuevo Chino.',
      },
    ],
    boundaryEyebrow: 'Precisión de Límites',
    boundaryHeading: 'Por qué importa el límite del Año Nuevo Chino',
    boundaryLead:
      'Como el Año Nuevo Chino cae entre el 21 de enero y el 20 de febrero, dos personas nacidas con un día de diferencia en enero o febrero pueden tener distinto año lunar y signo del zodiaco.',
    tableHeaders: [
      'Fecha Gregoriana',
      'Año Nuevo Chino (1990)',
      'Año Lunar de Nacimiento',
      'Edad Lunar el 27 ene 1990',
    ],
    tableRows: [
      ['26 ene 1990', '27 ene 1990', '1989 (Serpiente)', '2 años'],
      ['27 ene 1990', '27 ene 1990', '1990 (Caballo)', '1 año'],
    ],
    ctaMethod: 'Ver Método de Cálculo',
    ctaFaq: 'Ver Preguntas Frecuentes',
    faqEyebrow: 'Preguntas Frecuentes',
    faqHeading: 'Preguntas Frecuentes',
    faqLeadPrefix:
      'Respuestas claras sobre el cálculo de la edad lunar china tradicional (虚岁, Xūsuì) por fecha de nacimiento, el Año Nuevo Chino y su comparación con la edad occidental. Para ver la fórmula paso a paso, visita ',
    faqLeadLink: 'Cómo Funciona',
    faqLeadSuffix: '.',
    faqs: [
      {
        question: '¿Cuál es mi edad lunar china (虚岁 / Xūsuì) y cuántos años tengo en años lunares?',
        answer:
          'Tu edad lunar china (虚岁, Xūsuì) es tu edad tradicional contada por años del calendario lunar chino en lugar de años solares cumplidos. Empiezas con 1 sui al nacer y sumas 1 año cada Año Nuevo Chino, por lo que es siempre 1 o 2 años mayor que tu edad occidental. Ingresa tu fecha de nacimiento en nuestra calculadora para ver tus sui completos y los meses, semanas y días lunares transcurridos.',
      },
      {
        question: '¿Qué es una Calculadora de Edad Lunar y cómo calculo mi edad lunar por fecha de nacimiento?',
        answer:
          'Una Calculadora de Edad Lunar convierte tu fecha de nacimiento gregoriana y una fecha objetivo al calendario lunisolar chino para calcular tu edad Xūsuì. Solo selecciona tu fecha de nacimiento y la fecha actual (u otra fecha) para obtener automáticamente ambos cálculos.',
      },
      {
        question: '¿Cuál es la fórmula para calcular la edad lunar china frente a la edad occidental?',
        answer:
          'La fórmula de la edad lunar china tradicional es: Edad Lunar = (Año Lunar Objetivo − Año Lunar de Nacimiento) + 1. En cambio, la edad occidental (gregoriana) cuenta los años, meses, semanas y días calendario completos desde tu nacimiento.',
      },
      {
        question: '¿En qué año lunar chino estamos (2026)?',
        answer:
          'El año lunar chino 2026 es el Año del Caballo (丙午), que comenzó en el Año Nuevo Chino (17 de febrero de 2026) y termina el 5 de febrero de 2027. Cualquier fecha de 2026 anterior al 17 de febrero pertenece al año lunar anterior.',
      },
      {
        question: '¿Cómo se calcula un año lunar chino?',
        answer:
          'Un año lunar chino comienza el primer día del primer mes lunar (entre el 21 de enero y el 20 de febrero) y termina la víspera del siguiente Año Nuevo Chino. Como los meses lunares duran 29 o 30 días, no basta con restar años gregorianos; nuestra herramienta usa reglas astronómicas lunisolares mediante lunar-javascript.',
      },
      {
        question: '¿Por qué mi edad lunar china es 1 o 2 años mayor que mi edad occidental?',
        answer:
          'Dos reglas explican la diferencia: primero, el recién nacido tiene 1 año al nacer. Segundo, todos cumplen un año más en el Año Nuevo Chino y no en su cumpleaños personal. Antes de tu cumpleaños en un año dado—o si naciste justo antes del Año Nuevo Chino—tu edad lunar será 2 años mayor; de lo contrario, 1 año mayor.',
      },
      {
        question: '¿Cuál es la diferencia entre un cumpleaños lunar y un cumpleaños gregoriano?',
        answer:
          'El cumpleaños gregoriano cae siempre en la misma fecha solar cada año. El cumpleaños lunar cae en el mismo mes y día lunar, por lo que cambia de fecha gregoriana cada año debido a que el año lunar dura unos 354–355 días (o 383–385 en años con mes bisiesto).',
      },
      {
        question: '¿Cómo se calcula la edad lunar de la madre para la tabla china tradicional de género del bebé?',
        answer:
          'En el folclore chino tradicional, la Tabla China de Predicción de Género utiliza la edad lunar china (虚岁) de la madre en la concepción y el mes lunar correspondiente. Puedes calcularla ingresando la fecha de nacimiento de la madre y fijando la fecha de cálculo en la fecha de concepción. Ten en cuenta que estas tablas son una tradición cultural con fines de entretenimiento y carecen de validez científica o médica.',
      },
      {
        question: '¿Los meses bisiestos chinos afectan mi edad lunar?',
        answer:
          'No. Un mes bisiesto chino (闰月) es un mes adicional insertado dentro de un mismo año lunar cada 2 o 3 años para mantener la alineación con las estaciones. No altera el conteo del año lunar para Xūsuì, aunque nuestra calculadora lo incluye con precisión al contar los meses lunares transcurridos.',
      },
      {
        question: '¿Qué precisión tiene el calendario lunar chino de esta calculadora?',
        answer:
          'Las conversiones utilizan lunar-javascript, que modela el calendario lunisolar chino tradicional—incluyendo fechas exactas de Año Nuevo Chino, meses de 29 y 30 días, meses bisiestos y Troncos Celestiales y Ramas Terrestres (干支)—entre 1900 y 2100.',
      },
      {
        question: '¿Se guarda o envía mi fecha de nacimiento a algún servidor?',
        answer:
          'No. Todas las conversiones y cálculos se ejecutan localmente en tu navegador. Tu fecha de nacimiento nunca se envía ni almacena en ningún servidor.',
      },
    ],
  },
  howItWorks: {
    seoTitle: 'Cómo Funciona la Edad Lunar China (虚岁 / Xūsuì)',
    seoDescription:
      'Conoce la fórmula exacta de la edad lunar china tradicional (虚岁 / Xūsuì), los límites del Año Nuevo Chino, meses bisiestos y su comparación con la edad occidental.',
    breadcrumb: 'Cómo Funciona',
    eyebrow: 'Método de Cálculo',
    h1: 'Cómo Funciona la Edad Lunar China Tradicional',
    lead: 'El sistema tradicional chino, conocido como Xūsuì (虚岁), cuenta la cantidad de años del calendario lunar chino en los que una persona ha vivido.',
    formulaEyebrow: 'Fórmula',
    formulaHeading: 'El Cálculo en Dos Pasos',
    formulaIntro: 'Un cálculo exacto separa la conversión de calendario de la aritmética de edad:',
    steps: [
      {
        num: 'Paso 01',
        title: 'Convertir ambas fechas al calendario lunar chino',
        body: 'Primero se convierten tu fecha de nacimiento gregoriana y la fecha objetivo a sus años lunares correspondientes. Como el Año Nuevo Chino cae entre el 21 de enero y el 20 de febrero, cualquier fecha anterior pertenece al año lunar previo.',
      },
      {
        num: 'Paso 02',
        title: 'Aplicar la fórmula Xūsuì',
        body: 'Una vez conocidos ambos años lunares, la edad lunar tradicional es:',
        formula: 'Edad Lunar = (Año Lunar Objetivo − Año Lunar de Nacimiento) + 1',
        note: 'Sumar 1 refleja la convención tradicional de que el bebé nace con 1 año.',
      },
    ],
    comparisonEyebrow: 'Comparación',
    comparisonHeading: 'Xūsuì (虚岁) frente a Zhōusuì (周岁)',
    comparisonHeaders: ['Característica', 'Edad Lunar China (虚岁)', 'Edad Occidental (周岁)'],
    comparisonRows: [
      ['Edad al nacer', '1 año', '0 años'],
      ['Cuándo aumenta', 'Cada Año Nuevo Chino', 'Cada cumpleaños personal'],
      ['Base del calendario', 'Calendario lunisolar chino', 'Calendario solar gregoriano'],
      ['Diferencia habitual', '1 o 2 años mayor', 'Referencia (0)'],
    ],
    leapEyebrow: 'Casos Especiales',
    leapHeading: '¿Qué ocurre con los meses bisiestos chinos?',
    leapBodyPrefix:
      'El calendario lunisolar chino inserta un mes bisiesto (闰月) aproximadamente cada 2 o 3 años dentro del mismo año lunar, por lo que no cambia el año lunar de nacimiento ni tu edad Xūsuì. Nuestra calculadora los detecta y muestra con exactitud. Consulta nuestras ',
    leapFaqLink: 'Preguntas Frecuentes',
    leapBodySuffix: ' para más detalles.',
    ctaHeading: '¿Listo para consultar tu edad lunar?',
    ctaBody: 'Ingresa tu fecha de nacimiento para ver el desglose completo.',
    ctaBtn: 'Abrir Calculadora de Edad Lunar',
  },
  about: {
    seoTitle: 'Acerca de Nosotros — Calculadora de Edad Lunar China',
    seoDescription:
      'Conoce chineselunaragecalculator.com, nuestro enfoque en cálculos precisos de edad lunar china (虚岁 / Xūsuì) y diseño estático privado.',
    breadcrumb: 'Acerca de Nosotros',
    eyebrow: 'Acerca de',
    h1: 'Acerca de Calculadora de Edad Lunar China',
    lead: 'chineselunaragecalculator.com es una herramienta de propósito único creada para calcular la edad lunar china tradicional (虚岁, Xūsuì) con precisión y sin distracciones.',
    whyHeading: 'Por qué creamos esta herramienta',
    whyP1: 'Muchas calculadoras en línea simplifican la edad lunar sumando simplemente 1 año a la edad gregoriana. Ese atajo suele ser incorrecto para quienes nacieron en enero o febrero o cerca del Año Nuevo Chino.',
    whyP2Prefix:
      'Nuestra calculadora convierte tu fecha gregoriana mediante lunar-javascript y aplica por separado las reglas tradicionales de Xūsuì. Consulta el ',
    whyMethodLink: 'método de cálculo',
    whyOr: ' o explora nuestras ',
    whyFaqLink: 'preguntas frecuentes',
    privacyHeading: 'Diseñada para la velocidad y privacidad',
    privacyBody:
      'Todo el sitio es estático y ligero. Cada cálculo se ejecuta en tu navegador: tu fecha de nacimiento nunca se sube ni almacena en ningún servidor.',
    ctaCalc: 'Usar la Calculadora',
    ctaContact: 'Contacto',
  },
  contact: {
    seoTitle: 'Contacto — Calculadora de Edad Lunar China',
    seoDescription:
      'Ponte en contacto con chineselunaragecalculator.com para reportar un caso de calendario, sugerir mejoras o hacer una pregunta.',
    breadcrumb: 'Contacto',
    eyebrow: 'Contacto',
    h1: 'Contacto',
    leadPrefix:
      '¿Tienes dudas sobre un límite del Año Nuevo Chino o quieres enviarnos comentarios? Escríbenos por correo electrónico o consulta las ',
    leadFaqLink: 'Preguntas Frecuentes',
    leadSuffix: '.',
    cardEyebrow: 'Correo Directo',
    cardHeading: 'Soporte por Correo',
    cardIntro: 'Envía tu mensaje a:',
    copyEmail: 'Copiar Correo',
    copied: 'Copiado',
    copyUnavailable: 'Copia no disponible',
    cardNote:
      'Si reportas una consulta sobre un cálculo, incluye la fecha gregoriana de nacimiento y la fecha objetivo probadas.',
    ctaBack: 'Volver a la Calculadora',
  },
  privacy: {
    seoTitle: 'Política de Privacidad — Calculadora de Edad Lunar China',
    seoDescription:
      'Lee la política de privacidad de chineselunaragecalculator.com. Todos los cálculos se realizan en tu navegador sin recopilar datos personales.',
    eyebrow: 'Legal',
    h1: 'Política de Privacidad',
    effectiveDate: 'Fecha de entrada en vigor: 17 de diciembre de 2026',
    sections: [
      {
        title: '1. Cálculos locales en el navegador',
        body: 'chineselunaragecalculator.com es un sitio web estático. Todas las conversiones de calendario y cálculos de edad se realizan localmente en tu navegador. No transmitimos ni almacenamos tu fecha de nacimiento.',
      },
      {
        title: '2. Parámetros de URL',
        body: 'Al calcular una edad, la página puede actualizar la URL (por ejemplo, ?dob=1990-01-26) para que puedas guardar o compartir el resultado. Estos parámetros permanecen en tu navegador salvo que compartas el enlace.',
      },
      {
        title: '3. Cookies y seguimiento',
        body: 'Este sitio no utiliza cookies publicitarias ni píxeles de seguimiento. La infraestructura de alojamiento puede registrar estadísticas básicas agregadas de acceso por seguridad y disponibilidad.',
      },
      {
        title: '4. Contacto',
        body: 'Si tienes preguntas sobre esta Política de Privacidad, escríbenos a ',
        isContact: true,
      },
    ],
  },
  terms: {
    seoTitle: 'Términos y Condiciones — Calculadora de Edad Lunar China',
    seoDescription:
      'Términos y condiciones de uso de chineselunaragecalculator.com y su calculadora de edad lunar china.',
    eyebrow: 'Legal',
    h1: 'Términos y Condiciones',
    effectiveDate: 'Fecha de entrada en vigor: 17 de diciembre de 2026',
    sections: [
      {
        title: '1. Uso informativo',
        body: 'chineselunaragecalculator.com ofrece cálculos de edad lunar china tradicional (虚岁, Xūsuì) únicamente con fines informativos y culturales. No deben utilizarse como prueba legal de edad en trámites oficiales.',
      },
      {
        title: '2. Rango de fechas admitido',
        body: 'Las conversiones cubren fechas gregorianas del 1 de enero de 1900 al 31 de diciembre de 2100 mediante lunar-javascript. El sitio se ofrece “tal cual”, sin garantías de ningún tipo.',
      },
      {
        title: '3. Uso aceptable',
        body: 'Aceptas no interrumpir, sobrecargar ni intentar acceder sin autorización al sitio web o a su infraestructura.',
      },
      {
        title: '4. Contacto',
        body: 'Las consultas sobre estos Términos y Condiciones pueden enviarse a ',
        isContact: true,
      },
    ],
  },
  notFound: {
    seoTitle: 'Página no encontrada (404) — Calculadora de Edad Lunar China',
    seoDescription: 'La página solicitada no se encontró en chineselunaragecalculator.com.',
    eyebrow: 'Error 404',
    h1: 'Página No Encontrada',
    body: 'La página que buscas no existe o ha sido movida. Puedes volver a la Calculadora de Edad Lunar o consultar las guías.',
    ctaHome: 'Ir a la Calculadora',
    ctaMethod: 'Cómo Funciona',
    ctaFaq: 'Preguntas',
  },
};
