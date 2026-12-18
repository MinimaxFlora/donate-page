import { mount } from '@vue/test-utils'
import { createPinia, setActivePinia } from 'pinia'
import { beforeEach, describe, expect, it } from 'vitest'
import DonateCard from '@/components/DonateCard.vue'
import { amountSchema, paymentMethods, paymentMethodSchema } from '@/config/donate'
import { i18n, messages } from '@/i18n'
import { usePreferencesStore } from '@/stores/preferences'

function flatten(value: unknown, prefix = ''): string[] {
  if (typeof value !== 'object' || value === null) return [prefix]
  return Object.entries(value).flatMap(([key, child]) =>
    flatten(child, prefix ? `${prefix}.${key}` : key),
  )
}

describe('donate config', () => {
  it('keeps both real QR payment methods valid', () => {
    expect(paymentMethods.map((method) => method.id)).toEqual(['wechat', 'alipay'])
    expect(paymentMethods.every((method) => paymentMethodSchema.safeParse(method).success)).toBe(
      true,
    )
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
      props: { method: paymentMethods[0]!, selected: false },
      global: { plugins: [i18n] },
    })
    await wrapper.findAll('button')[1]!.trigger('click')
    expect(wrapper.emitted('open')?.[0]).toEqual([paymentMethods[0]])
  })
})
