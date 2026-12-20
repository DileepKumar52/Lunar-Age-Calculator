import type { TranslationDictionary } from './types.ts';

export const ja: TranslationDictionary = {
  siteName: '中国旧暦・数え年計算機',
  brandShort: '旧暦年齢計算機',
  skipToContent: 'メインコンテンツへスキップ',
  nav: {
    primaryNavLabel: 'メインナビゲーション',
    mobileNavLabel: 'モバイルナビゲーション',
    calculator: '計算機',
    howItWorks: '計算方法',
    faq: 'よくある質問',
    about: 'このサイトについて',
    contact: 'お問い合わせ',
    languageLabel: '言語を選択',
    toggleTheme: 'テーマを切り替え',
    switchToLight: 'ライトモードに切り替え',
    switchToDark: 'ダークモードに切り替え',
    toggleMenu: 'ナビゲーションメニューを開く',
  },
  footer: {
    description:
      '春節（旧正月）の境界を正確に判定し、中国の伝統的な数え年（虚歳 / Xūsuì）を計算します。',
    guidesHeading: '計算機とガイド',
    legalHeading: 'サポート・法的情報',
    homeLink: '旧暦年齢計算機',
    howItWorksLink: '旧暦の数え年の仕組み',
    faqLink: 'よくある質問',
    aboutLink: 'このサイトについて',
    contactLink: 'お問い合わせ',
    privacyLink: 'プライバシーポリシー',
    termsLink: '利用規約',
    copyright: 'chineselunaragecalculator.com. すべての計算はお使いのブラウザ内で完結します。',
    poweredBy: '暦変換エンジン：lunar-javascript',
  },
  calculator: {
    eyebrow: '計算機',
    heading: '中国の旧暦年齢（数え年）を計算する',
    rangeLabel: '対応年：1900–2100',
    birthDateLabel: '生年月日',
    birthDateHelp: '西暦（グレゴリオ暦）の生年月日',
    targetDateLabel: '基準日',
    targetDateHelp: '初期値は本日',
    useToday: '今日にする',
    calculateBtn: '旧暦年齢を計算',
    clearBtn: 'クリア',
    tryBoundary: '境界例を試す：',
    lunarAgeEyebrow: '中国伝統の旧暦年齢（虚歳 / Xūsuì）',
    suiUnit: '歳（虚歳）',
    elapsedLabel: '現在の数え年期間内の経過旧暦日数',
    westernAgeEyebrow: '満年齢（周歳・西暦）',
    westernBreakdownLabel: '正確な西暦経過期間',
    copySummary: '結果をコピー',
    copied: 'コピーしました',
    copyUnavailable: 'コピーできません',
    lunarDobLabel: '旧暦の生年月日',
    zodiacLabel: '生まれ年の干支',
    nextCnyLabel: '次に数え年が増える日',
    leapPrefix: '閏',
    units: {
      year: ['年', '年'],
      month: ['か月', 'か月'],
      lunarMonth: ['旧暦月', '旧暦月'],
      week: ['週間', '週間'],
      day: ['日', '日'],
    },
    zodiacs: {
      鼠: '子（ねずみ）',
      牛: '丑（うし）',
      虎: '寅（とら）',
      兔: '卯（うさぎ）',
      龙: '辰（たつ）',
      蛇: '巳（へび）',
      马: '午（うま）',
      羊: '未（ひつじ）',
      猴: '申（さる）',
      鸡: '酉（とり）',
      狗: '戌（いぬ）',
      猪: '亥（いのしし）',
    },
    templates: {
      lunarDate: '旧暦{year}年 {zhMonth}月{zhDay}',
      zodiacDisplay: '{zodiac}（{ganZhi} · {zodiacZh}）',
      nextCny: '{date}（{nextAge}歳）',
      periodFromCny: '旧暦{lunarYear}年の春節（{date}）からの経過期間（旧暦月日基準）。',
      periodFromBirth: '旧暦{lunarYear}年の旧暦生年月日（{date}）からの経過期間。',
      ageDiff: '{date}時点では、伝統的な虚歳は満年齢より {diff} 大きくなります。',
      boundaryBefore:
        '{year}年の春節は{cnyDate}でした。生年月日（{birthDate}）は春節より前のため、旧暦の生まれ年は{lunarYear}年（{zodiac}）です。',
      boundaryOnOrAfter:
        '{year}年の春節は{cnyDate}でした。生年月日（{birthDate}）は春節当日またはそれ以降のため、旧暦の生まれ年は{lunarYear}年（{zodiac}）です。',
      summaryTitleLunar: '中国伝統の旧暦年齢（虚歳）：{age}歳（経過：{elapsed}）',
      summaryTitleWestern: '満年齢（西暦）：{breakdown}',
      summaryBirth: '生年月日：{date}',
      summaryLunarBirth: '旧暦生年月日：旧暦{year}年 {leap}{month}月{day}日（{zodiac}）',
      summaryAsOf: '基準日：{date}',
    },
    errors: {
      MISSING_BIRTH_DATE: '旧暦年齢を計算するには生年月日を入力してください。',
      INVALID_BIRTH_DATE: '有効な生年月日（YYYY-MM-DD）を入力してください。',
      INVALID_TARGET_DATE: '有効な基準日（YYYY-MM-DD）を入力してください。',
      OUT_OF_RANGE_BIRTH_DATE: '対応している生年は1900年から2100年までです。',
      OUT_OF_RANGE_TARGET_DATE: '対応している計算年は1900年から2100年までです。',
      BIRTH_AFTER_TARGET: '生年月日は基準日より後の日付にできません。',
    },
  },
  home: {
    seoTitle: '旧暦年齢計算機 — 生年月日から中国の数え年（虚歳）を計算',
    seoDescription:
      '生年月日から中国の伝統的な旧暦年齢（虚歳 / Xūsuì）と正確な満年齢を計算する無料ツール。2026年丙午年・春節の境界と閏月に対応。',
    appDescription:
      '生年月日から中国伝統の旧暦年齢（虚歳 / Xūsuì）と正確な満年齢を計算するツールです。',
    heroEyebrow: '中国伝統の年齢 · 虚歳 / Xūsuì',
    h1: '旧暦年齢計算機',
    heroIntro:
      '生年月日を入力して、中国の伝統的な旧暦年齢（虚歳 / Xūsuì）と正確な満年齢（周歳）を計算できます。2026年（丙午・午年）の春節境界に対応しています。',
    rulesEyebrow: '計算ルール',
    rulesHeading: '中国の旧暦年齢（虚歳）と満年齢の違い',
    rulesLead:
      '誕生日から満365日ごとに加算する西暦の満年齢とは異なり、東アジアの伝統的な数え年は中国旧暦の年数を基準にします。',
    rules: [
      {
        num: '01',
        title: '誕生日に1歳',
        body: '赤ちゃんは生まれた日を1歳（一歳）として数えます（胎内での期間を含む考え方です）。',
      },
      {
        num: '02',
        title: '春節で一斉に加齢',
        body: '個人の誕生日ではなく、毎年旧暦の正月（春節、2026年は2月17日）に全員が1歳年をとります。',
      },
      {
        num: '03',
        title: '満年齢より1〜2歳上',
        body: '春節と誕生日の前後関係により、虚歳は満年齢より常に1歳または2歳高くなります。',
      },
    ],
    boundaryEyebrow: '境界の精度',
    boundaryHeading: '春節（旧正月）の境界が重要な理由',
    boundaryLead:
      '春節は毎年1月21日から2月20日の間で移動するため、1月や2月に1日違いで生まれても旧暦の生まれ年や干支が異なる場合があります。',
    tableHeaders: ['西暦の生年月日', '1990年の春節', '旧暦の生まれ年', '1990年1月27日時点の虚歳'],
    tableRows: [
      ['1990年1月26日', '1990年1月27日', '1989年（巳年）', '2歳'],
      ['1990年1月27日', '1990年1月27日', '1990年（午年）', '1歳'],
    ],
    ctaMethod: '計算方法の詳細を見る',
    ctaFaq: 'よくある質問を見る',
    faqEyebrow: 'FAQ',
    faqHeading: 'よくある質問',
    faqLeadPrefix:
      '生年月日からの中国旧暦年齢（虚歳 / Xūsuì）の計算方法や春節の境界、満年齢との違いについての疑問にお答えします。数式の詳細は',
    faqLeadLink: '計算方法',
    faqLeadSuffix: 'をご覧ください。',
    faqs: [
      {
        question: '自分の中国旧暦年齢（虚歳 / Xūsuì）はいくつですか？',
        answer:
          '中国の旧暦年齢（虚歳）は、生まれてから経験した旧暦の年数で計算する伝統的な年齢です。生まれた日が1歳となり、春節ごとに1歳増えるため、満年齢より常に1〜2歳高くなります。上の計算機に生年月日を入力すると、虚歳と現在の周期内の経過旧暦月・週・日を確認できます。',
      },
      {
        question: '旧暦年齢計算機とは何ですか？生年月日からどう調べますか？',
        answer:
          '旧暦年齢計算機は、西暦の生年月日と基準日を中国の太陰太陽暦（旧暦）に変換して虚歳を算出するツールです。生年月日と基準日（初期値は本日）を選ぶだけで、春節の境界を自動判定し両方の年齢を表示します。',
      },
      {
        question: '中国旧暦年齢（虚歳）と満年齢の計算式は？',
        answer:
          '伝統的な虚歳の計算式は「虚歳 ＝（基準日の旧暦年 − 生年月日の旧暦年）＋ 1」です。一方、満年齢は実際のカレンダーの月境界に基づいて満年・月・週・日を計算します。',
      },
      {
        question: '2026年は旧暦の何年ですか？',
        answer:
          '2026年は旧暦の「丙午（ひのえうま）・午年」です。2026年2月17日の春節に始まり、2027年2月5日まで続きます。2026年2月17日より前の日付は前の旧暦年に属します。',
      },
      {
        question: '中国の旧暦年はどのように決まりますか？',
        answer:
          '旧暦年は春節（旧暦1月1日、西暦1月21日〜2月20日頃）から次の春節の前日までです。月の満ち欠け（29日または30日）に基づくため単純な引き算では求められず、本ツールでは lunar-javascript による天文学的暦計算を使用しています。',
      },
      {
        question: 'なぜ旧暦年齢は満年齢より1〜2歳多いのですか？',
        answer:
          '出生時に1歳と数える点と、誕生日の代わりに春節で加齢する点の2つが理由です。その年の誕生日を迎える前や春節直前に生まれた場合は2歳差、それ以外は1歳差になります。',
      },
      {
        question: '旧暦の誕生日と西暦の誕生日の違いは何ですか？',
        answer:
          '西暦の誕生日は毎年同じ太陽暦の日付ですが、旧暦の誕生日は同じ旧暦の月・日（例：旧暦5月5日）を指すため、毎年西暦の日付が前後します（旧暦の1年は平年で354〜355日、閏月のある年は383〜385日です）。',
      },
      {
        question: '中国式産み分けカレンダー（性別予測表）に使う母親の旧暦年齢はどう計算しますか？',
        answer:
          '中国の伝統的な伝承（中国式産み分けカレンダー）では、受胎時の母親の虚歳と受胎した旧暦月が用いられます。母親の生年月日を入力し、「基準日」を受胎日に設定することで確認できます。なお、これらは文化的な風習・娯楽であり、性別を予測する科学的・医学的根拠はありません。',
      },
      {
        question: '閏月（うるうづき）は旧暦年齢に影響しますか？',
        answer:
          'いいえ。閏月（闰月）は季節とのズレを補正するために同じ旧暦年内に挿入される追加の月であり、旧暦年そのものは変わらないため虚歳には影響しません。ただし経過した旧暦月数の計算では正確にカウントされます。',
      },
      {
        question: 'この計算機の旧暦変換はどれくらい正確ですか？',
        answer:
          'lunar-javascript を用い、1900年1月1日から2100年12月31日までの春節日付、大小の月（29日・30日）、閏月、干支を正確に再現しています。',
      },
      {
        question: '入力した生年月日はサーバーに保存されますか？',
        answer:
          'いいえ。すべての計算はお使いのブラウザ内で実行され、入力データが外部サーバーに送信・保存されることはありません。',
      },
    ],
  },
  howItWorks: {
    seoTitle: '中国旧暦年齢（虚歳 / Xūsuì）の計算方法',
    seoDescription:
      '中国の伝統的な数え年（虚歳 / Xūsuì）の計算式、春節の境界ルール、閏月の扱い、満年齢との比較をわかりやすく解説します。',
    breadcrumb: '計算方法',
    eyebrow: '計算ロジック',
    h1: '中国の伝統的な旧暦年齢（虚歳）の仕組み',
    lead: '中国の伝統的な年齢計算「虚歳（Xūsuì）」は、その人が過ごした旧暦の年数によって年齢を数えます。',
    formulaEyebrow: '計算式',
    formulaHeading: '2ステップの正確な計算',
    formulaIntro: '正確な算出のため、「暦変換」と「年齢計算」を分離しています：',
    steps: [
      {
        num: 'ステップ 01',
        title: '両方の年月日を中国旧暦に変換する',
        body: '西暦の生年月日と基準日をそれぞれ旧暦年に変換します。春節より前の日付は前年の旧暦年に属します。',
      },
      {
        num: 'ステップ 02',
        title: '虚歳の公式を適用する',
        body: '両方の旧暦年が確定したら、次の式で計算します：',
        formula: '虚歳 = (基準日の旧暦年 − 出生の旧暦年) + 1',
        note: '最後に 1 を足すのは、出生時を 1 歳とする伝統に基づきます。',
      },
    ],
    comparisonEyebrow: '比較',
    comparisonHeading: '虚歳（Xūsuì）と周歳（Zhōusuì）の違い',
    comparisonHeaders: ['項目', '中国旧暦年齢（虚歳）', '満年齢（周歳）'],
    comparisonRows: [
      ['出生時の年齢', '1歳', '0歳'],
      ['加齢する日', '毎年の春節（旧正月）', '毎年の誕生日'],
      ['基準となる暦', '中国太陰太陽暦（旧暦）', 'グレゴリオ暦（西暦）'],
      ['一般的な差', '1〜2歳高い', '基準（0）'],
    ],
    leapEyebrow: '例外処理',
    leapHeading: '中国の閏月（うるうづき）の扱い',
    leapBodyPrefix:
      '閏月（闰月）は同じ旧暦年の中に挿入されるため、生まれ年や虚歳には影響しません。当サイトでは経過月数や旧暦生年月日において閏月も正確に判定・表示します。詳しくは',
    leapFaqLink: 'よくある質問',
    leapBodySuffix: 'をご覧ください。',
    ctaHeading: '旧暦年齢を調べてみませんか？',
    ctaBody: '生年月日を入力すると、すぐに詳細な内訳が表示されます。',
    ctaBtn: '計算機を開く',
  },
  about: {
    seoTitle: 'このサイトについて — 中国旧暦・数え年計算機',
    seoDescription:
      'chineselunaragecalculator.com について。正確な中国旧暦年齢（虚歳）計算とプライバシー重視の静的設計。',
    breadcrumb: 'このサイトについて',
    eyebrow: 'サイト概要',
    h1: '中国旧暦・数え年計算機について',
    lead: 'chineselunaragecalculator.com は、中国の伝統的な旧暦年齢（虚歳 / Xūsuì）を正確かつシンプルに計算するための専用ツールです。',
    whyHeading: '開発した理由',
    whyP1: '多くの簡易計算機では西暦年齢に単に1を足すだけのため、1月・2月生まれや春節前後の計算で誤った結果になりがちです。',
    whyP2Prefix:
      '当サイトは lunar-javascript で正確な旧暦変換を行い、虚歳ルールを独立して適用しています。詳しくは',
    whyMethodLink: '計算方法',
    whyOr: 'または',
    whyFaqLink: 'よくある質問',
    privacyHeading: '高速・プライバシー重視',
    privacyBody:
      'サイト全体が軽量な静的ページで構成されており、計算はすべてブラウザ内で実行されます。生年月日がサーバーへ送信されることはありません。',
    ctaCalc: '計算機を使う',
    ctaContact: 'お問い合わせ',
  },
  contact: {
    seoTitle: 'お問い合わせ — 中国旧暦・数え年計算機',
    seoDescription: '計算結果の境界条件に関するご質問やご意見をお寄せください。',
    breadcrumb: 'お問い合わせ',
    eyebrow: 'お問い合わせ',
    h1: 'お問い合わせ',
    leadPrefix:
      '春節の境界や表示に関するご質問、ご意見がありましたらメールにてご連絡ください。一般的な疑問は',
    leadFaqLink: 'よくある質問',
    leadSuffix: 'でもご確認いただけます。',
    cardEyebrow: 'メール',
    cardHeading: 'メールサポート',
    cardIntro: '宛先メールアドレス：',
    copyEmail: 'アドレスをコピー',
    copied: 'コピーしました',
    copyUnavailable: 'コピーできません',
    cardNote:
      '計算結果に関するお問い合わせの際は、テストした西暦の生年月日と基準日をお知らせください。',
    ctaBack: '計算機に戻る',
  },
  privacy: {
    seoTitle: 'プライバシーポリシー — 中国旧暦・数え年計算機',
    seoDescription: 'chineselunaragecalculator.com のプライバシーポリシー。すべての計算はブラウザ内で完結します。',
    eyebrow: '法的情報',
    h1: 'プライバシーポリシー',
    effectiveDate: '発効日：2026年12月17日',
    sections: [
      {
        title: '1. ブラウザ内でのローカル計算',
        body: 'chineselunaragecalculator.com は静的ウェブサイトです。入力された生年月日や基準日はブラウザ内のみで処理され、サーバーへの送信・収集・保存は一切行いません。',
      },
      {
        title: '2. URLパラメータ',
        body: '計算結果を共有・ブックマークできるよう URL クエリ（例：?dob=1990-01-26）を更新する場合がありますが、リンクを共有しない限りブラウザ外へ送信されません。',
      },
      {
        title: '3. Cookie とトラッキング',
        body: '当サイトでは広告用 Cookie やトラッキングピクセルを使用していません。ホスティング基盤が可用性・セキュリティ維持のために最小限のアクセスログを記録する場合があります。',
      },
      {
        title: '4. お問い合わせ',
        body: '本ポリシーに関するご質問は以下までご連絡ください：',
        isContact: true,
      },
    ],
  },
  terms: {
    seoTitle: '利用規約 — 中国旧暦・数え年計算機',
    seoDescription: 'chineselunaragecalculator.com の利用規約です。',
    eyebrow: '法的情報',
    h1: '利用規約',
    effectiveDate: '発効日：2026年12月17日',
    sections: [
      {
        title: '1. 情報提供のみを目的とした利用',
        body: '当サイトの旧暦年齢（虚歳）計算結果は一般的な情報・文化的参考のみを目的としており、公的な年齢証明等には使用できません。',
      },
      {
        title: '2. 対応日付範囲',
        body: 'lunar-javascript を用いて1900年1月1日から2100年12月31日まで対応しています。本サイトは無保証（現状有姿）で提供されます。',
      },
      {
        title: '3. 禁止事項',
        body: '当サイトやそのインフラに対する妨害行為・過負荷・不正アクセスを試みないことに同意するものとします。',
      },
      {
        title: '4. お問い合わせ',
        body: '本規約に関するお問い合わせは以下までご連絡ください：',
        isContact: true,
      },
    ],
  },
  notFound: {
    seoTitle: 'ページが見つかりません (404) — 中国旧暦・数え年計算機',
    seoDescription: 'お探しのページは chineselunaragecalculator.com 上に見つかりませんでした。',
    eyebrow: 'エラー 404',
    h1: 'ページが見つかりません',
    body: 'お探しのページは存在しないか移動された可能性があります。計算機またはガイドへお戻りください。',
    ctaHome: '計算機へ戻る',
    ctaMethod: '計算方法',
    ctaFaq: 'よくある質問',
  },
};
