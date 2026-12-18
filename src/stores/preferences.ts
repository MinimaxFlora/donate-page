import { defineStore } from 'pinia'
import { z } from 'zod'
import { amountSchema, type PaymentMethod } from '@/config/donate'
import type { Locale } from '@/i18n'

const storageKey = 'donate-page-preferences'

const preferencesSchema = z.object({
  theme: z.enum(['light', 'dark']),
  locale: z.enum(['zh-CN', 'zh-TW', 'en', 'ko', 'ja', 'ru', 'fa']),
  amount: amountSchema.nullable(),
  method: z.enum(['wechat', 'alipay', 'usdt']).nullable(),
})

export type Preferences = z.infer<typeof preferencesSchema>

function detectLocale(): Locale {
  if (typeof navigator === 'undefined') return 'zh-CN'
  const lang = navigator.language.toLowerCase()
  if (lang.startsWith('zh-tw') || lang.startsWith('zh-hk') || lang.startsWith('zh-mo'))
    return 'zh-TW'
  if (lang.startsWith('zh')) return 'zh-CN'
  if (lang.startsWith('ko')) return 'ko'
  if (lang.startsWith('ja')) return 'ja'
  if (lang.startsWith('ru')) return 'ru'
  if (lang.startsWith('fa')) return 'fa'
  return 'en'
}

function initialPreferences(): Preferences {
  const fallback: Preferences = {
    theme:
      typeof window !== 'undefined' && window.matchMedia('(prefers-color-scheme: dark)').matches
        ? 'dark'
        : 'light',
    locale: detectLocale(),
    amount: 18.8,
    method: 'alipay',
  }

  try {
    const raw = localStorage.getItem(storageKey)
    return raw ? preferencesSchema.parse({ ...fallback, ...JSON.parse(raw) }) : fallback
  } catch {
    return fallback
  }
}

export const usePreferencesStore = defineStore('preferences', {
  state: (): Preferences => initialPreferences(),
  actions: {
    persist() {
      localStorage.setItem(storageKey, JSON.stringify(this.$state))
    },
    applyTheme() {
      document.documentElement.classList.toggle('dark', this.theme === 'dark')
      document.documentElement.style.colorScheme = this.theme
    },
    toggleTheme() {
      this.theme = this.theme === 'dark' ? 'light' : 'dark'
      this.applyTheme()
      this.persist()
    },
    setLocale(locale: Locale) {
      this.locale = locale
      document.documentElement.lang = locale
      document.documentElement.dir = locale === 'fa' ? 'rtl' : 'ltr'
      this.persist()
    },
    setAmount(amount: number | null) {
      this.amount = amount === null ? null : amountSchema.parse(amount)
      this.persist()
    },
    setMethod(method: PaymentMethod['id'] | null) {
      this.method = method
      this.persist()
    },
  },
})
