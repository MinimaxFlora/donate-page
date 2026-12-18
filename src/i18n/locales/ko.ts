export default {
  meta: {
    title: '후원 · MinimaxFlora',
  },
  nav: {
    github: 'GitHub',
    theme: '테마 전환',
    language: '언어',
  },
  hero: {
    title: '오픈소스가 계속되도록.',
    subtitle:
      '여러분의 후원은 서버와 테스트 장비, 그리고 밤늦게 해결하는 또 하나의 문제가 됩니다. 함께해 주셔서 감사합니다.',
    note: '후원은 개발자를 응원하는 기부이며 프로젝트를 보장하지 않습니다.',
  },
  checkout: {
    amount: '후원 금액 선택',
    custom: '직접 입력',
    placeholder: '직접 입력',
    unit: '위안',
    invalid: '¥1 이상, 소수점 두 자리 이하로 입력하세요.',
    method: '온라인 결제',
    pay: '지금 결제',
    redirecting: '이동 중…',
    total: '합계',
    secure: '서명과 자격 증명은 서버에서만 처리되며, 이 페이지에는 결제 정보가 저장되지 않습니다.',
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
        text: '문제 수정, 업스트림 업데이트 반영, 명확한 문서 작성.',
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
  footerBrand: '작가 후원하기',
  notFound: {
    title: '페이지를 찾을 수 없습니다',
    back: '홈으로',
  },
} as const
