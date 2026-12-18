import { mount } from '@vue/test-utils'
import { createPinia, setActivePinia } from 'pinia'
import { beforeEach, describe, expect, it } from 'vitest'
import DonateCard from '@/components/DonateCard.vue'
import {
  amountSchema,
  createOrderResponseSchema,
  paymentMethods,
  paymentMethodSchema,
} from '@/config/donate'
import { i18n, messages } from '@/i18n'
import { usePreferencesStore } from '@/stores/preferences'

function flatten(value: unknown, prefix = ''): string[] {
  if (typeof value !== 'object' || value === null) return [prefix]
  return Object.entries(value).flatMap(([key, child]) =>
    flatten(child, prefix ? `${prefix}.${key}` : key),
  )
}

describe('donate config', () => {
  it('keeps both payment methods valid', () => {
    expect(paymentMethods.map((method) => method.id)).toEqual(['wechat', 'alipay'])
    expect(paymentMethods.every((method) => paymentMethodSchema.safeParse(method).success)).toBe(
      true,
    )
  })

  it('validates pay-api order responses', () => {
    expect(
      createOrderResponseSchema.safeParse({
        ok: true,
        out_trade_no: 'D1',
        pay_url: 'https://www.ezfp.cn/checkout',
      }).success,
    ).toBe(true)
    expect(
      createOrderResponseSchema.safeParse({ out_trade_no: 'D1', pay_url: 'http://x.test' }).success,
    ).toBe(false)
    expect(createOrderResponseSchema.safeParse({ out_trade_no: 'D1' }).success).toBe(false)
  })

  it('validates amounts with at most two decimals', () => {
    expect(amountSchema.safeParse(6.66).success).toBe(true)
    expect(amountSchema.safeParse(6.666).success).toBe(false)
    expect(amountSchema.safeParse(0).success).toBe(false)
  })
})

describe('preferences store', () => {
  beforeEach(() => {
    localStorage.clear()
    setActivePinia(createPinia())
  })

  it('persists amount, method, theme, and locale', () => {
    const store = usePreferencesStore()
    store.setAmount(18.8)
    store.setMethod('alipay')
    store.setLocale('en')
    const before = store.theme
    store.toggleTheme()
    expect(store.theme).not.toBe(before)
    expect(JSON.parse(localStorage.getItem('donate-page-preferences') ?? '{}')).toMatchObject({
      amount: 18.8,
      method: 'alipay',
      locale: 'en',
    })
  })
})

describe('i18n', () => {
  it('keeps Chinese and English keys in parity', () => {
    expect(flatten(messages.en).sort()).toEqual(flatten(messages['zh-CN']).sort())
  })
})

describe('DonateCard', () => {
  it('emits the selected payment method', async () => {
    const wrapper = mount(DonateCard, {
      props: { method: paymentMethods[0]!, selected: false, loading: false, disabled: false },
      global: { plugins: [i18n] },
    })
    await wrapper.findAll('button')[0]!.trigger('click')
    expect(wrapper.emitted('pay')?.[0]).toEqual([paymentMethods[0]])
  })
})
