import type { TranslationDictionary } from './types.ts';

export const zh: TranslationDictionary = {
  siteName: '中国农历虚岁计算器',
  brandShort: '农历虚岁计算器',
  skipToContent: '跳至主要内容',
  nav: {
    primaryNavLabel: '主导航',
    mobileNavLabel: '移动端导航',
    calculator: '计算器',
    howItWorks: '计算原理',
    faq: '常见问题',
    about: '关于我们',
    contact: '联系我们',
    languageLabel: '选择语言',
    toggleTheme: '切换主题',
    switchToLight: '切换到浅色模式',
    switchToDark: '切换到深色模式',
    toggleMenu: '切换导航菜单',
  },
  footer: {
    description: '精准的中国传统农历虚岁计算工具，严格依据农历春节分界线换算。',
    guidesHeading: '计算器与指南',
    legalHeading: '支持与法律声明',
    homeLink: '农历虚岁计算器',
    howItWorksLink: '虚岁计算原理',
    faqLink: '常见问题解答',
    aboutLink: '关于我们',
    contactLink: '联系我们',
    privacyLink: '隐私政策',
    termsLink: '使用条款',
    copyright: 'chineselunaragecalculator.com。所有计算均在您的浏览器本地完成。',
    poweredBy: '历法换算由 lunar-javascript 提供支持',
  },
  calculator: {
    eyebrow: '计算器',
    heading: '计算您的中国农历虚岁',
    rangeLabel: '支持年份：1900–2100',
    birthDateLabel: '出生日期',
    birthDateHelp: '公历（阳历）出生日期',
    targetDateLabel: '计算基准日期',
    targetDateHelp: '默认为今天',
    useToday: '使用今天',
    calculateBtn: '计算农历虚岁',
    clearBtn: '清空',
    tryBoundary: '春节分界示例：',
    lunarAgeEyebrow: '中国传统农历年龄（虚岁）',
    suiUnit: '岁（虚岁）',
    elapsedLabel: '当前虚岁周期内已过农历时间',
    westernAgeEyebrow: '公历实际年龄（周岁）',
    westernBreakdownLabel: '公历精确时长明细',
    copySummary: '复制结果摘要',
    copied: '已复制',
    copyUnavailable: '无法复制',
    lunarDobLabel: '农历出生日期',
    zodiacLabel: '出生年份生肖与干支',
    nextCnyLabel: '下次虚岁增长日期',
    leapPrefix: '闰',
    units: {
      year: ['年', '年'],
      month: ['个月', '个月'],
      lunarMonth: ['个农历月', '个农历月'],
      week: ['周', '周'],
      day: ['天', '天'],
    },
    zodiacs: {
      鼠: '鼠',
      牛: '牛',
      虎: '虎',
      兔: '兔',
      龙: '龙',
      蛇: '蛇',
      马: '马',
      羊: '羊',
      猴: '猴',
      鸡: '鸡',
      狗: '狗',
      猪: '猪',
    },
    templates: {
      lunarDate: '农历{year}年{zhMonth}月{zhDay}',
      zodiacDisplay: '{zodiac}年（{ganZhi}年）',
      nextCny: '{date}（满{nextAge}虚岁）',
      periodFromCny: '自农历{lunarYear}年春节（{date}）起按农历月日计算。',
      periodFromBirth: '自农历出生日期（{date}）起在农历{lunarYear}年内计算。',
      ageDiff: '在 {date} 这一天，传统虚岁比公历周岁大 {diff}。',
      boundaryBefore:
        '{year}年春节为 {cnyDate}。由于您的出生日期（{birthDate}）在春节之前，您的农历出生年份属于{lunarYear}年（{zodiac}年）。',
      boundaryOnOrAfter:
        '{year}年春节为 {cnyDate}。由于您的出生日期（{birthDate}）在春节当天或之后，您的农历出生年份属于{lunarYear}年（{zodiac}年）。',
      summaryTitleLunar: '中国传统农历虚岁：{age}虚岁（本周期已过：{elapsed}）',
      summaryTitleWestern: '公历周岁：{breakdown}',
      summaryBirth: '公历出生日期：{date}',
      summaryLunarBirth: '农历出生日期：农历{year}年{leap}{month}月{day}日（{zodiac}年）',
      summaryAsOf: '计算基准日期：{date}',
    },
    errors: {
      MISSING_BIRTH_DATE: '请输入您的出生日期以计算农历虚岁。',
      INVALID_BIRTH_DATE: '请输入有效的公历出生日期（YYYY-MM-DD）。',
      INVALID_TARGET_DATE: '请输入有效的计算基准日期（YYYY-MM-DD）。',
      OUT_OF_RANGE_BIRTH_DATE: '支持的出生年份为 1900 年至 2100 年。',
      OUT_OF_RANGE_TARGET_DATE: '支持的计算年份为 1900 年至 2100 年。',
      BIRTH_AFTER_TARGET: '出生日期不能晚于计算基准日期。',
    },
  },
  home: {
    seoTitle: '农历虚岁计算器 — 按出生日期计算中国传统年龄（虚岁）',
    seoDescription:
      '免费在线农历虚岁计算器，按公历出生日期精准计算2026丙午马年虚岁与公历周岁，严格处理春节分界与闰月。',
    appDescription:
      '按公历出生日期精准计算中国传统农历虚岁（虚岁）与公历周岁（周岁），支持春节分界与闰月换算。',
    heroEyebrow: '中国传统年龄 · 虚岁 / Xūsuì',
    h1: '农历虚岁计算器',
    heroIntro:
      '输入公历出生日期即可计算您的中国传统农历虚岁（虚岁）与公历精确周岁——已更新至 2026 年（丙午马年），严格依据春节边界换算。',
    rulesEyebrow: '计龄规则',
    rulesHeading: '中国农历虚岁与公历周岁的区别',
    rulesLead:
      '与按满365天计算的公历周岁不同，中国传统计龄方式以农历年份为基准。',
    rules: [
      {
        num: '01',
        title: '出生即为一岁',
        body: '婴儿出生当天即算作 1 岁（一虚岁），包含十月怀胎的时间。',
      },
      {
        num: '02',
        title: '过春节长一岁',
        body: '所有人均在农历春节（例如 2026 年 2 月 17 日）统一增长 1 岁，而非在个人公历生日当天。',
      },
      {
        num: '03',
        title: '通常大 1 或 2 岁',
        body: '由于春节日期与个人生日先后不同，虚岁总是比国际通用的公历周岁大 1 岁或 2 岁。',
      },
    ],
    boundaryEyebrow: '边界精度',
    boundaryHeading: '为什么春节分界线至关重要',
    boundaryLead:
      '由于春节通常落在公历 1 月 21 日至 2 月 20 日之间，一月或二月出生且仅相差一天的人，可能分属不同的农历年份与生肖——这对 2026 年虚岁及传统民俗计算尤为关键。',
    tableHeaders: ['公历出生日期', '1990年春节日期', '所属农历出生年', '1990年1月27日虚岁'],
    tableRows: [
      ['1990年1月26日', '1990年1月27日', '1989年（蛇年）', '2 虚岁'],
      ['1990年1月27日', '1990年1月27日', '1990年（马年）', '1 虚岁'],
    ],
    ctaMethod: '查看完整计算原理',
    ctaFaq: '浏览常见问题',
    faqEyebrow: '常见问题',
    faqHeading: '常见问题解答',
    faqLeadPrefix:
      '为您解答关于按出生日期计算中国传统农历虚岁、春节边界及公历周岁对比的常见疑问。如需了解详细公式，请参阅',
    faqLeadLink: '计算原理',
    faqLeadSuffix: '。',
    faqs: [
      {
        question: '我的中国农历虚岁是多少？按农历算我多大了？',
        answer:
          '中国农历虚岁是按照经历的农历年份数量来计算的传统年龄。人在出生当天即为 1 虚岁，此后每逢农历正月初一（春节）增加 1 岁，因此虚岁通常比公历周岁大 1 到 2 岁。在上方农历虚岁计算器中输入出生日期，即可查看准确的虚岁及当前周期内已过的农历月、周、天。',
      },
      {
        question: '什么是农历虚岁计算器？如何按出生日期查询虚岁？',
        answer:
          '农历虚岁计算器先将您的公历出生日期与目标日期转换为中国传统农历日期，再依据春节分界计算虚岁。只需选择出生日期和目标日期（默认为今天），系统便会自动判断春节前后归属，并同时显示传统虚岁与精确公历周岁。',
      },
      {
        question: '中国农历虚岁和公历周岁的计算公式是什么？',
        answer:
          '传统农历虚岁公式为：虚岁 =（目标农历年份 − 出生农历年份）+ 1。而公历周岁则是按实际日历月份边界，精确统计从出生日期到目标日期已满的年、月、周、天。',
      },
      {
        question: '2026年是什么农历年？',
        answer:
          '2026 年是农历丙午马年，自 2026 年 2 月 17 日春节开始，至 2027 年 2 月 5 日结束。在 2026 年 2 月 17 日之前的公历日期仍属于上一个农历年份（乙巳蛇年）。',
      },
      {
        question: '农历年份是如何划分和计算的？',
        answer:
          '农历年份从农历正月初一（春节，通常在公历 1 月 21 日至 2 月 20 日之间）开始，到下一个春节前一天结束。由于农历采用阴阳合历（每月 29 或 30 天并设闰月），不能简单用公历年份相减，本计算器通过 lunar-javascript 进行精确历法换算。',
      },
      {
        question: '为什么我的农历虚岁比公历周岁大 1 岁或 2 岁？',
        answer:
          '这由两条传统规则决定：第一，新生儿出生即为 1 岁；第二，年龄在春节统一增加，而不是在个人生日增加。在当年公历生日到来之前（或出生在春节前夕），虚岁会比周岁大 2 岁；其他时间则大 1 岁。',
      },
      {
        question: '农历生日和公历生日有什么区别？',
        answer:
          '公历生日每年固定在太阳历的同一天（如 6 月 15 日）。农历生日则是农历的同一月同一日（如五月初五），由于平年约 354–355 天、闰年约 383–385 天，农历生日对应的公历日期每年都会变化。',
      },
      {
        question: '如何计算传统清宫表生男生女测试所需的母亲虚岁？',
        answer:
          '在民间传统民俗中，“清宫生男生女表”通常以母亲受孕时的农历虚岁与受孕农历月份作为参照。您只需输入母亲的出生日期，并将“计算基准日期”设为受孕日期即可得出对应虚岁。请注意，此类生男生女预测表仅属于传统文化习俗与娱乐参考，没有任何科学或医学依据。',
      },
      {
        question: '农历闰月会影响虚岁计算吗？',
        answer:
          '不会。闰月（如闰二月）是为了协调农历与太阳回归年而在同一年内增加的一个月，不会改变农历年份本身，因此不影响虚岁数字。不过在计算当前虚岁周期内已过的农历月数时，本计算器会准确计入闰月。',
      },
      {
        question: '这个农历计算器的历法准确度如何？',
        answer:
          '历法转换由 lunar-javascript 引擎驱动，严格遵循中国传统阴阳合历规则，精确覆盖 1900 年 1 月 1 日至 2100 年 12 月 31 日期间的春节日期、大小月（29/30 天）、闰月及天干地支。',
      },
      {
        question: '我的出生日期会被上传或保存吗？',
        answer:
          '不会。所有历法转换与年龄计算均在您的浏览器本地完成，您的出生日期绝不会被发送或存储到任何服务器。',
      },
    ],
  },
  howItWorks: {
    seoTitle: '中国农历虚岁计算原理（虚岁公式与春节边界）',
    seoDescription:
      '了解中国传统农历虚岁的两步计算公式、春节分界规则、闰月处理以及与公历周岁的详细对比。',
    breadcrumb: '计算原理',
    eyebrow: '计算方法',
    h1: '中国传统农历虚岁是如何计算的',
    lead: '中国传统计龄方法称为“虚岁”（Xūsuì），按人一生中所跨越的农历年份总数来计算年龄。',
    formulaEyebrow: '核心公式',
    formulaHeading: '两步精确计算法',
    formulaIntro: '准确计算虚岁需要将“历法换算”与“年龄算术”严格分离：',
    steps: [
      {
        num: '第一步',
        title: '将两个日期转换为中国农历日期',
        body: '首先将公历出生日期与计算基准日期转换为对应的农历年份。由于春节落在农历正月初一（公历 1 月 21 日至 2 月 20 日之间），春节之前的公历日期均归属于上一个农历年份。',
      },
      {
        num: '第二步',
        title: '套用虚岁计算公式',
        body: '确定两个日期的农历年份后，传统虚岁的计算公式为：',
        formula: '虚岁 = (目标农历年份 − 出生农历年份) + 1',
        note: '加 1 体现了新生儿出生即算作 1 岁的传统习俗。',
      },
    ],
    comparisonEyebrow: '对比',
    comparisonHeading: '虚岁（Xūsuì）与周岁（Zhōusuì）对比',
    comparisonHeaders: ['对比项目', '中国农历虚岁（虚岁）', '国际/公历实际年龄（周岁）'],
    comparisonRows: [
      ['出生时年龄', '1 岁', '0 岁'],
      ['长岁时间', '每年农历春节', '每年个人公历生日'],
      ['历法依据', '中国传统阴阳合历', '公历（格里高利历）'],
      ['常见差值', '大 1 岁或 2 岁', '基准值（0）'],
    ],
    leapEyebrow: '特殊情况',
    leapHeading: '如何处理农历闰月？',
    leapBodyPrefix:
      '农历大约每 2 到 3 年会插入一个闰月，以保持与四季同步。闰月属于同一个农历年份内部，因此不会改变出生农历年份或最终虚岁。本计算器仍会在农历出生日期与本周期已过农历月数中准确识别并显示闰月。更多细节请查看',
    leapFaqLink: '常见问题解答',
    leapBodySuffix: '。',
    ctaHeading: '准备好查询您的虚岁了吗？',
    ctaBody: '输入出生日期，立即获取详细农历与公历年龄分析。',
    ctaBtn: '打开农历虚岁计算器',
  },
  about: {
    seoTitle: '关于我们 — 中国农历虚岁计算器',
    seoDescription:
      '了解 chineselunaragecalculator.com：专注精准中国传统农历虚岁计算与隐私优先的纯静态设计。',
    breadcrumb: '关于我们',
    eyebrow: '关于',
    h1: '关于中国农历虚岁计算器',
    lead: 'chineselunaragecalculator.com 是一个专注于准确计算中国传统农历虚岁（Xūsuì）的单用途参考工具，界面简洁无干扰。',
    whyHeading: '为什么打造这个工具',
    whyP1: '许多在线年龄计算器只是简单地将公历年龄加 1 来估算虚岁。这种做法在 1 月或 2 月出生、或在春节前后查询年龄时往往会出现错误。',
    whyP2Prefix:
      '本工具使用 lunar-javascript 将公历日期准确转换为中国农历，并单独应用传统虚岁规则，确保春节分界线始终精确无误。您可以阅读完整的',
    whyMethodLink: '计算原理',
    whyOr: '，或浏览',
    whyFaqLink: '常见问题解答',
    privacyHeading: '极速与隐私保护',
    privacyBody:
      '整个网站采用纯静态架构，轻量快速。所有计算均在您的浏览器本地执行——您的出生日期绝不会被上传、记录或存储在任何服务器上。',
    ctaCalc: '使用农历虚岁计算器',
    ctaContact: '联系我们',
  },
  contact: {
    seoTitle: '联系我们 — 中国农历虚岁计算器',
    seoDescription: '联系 chineselunaragecalculator.com，反馈历法边界问题、提出改进建议或咨询疑问。',
    breadcrumb: '联系我们',
    eyebrow: '联系',
    h1: '联系我们',
    leadPrefix: '对春节分界计算有疑问、发现显示问题或想分享反馈？欢迎直接发送电子邮件，或先查看',
    leadFaqLink: '常见问题',
    leadSuffix: '获取快速解答。',
    cardEyebrow: '电子邮件',
    cardHeading: '邮件支持',
    cardIntro: '请发送邮件至：',
    copyEmail: '复制邮箱',
    copied: '已复制',
    copyUnavailable: '无法复制',
    cardNote: '如果您要反馈计算问题，请附上您测试的公历出生日期与目标日期，以便我们核对农历换算结果。',
    ctaBack: '返回农历虚岁计算器',
  },
  privacy: {
    seoTitle: '隐私政策 — 中国农历虚岁计算器',
    seoDescription: '阅读 chineselunaragecalculator.com 的隐私政策：所有计算均在本地完成，不收集个人数据。',
    eyebrow: '法律声明',
    h1: '隐私政策',
    effectiveDate: '生效日期：2026年12月17日',
    sections: [
      {
        title: '1. 浏览器本地计算',
        body: 'chineselunaragecalculator.com 是一个纯静态网站。当您在农历虚岁计算器中输入出生日期或目标日期时，所有历法换算与年龄计算均在您的网页浏览器本地完成。我们不会向任何服务器传输、收集或存储您的出生日期。',
      },
      {
        title: '2. URL 查询参数',
        body: '在您进行计算时，页面可能会更新浏览器地址栏的查询参数（例如 ?dob=1990-01-26），方便您收藏或分享结果。除非您主动分享链接，否则这些参数仅保留在您的浏览器中。',
      },
      {
        title: '3. Cookie 与追踪',
        body: '本网站不设置任何广告 Cookie、追踪像素或用户画像存储。标准网页托管基础设施可能会出于可靠性与安全目的记录基础的聚合访问日志。',
      },
      {
        title: '4. 联系方式',
        body: '如果您对本隐私政策有任何疑问，请发送邮件至 ',
        isContact: true,
      },
    ],
  },
  terms: {
    seoTitle: '使用条款 — 中国农历虚岁计算器',
    seoDescription: '了解使用 chineselunaragecalculator.com 及其农历虚岁计算工具的服务条款。',
    eyebrow: '法律声明',
    h1: '使用条款',
    effectiveDate: '生效日期：2026年12月17日',
    sections: [
      {
        title: '1. 仅供参考',
        body: 'chineselunaragecalculator.com 提供的中国传统农历虚岁（虚岁）计算与说明仅用于一般信息与文化参考。计算结果不得用于需要公历年龄的法律证明、政府申报、医疗或金融文件。',
      },
      {
        title: '2. 支持日期范围',
        body: '历法转换支持 1900 年 1 月 1 日至 2100 年 12 月 31 日的公历日期。尽管我们依托 lunar-javascript 力求精准，本网站仍按“现状”提供，不作任何形式的担保。',
      },
      {
        title: '3. 合理使用',
        body: '您同意不干扰、过载或试图未经授权访问本网站及其托管基础设施。',
      },
      {
        title: '4. 联系方式',
        body: '如对本使用条款有任何疑问，请发送邮件至 ',
        isContact: true,
      },
    ],
  },
  notFound: {
    seoTitle: '页面未找到 (404) — 中国农历虚岁计算器',
    seoDescription: '您请求的页面在 chineselunaragecalculator.com 上不存在。',
    eyebrow: '错误 404',
    h1: '页面未找到',
    body: '您访问的页面不存在或已被移动。您可以返回农历虚岁计算器或浏览以下指南。',
    ctaHome: '前往农历虚岁计算器',
    ctaMethod: '计算原理',
    ctaFaq: '常见问题',
  },
};
