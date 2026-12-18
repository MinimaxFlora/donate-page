import { createI18n } from 'vue-i18n'
import zhCN from './locales/zh-CN'
import zhTW from './locales/zh-TW'
import en from './locales/en'
import ko from './locales/ko'
import ja from './locales/ja'
import ru from './locales/ru'
import fa from './locales/fa'

export const localeOptions = [
  { label: '简体中文', key: 'zh-CN' },
  { label: '繁體中文', key: 'zh-TW' },
  { label: 'English', key: 'en' },
  { label: '한국어', key: 'ko' },
  { label: '日本語', key: 'ja' },
  { label: 'Русский', key: 'ru' },
  { label: 'فارسی', key: 'fa' },
] as const

export const messages = {
  'zh-CN': zhCN,
  'zh-TW': zhTW,
  en,
  ko,
  ja,
  ru,
  fa,
} as const

export type Locale = keyof typeof messages

export const i18n = createI18n({
  legacy: false,
  locale: 'zh-CN',
  fallbackLocale: 'zh-CN',
  messages,
})
