export default {
  meta: {
    title: 'サポート · MinimaxFlora',
  },
  nav: {
    github: 'GitHub',
    theme: 'テーマ切替',
    language: '言語',
  },
  hero: {
    title: 'オープンソースを、前に進めよう。',
    subtitle:
      '皆さまの支援はサーバーやテスト機材、そして夜更けに直すもう一つの不具合になります。ありがとうございます。',
    note: '寄付は開発者への応援であり、プロジェクトを保証するものではありません。',
  },
  checkout: {
    amount: '支援額を選択',
    custom: '金額を指定',
    placeholder: '金額を指定',
    unit: '元',
    invalid: '¥1 以上、小数点以下2桁までで入力してください。',
    method: 'オンライン決済',
    pay: '今すぐ支払う',
    redirecting: '移動中…',
    total: '合計',
    secure: '署名と認証情報はサーバー側のみで処理され、このページは決済情報を保存しません。',
    failed: '注文を作成できませんでした',
    close: 'OK',
    wechat: 'WeChat Pay',
    alipay: 'Alipay',
    usdt: 'テザー (USDT)',
  },
  purpose: {
    title: '支援の使い道',
    items: {
      server: {
        title: 'サーバーとドメイン',
        text: 'サイトやサービスの継続運用。',
      },
      device: {
        title: '開発・テスト機材',
        text: '実機のルーターとハードウェアで検証します。',
      },
      time: {
        title: '保守と改善',
        text: '不具合修正、上流の更新への追従、明確なドキュメント。',
      },
    },
  },
  thanks: {
    title: 'ありがとうございます',
    text: '寄付の有無にかかわらず、使って、報告して、共有していただくことが大きな支援です。',
    back: 'サポートページへ',
    github: 'GitHub を見る',
  },
  footer: '心を込めて保守しています · すべての支援者に感謝',
  footerBrand: '作者を支援',
  notFound: {
    title: 'ページが見つかりません',
    back: 'ホームへ',
  },
} as const
