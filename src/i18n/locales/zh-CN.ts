export default {
  meta: {
    title: '赞助支持 · MinimaxFlora',
  },
  nav: {
    github: 'GitHub',
    theme: '切换深浅色',
    language: '语言',
  },
  hero: {
    title: '让开源，继续发生。',
    subtitle:
      '您的每一份心意，都会变成服务器、测试设备与深夜里多修好的一个问题。感谢您与这些项目站在一起。',
    note: '捐助性质，更多是对开发者的一种鼓励，不对项目做保证，请知悉。',
  },
  checkout: {
    amount: '请选择赞助金额',
    custom: '自定义金额',
    placeholder: '自定义金额',
    unit: '元',
    invalid: '请输入不低于 ¥1、最多两位小数的金额',
    method: '在线支付',
    pay: '立即支付',
    redirecting: '正在跳转…',
    total: '合计',
    secure: '签名与密钥只在服务端处理，页面不保存支付信息。',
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
        text: '路由器与真机验证，少一些只在本地能跑的情况。',
      },
      time: {
        title: '维护与迭代',
        text: '修问题、跟进上游更新、把文档写清楚。',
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
  footerBrand: '打赏作者',
  notFound: {
    title: '页面不存在',
    back: '回到首页',
  },
} as const
