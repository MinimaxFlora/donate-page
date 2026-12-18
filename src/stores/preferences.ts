import { defineStore } from 'pinia'
import { z } from 'zod'
import { amountSchema, type PaymentMethod } from '@/config/donate'
import type { Locale } from '@/i18n'

const storageKey = 'donate-page-preferences'

const preferencesSchema = z.object({
  theme: z.enum(['light', 'dark']),
  locale: z.enum(['zh-CN', 'en']),
  amount: amountSchema.nullable(),
  method: z.enum(['wechat', 'alipay']).nullable(),
})

export type Preferences = z.infer<typeof preferencesSchema>

function initialPreferences(): Preferences {
  const fallback: Preferences = {
    theme:
      typeof window !== 'undefined' && window.matchMedia('(prefers-color-scheme: dark)').matches
        ? 'dark'
        : 'light',
    locale:
      typeof navigator !== 'undefined' && !navigator.language.toLowerCase().startsWith('zh')
        ? 'en'
        : 'zh-CN',
    amount: 18.8,
    method: null,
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
      this.persist()
    },
    toggleLocale() {
      this.setLocale(this.locale === 'zh-CN' ? 'en' : 'zh-CN')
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
