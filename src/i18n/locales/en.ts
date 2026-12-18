export default {
  meta: {
    title: 'Support · MinimaxFlora',
  },
  nav: {
    github: 'GitHub',
    theme: 'Toggle color theme',
    language: 'Language',
  },
  hero: {
    title: 'Keep open source moving forward.',
    subtitle:
      'Every contribution becomes servers, test devices, and one more issue fixed late at night. Thank you for standing with these projects.',
    note: 'A donation is encouragement for the developer and comes with no guarantee for the projects.',
  },
  checkout: {
    amount: 'Choose an amount',
    custom: 'Custom amount',
    placeholder: 'Custom amount',
    unit: 'CNY',
    invalid: 'Enter at least ¥1 with at most two decimal places.',
    method: 'Online payment',
    pay: 'Pay now',
    redirecting: 'Redirecting…',
    total: 'Total',
    secure: 'Signing and credentials stay on the server; this page stores no payment details.',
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
        text: 'Real routers and hardware, not just “works on my machine”.',
      },
      time: {
        title: 'Maintenance and iteration',
        text: 'Fixing issues, keeping up with upstream, and writing clear docs.',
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
  footerBrand: 'Support the author',
  notFound: {
    title: 'Page not found',
    back: 'Back home',
  },
} as const
