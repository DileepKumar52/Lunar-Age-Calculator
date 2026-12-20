import type { TranslationDictionary } from './types.ts';

export const pt: TranslationDictionary = {
  siteName: 'Calculadora de Idade Lunar Chinesa',
  brandShort: 'Idade Lunar',
  skipToContent: 'Ir para o conteúdo principal',
  nav: {
    primaryNavLabel: 'Navegação principal',
    mobileNavLabel: 'Navegação móvel',
    calculator: 'Calculadora',
    howItWorks: 'Como Funciona',
    faq: 'FAQ',
    about: 'Sobre',
    contact: 'Contato',
    languageLabel: 'Selecionar idioma',
    toggleTheme: 'Alternar tema',
    switchToLight: 'Mudar para modo claro',
    switchToDark: 'Mudar para modo escuro',
    toggleMenu: 'Abrir menu de navegação',
  },
  footer: {
    description:
      'Cálculo preciso da idade lunar chinesa tradicional (虚岁, Xūsuì) com tratamento exato dos limites do Ano Novo Chinês.',
    guidesHeading: 'Calculadora e Guias',
    legalHeading: 'Suporte e Legal',
    homeLink: 'Calculadora de Idade Lunar',
    howItWorksLink: 'Como Funciona a Idade Lunar',
    faqLink: 'Perguntas Frequentes',
    aboutLink: 'Sobre Nós',
    contactLink: 'Contato',
    privacyLink: 'Política de Privacidade',
    termsLink: 'Termos e Condições',
    copyright: 'chineselunaragecalculator.com. Todos os cálculos são executados no seu navegador.',
    poweredBy: 'Conversões de calendário por lunar-javascript',
  },
  calculator: {
    eyebrow: 'Calculadora',
    heading: 'Calcule Sua Idade Lunar Chinesa',
    rangeLabel: 'Intervalo: 1900–2100',
    birthDateLabel: 'Data de Nascimento',
    birthDateHelp: 'Data de nascimento gregoriana (solar)',
    targetDateLabel: 'Calcular na Data de',
    targetDateHelp: 'Padrão: data de hoje',
    useToday: 'Usar Hoje',
    calculateBtn: 'Calcular Idade Lunar',
    clearBtn: 'Limpar',
    tryBoundary: 'Testar limite:',
    lunarAgeEyebrow: 'Idade Lunar Chinesa Tradicional (虚岁, Xūsuì)',
    suiUnit: 'sui (虚岁)',
    elapsedLabel: 'Decorrido no período tradicional atual',
    westernAgeEyebrow: 'Idade Ocidental (周岁, Gregoriana)',
    westernBreakdownLabel: 'Detalhamento gregoriano exato',
    copySummary: 'Copiar Resumo',
    copied: 'Copiado',
    copyUnavailable: 'Cópia indisponível',
    lunarDobLabel: 'Data Lunar de Nascimento',
    zodiacLabel: 'Signo do Zodíaco e Tronco-Ramo',
    nextCnyLabel: 'Próxima Mudança de Idade Lunar',
    leapPrefix: 'bissexto ',
    units: {
      year: ['ano', 'anos'],
      month: ['mês', 'meses'],
      lunarMonth: ['mês lunar', 'meses lunares'],
      week: ['semana', 'semanas'],
      day: ['dia', 'dias'],
    },
    zodiacs: {
      鼠: 'Rato',
      牛: 'Boi',
      虎: 'Tigre',
      兔: 'Coelho',
      龙: 'Dragão',
      蛇: 'Serpente',
      马: 'Cavalo',
      羊: 'Cabra',
      猴: 'Macaco',
      鸡: 'Galo',
      狗: 'Cão',
      猪: 'Porco',
    },
    templates: {
      lunarDate: 'Ano lunar {year}, Mês {leap}{month}, Dia {day} ({zhMonth}月{zhDay})',
      zodiacDisplay: '{zodiac} ({ganZhi} · {zodiacZh})',
      nextCny: '{date} (faz {nextAge})',
      periodFromCny: 'Decorrido desde o Ano Novo Chinês ({date}) no ano lunar {lunarYear}.',
      periodFromBirth: 'Decorrido desde o nascimento lunar ({date}) no ano lunar {lunarYear}.',
      ageDiff: 'A idade lunar tradicional é {diff} maior que a idade ocidental em {date}.',
      boundaryBefore:
        'O Ano Novo Chinês de {year} caiu em {cnyDate}. Como seu nascimento ({birthDate}) foi antes dessa data, seu ano lunar de nascimento é {lunarYear} ({zodiac}).',
      boundaryOnOrAfter:
        'O Ano Novo Chinês de {year} caiu em {cnyDate}. Como seu nascimento ({birthDate}) foi nessa data ou depois, seu ano lunar de nascimento é {lunarYear} ({zodiac}).',
      summaryTitleLunar: 'Idade Lunar Chinesa Tradicional (Xūsuì): {age} sui (decorrido: {elapsed})',
      summaryTitleWestern: 'Idade Ocidental (Gregoriana): {breakdown}',
      summaryBirth: 'Data de nascimento: {date}',
      summaryLunarBirth: 'Data lunar: Ano {year}, {leap}Mês {month}, Dia {day} ({zodiac})',
      summaryAsOf: 'Data de referência: {date}',
    },
    errors: {
      MISSING_BIRTH_DATE: 'Informe sua data de nascimento para calcular sua idade lunar chinesa.',
      INVALID_BIRTH_DATE: 'Informe uma data de nascimento válida (AAAA-MM-DD).',
      INVALID_TARGET_DATE: 'Informe uma data de cálculo válida (AAAA-MM-DD).',
      OUT_OF_RANGE_BIRTH_DATE: 'Os anos de nascimento suportados vão de 1900 a 2100.',
      OUT_OF_RANGE_TARGET_DATE: 'Os anos de cálculo suportados vão de 1900 a 2100.',
      BIRTH_AFTER_TARGET: 'A data de nascimento não pode ser posterior à data de cálculo.',
    },
  },
  home: {
    seoTitle: 'Calculadora de Idade Lunar Chinesa — Por Data de Nascimento (虚岁)',
    seoDescription:
      'Calculadora gratuita de idade lunar chinesa por data de nascimento. Descubra sua idade tradicional 虚岁 (Xūsuì) para 2026 com limites exatos do Ano Novo Chinês.',
    appDescription:
      'Calculadora de Idade Lunar Chinesa por data de nascimento: idade tradicional (虚岁 / Xūsuì) e idade ocidental exata.',
    heroEyebrow: 'Idade Tradicional Chinesa · 虚岁 / Xūsuì',
    h1: 'Calculadora de Idade Lunar',
    heroIntro:
      'Use esta Calculadora de Idade Lunar Chinesa por data de nascimento para descobrir sua idade tradicional 虚岁 (Xūsuì) junto com a idade ocidental exata—atualizada para 2026 (Ano do Cavalo, 丙午) com limites precisos do Ano Novo Chinês.',
    rulesEyebrow: 'Regras de Contagem',
    rulesHeading: 'Como a idade lunar chinesa difere da idade ocidental',
    rulesLead:
      'Ao contrário de uma calculadora de idade ocidental que conta anos solares completos, a tradição do Leste Asiático conta anos do calendário lunar chinês.',
    rules: [
      {
        num: '01',
        title: '1 ano ao nascer',
        body: 'O recém-nascido começa com 1 ano (一岁) no dia do nascimento, considerando o tempo de gestação.',
      },
      {
        num: '02',
        title: 'Mudança no Ano Novo Chinês',
        body: 'Todos ganham 1 ano no Ano Novo Chinês (春节), como em 17 de fevereiro de 2026, e não no aniversário pessoal.',
      },
      {
        num: '03',
        title: '1 ou 2 anos a mais',
        body: 'Sua idade lunar chinesa é sempre 1 ou 2 anos maior que sua idade internacional (ocidental).',
      },
    ],
    boundaryEyebrow: 'Precisão de Limites',
    boundaryHeading: 'Por que o limite do Ano Novo Chinês importa',
    boundaryLead:
      'Como o Ano Novo Chinês ocorre entre 21 de janeiro e 20 de fevereiro, duas pessoas nascidas com um dia de diferença podem ter anos lunares e signos distintos.',
    tableHeaders: [
      'Data Gregoriana',
      'Ano Novo Chinês (1990)',
      'Ano Lunar',
      'Idade Lunar em 27 jan 1990',
    ],
    tableRows: [
      ['26 jan 1990', '27 jan 1990', '1989 (Serpente)', '2 anos'],
      ['27 jan 1990', '27 jan 1990', '1990 (Cavalo)', '1 ano'],
    ],
    ctaMethod: 'Ler Método de Cálculo',
    ctaFaq: 'Ver Perguntas Frequentes',
    faqEyebrow: 'FAQ',
    faqHeading: 'Perguntas Frequentes',
    faqLeadPrefix:
      'Respostas claras sobre o cálculo da idade lunar chinesa tradicional (虚岁, Xūsuì) por data de nascimento, Ano Novo Chinês e idade ocidental. Veja a fórmula detalhada em ',
    faqLeadLink: 'Como Funciona',
    faqLeadSuffix: '.',
    faqs: [
      {
        question: 'Qual é minha idade lunar chinesa (虚岁 / Xūsuì) e quantos anos tenho em anos lunares?',
        answer:
          'Sua idade lunar chinesa (虚岁, Xūsuì) conta os anos do calendário lunar chinês em que você viveu. Começa em 1 sui ao nascer e aumenta em 1 ano a cada Ano Novo Chinês, ficando sempre 1 ou 2 anos acima da idade ocidental.',
      },
      {
        question: 'O que é uma Calculadora de Idade Lunar e como calcular pela data de nascimento?',
        answer:
          'Uma Calculadora de Idade Lunar converte sua data de nascimento gregoriana e uma data de referência para o calendário lunissolar chinês, calculando automaticamente sua idade Xūsuì e sua idade ocidental detalhada.',
      },
      {
        question: 'Qual é a fórmula da idade lunar chinesa versus a idade ocidental?',
        answer:
          'A fórmula tradicional é: Idade Lunar = (Ano Lunar de Referência − Ano Lunar de Nascimento) + 1. Já a idade ocidental conta anos, meses, semanas e dias completos desde o nascimento.',
      },
      {
        question: 'Em qual ano lunar chinês estamos (2026)?',
        answer:
          'O ano lunar chinês de 2026 é o Ano do Cavalo (丙午), iniciado em 17 de fevereiro de 2026 e válido até 5 de fevereiro de 2027. Datas anteriores a 17 de fevereiro de 2026 pertencem ao ano lunar anterior.',
      },
      {
        question: 'Como se calcula um ano lunar chinês?',
        answer:
          'Um ano lunar começa no Ano Novo Chinês (entre 21 de janeiro e 20 de fevereiro) e termina na véspera do Ano Novo seguinte. Como os meses lunares têm 29 ou 30 dias, nossa calculadora usa regras astronômicas via lunar-javascript.',
      },
      {
        question: 'Por que minha idade lunar chinesa é 1 ou 2 anos maior que a ocidental?',
        answer:
          'Porque o bebê já nasce com 1 ano e todos envelhecem juntos no Ano Novo Chinês. Antes do seu aniversário—ou se você nasceu pouco antes do Ano Novo Chinês—a diferença é de 2 anos; caso contrário, é de 1 ano.',
      },
      {
        question: 'Qual é a diferença entre um aniversário lunar e um aniversário gregoriano?',
        answer:
          'O aniversário gregoriano cai sempre na mesma data solar. O aniversário lunar segue o mesmo mês e dia lunares, mudando de data gregoriana todos os anos (pois o ano lunar tem cerca de 354–355 dias, ou 383–385 em anos com mês bissexto).',
      },
      {
        question: 'Como calcular a idade lunar da mãe para a tabela chinesa tradicional de sexo do bebê?',
        answer:
          'No folclore chinês, a Tabela Chinesa de Previsão de Sexo usa a idade lunar (虚岁) da mãe na concepção e o mês lunar. Insira o nascimento da mãe e defina a data de cálculo para a data da concepção. Observe que essa tabela é apenas uma tradição cultural para entretenimento, sem base científica ou médica.',
      },
      {
        question: 'Meses bissextos chineses afetam minha idade lunar?',
        answer:
          'Não. Um mês bissexto chinês (闰月) é inserido dentro do mesmo ano lunar a cada 2 ou 3 anos e não altera o ano lunar usado no cálculo Xūsuì, embora nossa calculadora o inclua ao contar os meses lunares decorridos.',
      },
      {
        question: 'Quão preciso é o calendário lunar chinês desta calculadora?',
        answer:
          'As conversões usam lunar-javascript, modelando o calendário lunissolar chinês (datas do Ano Novo Chinês, meses de 29 e 30 dias, meses bissextos e Troncos Celestes/Ramos Terrestres 干支) de 1900 a 2100.',
      },
      {
        question: 'Minha data de nascimento é armazenada ou enviada a algum servidor?',
        answer:
          'Não. Todos os cálculos ocorrem localmente no navegador. Seus dados nunca são enviados nem armazenados.',
      },
    ],
  },
  howItWorks: {
    seoTitle: 'Como Funciona a Idade Lunar Chinesa (虚岁 / Xūsuì)',
    seoDescription:
      'Entenda a fórmula exata da idade lunar chinesa tradicional (虚岁 / Xūsuì), os limites do Ano Novo Chinês e os meses bissextos.',
    breadcrumb: 'Como Funciona',
    eyebrow: 'Método de Cálculo',
    h1: 'Como funciona a idade lunar chinesa tradicional',
    lead: 'O sistema tradicional chinês, chamado Xūsuì (虚岁), conta quantos anos do calendário lunar chinês a pessoa já viveu.',
    formulaEyebrow: 'Fórmula',
    formulaHeading: 'O cálculo em duas etapas',
    formulaIntro: 'Um cálculo exato separa a conversão do calendário da aritmética de idade:',
    steps: [
      {
        num: 'Etapa 01',
        title: 'Converter ambas as datas para o calendário lunar chinês',
        body: 'Sua data de nascimento gregoriana e a data de cálculo são convertidas para os respectivos anos lunares. Datas antes do Ano Novo Chinês pertencem ao ano lunar anterior.',
      },
      {
        num: 'Etapa 02',
        title: 'Aplicar a fórmula Xūsuì',
        body: 'Com os dois anos lunares definidos, a idade lunar tradicional é:',
        formula: 'Idade Lunar = (Ano Lunar Alvo − Ano Lunar de Nascimento) + 1',
        note: 'Somar 1 reflete a tradição de que o recém-nascido já tem 1 ano ao nascer.',
      },
    ],
    comparisonEyebrow: 'Comparação',
    comparisonHeading: 'Xūsuì (虚岁) vs. Zhōusuì (周岁)',
    comparisonHeaders: ['Critério', 'Idade Lunar Chinesa (虚岁)', 'Idade Ocidental (周岁)'],
    comparisonRows: [
      ['Idade ao nascer', '1 ano', '0 anos'],
      ['Quando aumenta', 'Todo Ano Novo Chinês', 'Todo aniversário pessoal'],
      ['Base do calendário', 'Calendário lunissolar chinês', 'Calendário solar gregoriano'],
      ['Diferença típica', '1 ou 2 anos maior', 'Referência (0)'],
    ],
    leapEyebrow: 'Casos Especiais',
    leapHeading: 'E os meses bissextos chineses?',
    leapBodyPrefix:
      'O mês bissexto (闰月) ocorre dentro do mesmo ano lunar e não altera a idade Xūsuì. Nossa calculadora detecta e exibe esses meses corretamente. Veja mais na ',
    leapFaqLink: 'FAQ de Idade Lunar',
    leapBodySuffix: '.',
    ctaHeading: 'Pronto para conferir sua idade lunar?',
    ctaBody: 'Informe sua data de nascimento para ver o detalhamento completo.',
    ctaBtn: 'Abrir Calculadora',
  },
  about: {
    seoTitle: 'Sobre Nós — Calculadora de Idade Lunar Chinesa',
    seoDescription:
      'Conheça o chineselunaragecalculator.com, focado em cálculos precisos de idade lunar chinesa (虚岁 / Xūsuì) com design estático e privado.',
    breadcrumb: 'Sobre Nós',
    eyebrow: 'Sobre',
    h1: 'Sobre a Calculadora de Idade Lunar Chinesa',
    lead: 'chineselunaragecalculator.com é uma ferramenta dedicada a calcular a idade lunar chinesa tradicional (虚岁, Xūsuì) com precisão e clareza.',
    whyHeading: 'Por que criamos esta ferramenta',
    whyP1: 'Muitas calculadoras apenas somam 1 à idade gregoriana, o que gera erros para quem nasceu em janeiro ou fevereiro ou próximo ao Ano Novo Chinês.',
    whyP2Prefix:
      'Nossa ferramenta usa lunar-javascript para converter datas com precisão e aplica as regras tradicionais Xūsuì separadamente. Confira o ',
    whyMethodLink: 'método de cálculo',
    whyOr: ' ou as ',
    whyFaqLink: 'perguntas frequentes',
    privacyHeading: 'Feita para velocidade e privacidade',
    privacyBody:
      'O site é totalmente estático e leve. Todos os cálculos rodam no seu navegador—sua data de nascimento nunca é enviada a servidores.',
    ctaCalc: 'Usar a Calculadora',
    ctaContact: 'Contato',
  },
  contact: {
    seoTitle: 'Contato — Calculadora de Idade Lunar Chinesa',
    seoDescription:
      'Entre em contato com chineselunaragecalculator.com para relatar um caso de calendário ou enviar sugestões.',
    breadcrumb: 'Contato',
    eyebrow: 'Contato',
    h1: 'Contato',
    leadPrefix:
      'Tem alguma dúvida sobre o Ano Novo Chinês ou quer enviar feedback? Escreva por e-mail ou consulte nossa ',
    leadFaqLink: 'FAQ',
    leadSuffix: '.',
    cardEyebrow: 'E-mail Direto',
    cardHeading: 'Suporte por E-mail',
    cardIntro: 'Envie sua mensagem para:',
    copyEmail: 'Copiar E-mail',
    copied: 'Copiado',
    copyUnavailable: 'Cópia indisponível',
    cardNote:
      'Se estiver relatando uma dúvida de cálculo, inclua a data de nascimento e a data de referência testadas.',
    ctaBack: 'Voltar para a Calculadora',
  },
  privacy: {
    seoTitle: 'Política de Privacidade — Calculadora de Idade Lunar Chinesa',
    seoDescription:
      'Leia a política de privacidade de chineselunaragecalculator.com. Todos os cálculos ocorrem no navegador sem coleta de dados.',
    eyebrow: 'Legal',
    h1: 'Política de Privacidade',
    effectiveDate: 'Data de vigência: 17 de dezembro de 2026',
    sections: [
      {
        title: '1. Cálculos locais no navegador',
        body: 'chineselunaragecalculator.com é um site estático. Todas as conversões e cálculos ocorrem localmente no navegador, sem transmissão ou armazenamento em servidores.',
      },
      {
        title: '2. Parâmetros de URL',
        body: 'Ao calcular uma idade, a página pode atualizar a URL (ex.: ?dob=1990-01-26) para facilitar compartilhamento ou favoritos.',
      },
      {
        title: '3. Cookies e rastreamento',
        body: 'Este site não utiliza cookies publicitários nem pixels de rastreamento. A hospedagem pode manter registros básicos agregados por segurança.',
      },
      {
        title: '4. Contato',
        body: 'Para dúvidas sobre privacidade, escreva para ',
        isContact: true,
      },
    ],
  },
  terms: {
    seoTitle: 'Termos e Condições — Calculadora de Idade Lunar Chinesa',
    seoDescription:
      'Termos e condições de uso do chineselunaragecalculator.com e da calculadora de idade lunar.',
    eyebrow: 'Legal',
    h1: 'Termos e Condições',
    effectiveDate: 'Data de vigência: 17 de dezembro de 2026',
    sections: [
      {
        title: '1. Uso informativo',
        body: 'chineselunaragecalculator.com fornece cálculos de idade lunar chinesa (虚岁, Xūsuì) apenas para referência informativa e cultural, não servindo como prova legal de idade.',
      },
      {
        title: '2. Intervalo de datas suportado',
        body: 'As conversões cobrem datas gregorianas de 1º de janeiro de 1900 a 31 de dezembro de 2100 via lunar-javascript. O site é fornecido “como está”, sem garantias.',
      },
      {
        title: '3. Uso aceitável',
        body: 'Você concorda em não interromper, sobrecarregar ou tentar acesso não autorizado ao site ou à sua infraestrutura.',
      },
      {
        title: '4. Contato',
        body: 'Dúvidas sobre estes Termos podem ser enviadas para ',
        isContact: true,
      },
    ],
  },
  notFound: {
    seoTitle: 'Página não encontrada (404) — Calculadora de Idade Lunar Chinesa',
    seoDescription: 'A página solicitada não foi encontrada em chineselunaragecalculator.com.',
    eyebrow: 'Erro 404',
    h1: 'Página Não Encontrada',
    body: 'A página que você procura não existe ou foi movida. Volte para a calculadora ou explore nossos guias.',
    ctaHome: 'Ir para a Calculadora',
    ctaMethod: 'Como Funciona',
    ctaFaq: 'FAQ',
  },
};
