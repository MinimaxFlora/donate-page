export default {
  meta: {
    title: '贊助支援 · MinimaxFlora',
  },
  nav: {
    github: 'GitHub',
    theme: '切換深淺色',
    language: '語言',
  },
  hero: {
    title: '讓開源，繼續發生。',
    subtitle:
      '您的每一份心意，都會變成伺服器、測試裝置與深夜裡多修好的一個問題。感謝您與這些專案站在一起。',
    note: '捐助性質，更多是對開發者的一種鼓勵，不對專案做保證，請知悉。',
  },
  checkout: {
    amount: '請選擇贊助金額',
    custom: '自訂金額',
    placeholder: '自訂金額',
    unit: '元',
    invalid: '請輸入不低於 ¥1、最多兩位小數的金額',
    method: '線上支付',
    pay: '立即支付',
    redirecting: '正在跳轉…',
    total: '合計',
    secure: '簽名與金鑰只在伺服器端處理，頁面不保存支付資訊。',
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
        text: '修問題、跟進上游更新、把文件寫清楚。',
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
  footerBrand: '打賞作者',
  notFound: {
    title: '頁面不存在',
    back: '回到首頁',
  },
} as const
