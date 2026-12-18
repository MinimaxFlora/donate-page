import { createI18n } from 'vue-i18n'

export const messages = {
  'zh-CN': {
    meta: { title: '赞助支持 · MinimaxFlora' },
    nav: {
      brand: 'MinimaxFlora',
      support: '赞助支持',
      github: 'GitHub',
      theme: '切换深浅色',
      language: 'Switch to English',
    },
    hero: {
      badge: '开源赞助',
      titleA: '让开源，',
      titleB: '继续发生。',
      subtitle:
        '您的每一份心意，都会变成服务器、测试设备与深夜里多修好的一个问题。感谢您与这些项目站在一起。',
      primary: '选择赞助方式',
      secondary: '赞助用途',
      note: '微信与支付宝均可，金额随心。',
      cardLabel: 'SUPPORT OPEN SOURCE',
      cardTitle: '感谢每一位支持者',
      cardText: '不设门槛，不做承诺之外的事。每一份支持，都被认真珍惜。',
    },
    amount: {
      title: '一份心意',
      subtitle: '先选一个金额，再扫码时手动输入。也可以完全随心。',
      custom: '自定义金额',
      placeholder: '输入金额',
      unit: '元',
      selected: '已选 ¥{amount}，扫码后请手动输入',
      invalid: '请输入大于 0、最多两位小数的金额',
      clear: '随心赞助',
    },
    payment: {
      title: '扫码赞助',
      subtitle: '直接扫描卡片中的二维码，或点击放大保存。',
      view: '放大查看',
      download: '保存二维码',
      close: '关闭',
      scanTip: '请使用{tool}扫一扫',
      amountTip: '本次心意 ¥{amount}，请在付款页面手动输入。',
      longPress: '手机上可长按图片保存后识别。',
      wechat: { name: '微信支付', tool: '微信', desc: '使用微信扫一扫完成赞助' },
      alipay: { name: '支付宝', tool: '支付宝', desc: '使用支付宝扫一扫完成赞助' },
    },
    purpose: {
      title: '赞助会用在哪里',
      subtitle: '每一份支持都有具体的去处。',
      items: {
        server: { title: '服务器与域名', text: '站点、源与服务的持续运行。' },
        device: { title: '开发与测试设备', text: '路由器与真机验证，少一些“本地能跑”。' },
        time: { title: '维护与迭代', text: '修问题、跟进上游、把文档写清楚。' },
      },
    },
    thanks: {
      title: '谢谢您',
      text: '无论是否赞助，愿意使用、反馈与分享这些项目，本身就是很大的支持。',
      back: '回到赞助页',
      github: '去 GitHub 看看',
    },
    footer: '用心维护开源 · 感谢每一位支持者',
    notFound: { title: '页面不存在', back: '回到首页' },
  },
  en: {
    meta: { title: 'Support · MinimaxFlora' },
    nav: {
      brand: 'MinimaxFlora',
      support: 'Support',
      github: 'GitHub',
      theme: 'Toggle color theme',
      language: '切换到中文',
    },
    hero: {
      badge: 'Open-source support',
      titleA: 'Keep open source',
      titleB: 'moving forward.',
      subtitle:
        'Every contribution becomes servers, test devices, and one more issue fixed late at night. Thank you for standing with these projects.',
      primary: 'Choose a payment method',
      secondary: 'Where it goes',
      note: 'WeChat Pay and Alipay are supported. Any amount is appreciated.',
      cardLabel: 'SUPPORT OPEN SOURCE',
      cardTitle: 'Thank you to every supporter',
      cardText: 'No thresholds and no empty promises. Every contribution is genuinely appreciated.',
    },
    amount: {
      title: 'A small gesture',
      subtitle:
        'Pick an amount, then enter it manually after scanning. Or simply follow your heart.',
      custom: 'Custom amount',
      placeholder: 'Enter amount',
      unit: 'CNY',
      selected: 'Selected ¥{amount}. Please enter it manually after scanning.',
      invalid: 'Enter an amount above 0 with at most two decimal places.',
      clear: 'Any amount',
    },
    payment: {
      title: 'Scan to support',
      subtitle: 'Scan the QR code on a card directly, or open it to save a larger copy.',
      view: 'Enlarge',
      download: 'Save QR code',
      close: 'Close',
      scanTip: 'Scan with {tool}',
      amountTip: 'Your selected amount is ¥{amount}. Please enter it on the payment page.',
      longPress: 'On mobile, long-press the image to save and recognize it.',
      wechat: { name: 'WeChat Pay', tool: 'WeChat', desc: 'Scan with WeChat to support' },
      alipay: { name: 'Alipay', tool: 'Alipay', desc: 'Scan with Alipay to support' },
    },
    purpose: {
      title: 'Where your support goes',
      subtitle: 'Every contribution has a concrete purpose.',
      items: {
        server: {
          title: 'Servers and domains',
          text: 'Keeping sites, feeds, and services online.',
        },
        device: {
          title: 'Development and test devices',
          text: 'Real routers and hardware, not just “works locally”.',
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
    notFound: { title: 'Page not found', back: 'Back home' },
  },
} as const

export type Locale = keyof typeof messages

export const i18n = createI18n({
  legacy: false,
  locale: 'zh-CN',
  fallbackLocale: 'zh-CN',
  messages,
})
