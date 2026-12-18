import { createI18n } from 'vue-i18n'

export const localeOptions = [
  { label: '简体中文', key: 'zh-CN' },
  { label: '繁體中文', key: 'zh-TW' },
  { label: 'English', key: 'en' },
  { label: '한국어', key: 'ko' },
  { label: '日本語', key: 'ja' },
  { label: 'Русский', key: 'ru' },
  { label: 'فارسی', key: 'fa' },
] as const

export const messages = {
  'zh-CN': {
    meta: {
      title: '赞助支持 · MinimaxFlora',
    },
    nav: {
      brand: 'MinimaxFlora',
      support: '赞助支持',
      github: 'GitHub',
      theme: '切换深浅色',
      language: '语言',
    },
    hero: {
      badge: '开源赞助',
      title: '让开源，继续发生。',
      subtitle:
        '您的每一份心意，都会变成服务器、测试设备与深夜里多修好的一个问题。感谢您与这些项目站在一起。',
      note: '捐助性质，更多是对开发者的一种鼓励，不对项目做保证，请知悉。',
    },
    checkout: {
      amount: '请选择赞助金额',
      custom: '自定义金额',
      placeholder: '输入金额（最低 ¥1）',
      unit: '元',
      invalid: '请输入不低于 ¥1、最多两位小数的金额',
      method: '在线支付',
      pay: '立即支付',
      redirecting: '正在跳转…',
      total: '合计',
      secure: '签名与密钥只在服务端处理，页面不保存支付凭据。',
      failed: '创建订单失败',
      close: '知道了',
      wechat: '微信支付',
      alipay: '支付宝',
      usdt: '泰达币 USDT',
    },
    purpose: {
      title: '赞助会用在哪里',
      items: {
        server: {
          title: '服务器与域名',
          text: '站点、源与服务的持续运行。',
        },
        device: {
          title: '开发与测试设备',
          text: '路由器与真机验证，少一些“本地能跑”。',
        },
        time: {
          title: '维护与迭代',
          text: '修问题、跟进上游、把文档写清楚。',
        },
      },
    },
    thanks: {
      title: '谢谢您',
      text: '无论是否赞助，愿意使用、反馈与分享这些项目，本身就是很大的支持。',
      back: '回到赞助页',
      github: '去 GitHub 看看',
    },
    footer: '用心维护开源 · 感谢每一位支持者',
    notFound: {
      title: '页面不存在',
      back: '回到首页',
    },
  },
  'zh-TW': {
    meta: {
      title: '贊助支援 · MinimaxFlora',
    },
    nav: {
      brand: 'MinimaxFlora',
      support: '贊助支援',
      github: 'GitHub',
      theme: '切換深淺色',
      language: '語言',
    },
    hero: {
      badge: '開源贊助',
      title: '讓開源，繼續發生。',
      subtitle:
        '您的每一份心意，都會變成伺服器、測試裝置與深夜裡多修好的一個問題。感謝您與這些專案站在一起。',
      note: '捐助性質，更多是對開發者的一種鼓勵，不對專案做保證，請知悉。',
    },
    checkout: {
      amount: '請選擇贊助金額',
      custom: '自訂金額',
      placeholder: '輸入金額（最低 ¥1）',
      unit: '元',
      invalid: '請輸入不低於 ¥1、最多兩位小數的金額',
      method: '線上支付',
      pay: '立即支付',
      redirecting: '正在跳轉…',
      total: '合計',
      secure: '簽名與金鑰只在伺服器端處理，頁面不保存支付憑據。',
      failed: '建立訂單失敗',
      close: '知道了',
      wechat: '微信支付',
      alipay: '支付寶',
      usdt: '泰達幣 USDT',
    },
    purpose: {
      title: '贊助會用在哪裡',
      items: {
        server: {
          title: '伺服器與網域',
          text: '站點、來源與服務的持續運行。',
        },
        device: {
          title: '開發與測試裝置',
          text: '路由器與真機驗證，少一些「本地能跑」。',
        },
        time: {
          title: '維護與迭代',
          text: '修問題、跟進上游、把文件寫清楚。',
        },
      },
    },
    thanks: {
      title: '謝謝您',
      text: '無論是否贊助，願意使用、回饋與分享這些專案，本身就是很大的支援。',
      back: '回到贊助頁',
      github: '去 GitHub 看看',
    },
    footer: '用心維護開源 · 感謝每一位支持者',
    notFound: {
      title: '頁面不存在',
      back: '回到首頁',
    },
  },
  en: {
    meta: {
      title: 'Support · MinimaxFlora',
    },
    nav: {
      brand: 'MinimaxFlora',
      support: 'Support',
      github: 'GitHub',
      theme: 'Toggle color theme',
      language: 'Language',
    },
    hero: {
      badge: 'Open-source support',
      title: 'Keep open source moving forward.',
      subtitle:
        'Every contribution becomes servers, test devices, and one more issue fixed late at night. Thank you for standing with these projects.',
      note: 'A donation is encouragement for the developer and comes with no guarantee for the projects.',
    },
    checkout: {
      amount: 'Choose an amount',
      custom: 'Custom amount',
      placeholder: 'Enter amount (min ¥1)',
      unit: 'CNY',
      invalid: 'Enter at least ¥1 with at most two decimal places.',
      method: 'Online payment',
      pay: 'Pay now',
      redirecting: 'Redirecting…',
      total: 'Total',
      secure: 'Signing and credentials stay on the server; this page stores no payment secrets.',
      failed: 'Could not create the order',
      close: 'OK',
      wechat: 'WeChat Pay',
      alipay: 'Alipay',
      usdt: 'Tether (USDT)',
    },
    purpose: {
      title: 'Where your support goes',
      items: {
        server: {
          title: 'Servers and domains',
          text: 'Keeping sites, feeds, and services online.',
        },
        device: {
          title: 'Development and test devices',
          text: 'Real routers and hardware, not just works locally.',
        },
        time: {
          title: 'Maintenance and iteration',
          text: 'Fixing issues, following upstream, and writing clear docs.',
        },
      },
    },
    thanks: {
      title: 'Thank you',
      text: 'Whether or not you donate, using, reporting, and sharing these projects is already meaningful support.',
      back: 'Back to support page',
      github: 'Visit GitHub',
    },
    footer: 'Maintained with care · Thank you to every supporter',
    notFound: {
      title: 'Page not found',
      back: 'Back home',
    },
  },
  ko: {
    meta: {
      title: '후원 · MinimaxFlora',
    },
    nav: {
      brand: 'MinimaxFlora',
      support: '후원',
      github: 'GitHub',
      theme: '테마 전환',
      language: '언어',
    },
    hero: {
      badge: '오픈소스 후원',
      title: '오픈소스가 계속되도록.',
      subtitle:
        '여러분의 후원은 서버와 테스트 장비, 그리고 밤늦게 해결하는 또 하나의 문제가 됩니다. 함께해 주셔서 감사합니다.',
      note: '후원은 개발자를 응원하는 기부이며 프로젝트를 보장하지 않습니다.',
    },
    checkout: {
      amount: '후원 금액 선택',
      custom: '직접 입력',
      placeholder: '금액 입력 (최소 ¥1)',
      unit: '위안',
      invalid: '¥1 이상, 소수점 두 자리 이하로 입력하세요.',
      method: '온라인 결제',
      pay: '지금 결제',
      redirecting: '이동 중…',
      total: '합계',
      secure: '서명과 자격 증명은 서버에서만 처리되며 이 페이지는 결제 비밀을 저장하지 않습니다.',
      failed: '주문을 만들 수 없습니다',
      close: '확인',
      wechat: '위챗페이',
      alipay: '알리페이',
      usdt: '테더 (USDT)',
    },
    purpose: {
      title: '후원금 사용처',
      items: {
        server: {
          title: '서버와 도메인',
          text: '사이트와 서비스의 지속적인 운영.',
        },
        device: {
          title: '개발·테스트 장비',
          text: '실제 라우터와 하드웨어로 검증합니다.',
        },
        time: {
          title: '유지보수와 개선',
          text: '문제 수정, 업스트림 추적, 명확한 문서 작성.',
        },
      },
    },
    thanks: {
      title: '감사합니다',
      text: '후원 여부와 관계없이 사용하고 피드백하고 공유해 주시는 것만으로 큰 응원이 됩니다.',
      back: '후원 페이지로',
      github: 'GitHub 방문',
    },
    footer: '정성껏 유지보수합니다 · 모든 후원자께 감사합니다',
    notFound: {
      title: '페이지를 찾을 수 없습니다',
      back: '홈으로',
    },
  },
  ja: {
    meta: {
      title: 'サポート · MinimaxFlora',
    },
    nav: {
      brand: 'MinimaxFlora',
      support: 'サポート',
      github: 'GitHub',
      theme: 'テーマ切替',
      language: '言語',
    },
    hero: {
      badge: 'オープンソース支援',
      title: 'オープンソースを、前に進めよう。',
      subtitle:
        '皆さまの支援はサーバーやテスト機材、そして夜更けに直すもう一つの不具合になります。ありがとうございます。',
      note: '寄付は開発者への応援であり、プロジェクトを保証するものではありません。',
    },
    checkout: {
      amount: '支援額を選択',
      custom: '金額を指定',
      placeholder: '金額を入力（最低 ¥1）',
      unit: '元',
      invalid: '¥1 以上、小数点以下2桁までで入力してください。',
      method: 'オンライン決済',
      pay: '今すぐ支払う',
      redirecting: '移動中…',
      total: '合計',
      secure: '署名と認証情報はサーバー側のみで処理され、このページは決済秘密を保存しません。',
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
          text: '不具合修正、上流追従、明確なドキュメント。',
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
    notFound: {
      title: 'ページが見つかりません',
      back: 'ホームへ',
    },
  },
  ru: {
    meta: {
      title: 'Поддержка · MinimaxFlora',
    },
    nav: {
      brand: 'MinimaxFlora',
      support: 'Поддержка',
      github: 'GitHub',
      theme: 'Сменить тему',
      language: 'Язык',
    },
    hero: {
      badge: 'Поддержка open source',
      title: 'Пусть open source движется дальше.',
      subtitle:
        'Каждый вклад превращается в серверы, тестовые устройства и ещё одну исправленную поздно ночью проблему. Спасибо, что вы с этими проектами.',
      note: 'Пожертвование — это поддержка разработчика и не даёт гарантий по проектам.',
    },
    checkout: {
      amount: 'Выберите сумму',
      custom: 'Своя сумма',
      placeholder: 'Введите сумму (мин. ¥1)',
      unit: 'CNY',
      invalid: 'Введите не менее ¥1, не более двух знаков после запятой.',
      method: 'Онлайн-оплата',
      pay: 'Оплатить',
      redirecting: 'Переход…',
      total: 'Итого',
      secure:
        'Подпись и учётные данные обрабатываются только на сервере; страница не хранит платёжных секретов.',
      failed: 'Не удалось создать заказ',
      close: 'Понятно',
      wechat: 'WeChat Pay',
      alipay: 'Alipay',
      usdt: 'Tether (USDT)',
    },
    purpose: {
      title: 'Куда идёт поддержка',
      items: {
        server: {
          title: 'Серверы и домены',
          text: 'Непрерывная работа сайтов и сервисов.',
        },
        device: {
          title: 'Устройства для разработки и тестов',
          text: 'Настоящие роутеры и оборудование.',
        },
        time: {
          title: 'Сопровождение и развитие',
          text: 'Исправления, следование за upstream и понятная документация.',
        },
      },
    },
    thanks: {
      title: 'Спасибо',
      text: 'Независимо от пожертвования, использование, отзывы и распространение проектов — уже большая поддержка.',
      back: 'На страницу поддержки',
      github: 'Открыть GitHub',
    },
    footer: 'Сопровождается с заботой · Спасибо каждому',
    notFound: {
      title: 'Страница не найдена',
      back: 'На главную',
    },
  },
  fa: {
    meta: {
      title: 'حمایت · MinimaxFlora',
    },
    nav: {
      brand: 'MinimaxFlora',
      support: 'حمایت',
      github: 'GitHub',
      theme: 'تغییر پوسته',
      language: 'زبان',
    },
    hero: {
      badge: 'حمایت از متن‌باز',
      title: 'بگذاریم متن‌باز ادامه پیدا کند.',
      subtitle:
        'هر حمایت شما به سرور، دستگاه تست و یک مشکل دیگر که نیمه‌شب حل می‌شود تبدیل می‌شود. ممنون که کنار این پروژه‌ها هستید.',
      note: 'کمک مالی تشویقی برای توسعه‌دهنده است و تضمینی برای پروژه‌ها ندارد.',
    },
    checkout: {
      amount: 'مبلغ حمایت را انتخاب کنید',
      custom: 'مبلغ دلخواه',
      placeholder: 'مبلغ را وارد کنید (حداقل ¥1)',
      unit: 'یوان',
      invalid: 'حداقل ¥1 با حداکثر دو رقم اعشار وارد کنید.',
      method: 'پرداخت آنلاین',
      pay: 'پرداخت',
      redirecting: 'در حال انتقال…',
      total: 'مجموع',
      secure:
        'امضا و اطلاعات پرداخت فقط در سرور پردازش می‌شود و این صفحه هیچ راز پرداختی نگه نمی‌دارد.',
      failed: 'سفارش ساخته نشد',
      close: 'باشه',
      wechat: 'WeChat Pay',
      alipay: 'Alipay',
      usdt: 'تتر (USDT)',
    },
    purpose: {
      title: 'حمایت شما کجا مصرف می‌شود',
      items: {
        server: {
          title: 'سرور و دامنه',
          text: 'روشن نگه داشتن سایت‌ها و سرویس‌ها.',
        },
        device: {
          title: 'دستگاه توسعه و تست',
          text: 'روتر و سخت‌افزار واقعی.',
        },
        time: {
          title: 'نگهداری و بهبود',
          text: 'رفع مشکل، دنبال کردن upstream و مستندات روشن.',
        },
      },
    },
    thanks: {
      title: 'ممنون',
      text: 'چه حمایت مالی کنید چه نکنید، استفاده، بازخورد و اشتراک‌گذاری این پروژه‌ها خودش حمایت بزرگی است.',
      back: 'بازگشت به صفحه حمایت',
      github: 'مشاهده GitHub',
    },
    footer: 'با دقت نگهداری می‌شود · ممنون از همه حامیان',
    notFound: {
      title: 'صفحه پیدا نشد',
      back: 'بازگشت به خانه',
    },
  },
} as const

export type Locale = keyof typeof messages

export const i18n = createI18n({
  legacy: false,
  locale: 'zh-CN',
  fallbackLocale: 'zh-CN',
  messages,
})
