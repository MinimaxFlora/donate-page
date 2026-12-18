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
      subtitle: '选择金额后跳转易支付收银台完成付款。',
      custom: '自定义金额',
      placeholder: '输入金额',
      unit: '元',
      selected: '已选 ¥{amount}',
      invalid: '请输入大于 0、最多两位小数的金额',
      clear: '随心赞助',
    },
    payment: {
      title: '在线赞助',
      subtitle: '选择支付方式，安全跳转易支付收银台。',
      pay: '立即赞助',
      redirecting: '正在跳转…',
      failed: '支付暂未开通或创建订单失败，请稍后再试。',
      secure: '签名与密钥只在服务端处理，页面不保存支付凭据。',
      wechat: { name: '微信支付', desc: '跳转微信支付完成赞助' },
      alipay: { name: '支付宝', desc: '跳转支付宝完成赞助' },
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
      subtitle: 'Pick an amount, then continue to the secure checkout.',
      custom: 'Custom amount',
      placeholder: 'Enter amount',
      unit: 'CNY',
      selected: 'Selected ¥{amount}',
      invalid: 'Enter an amount above 0 with at most two decimal places.',
      clear: 'Any amount',
    },
    payment: {
      title: 'Support online',
      subtitle: 'Choose a method and continue to the secure checkout.',
      pay: 'Support now',
      redirecting: 'Redirecting…',
      failed: 'Payment is not available yet or order creation failed. Please try again later.',
      secure: 'Signing and credentials stay on the server; this page stores no payment secrets.',
      wechat: { name: 'WeChat Pay', desc: 'Continue with WeChat Pay' },
      alipay: { name: 'Alipay', desc: 'Continue with Alipay' },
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
