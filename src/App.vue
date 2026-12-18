<script setup lang="ts">
import { Github, Heart, Moon, Sun } from 'lucide-vue-next'
import { darkTheme, NConfigProvider, type GlobalThemeOverrides } from 'naive-ui'
import { watch } from 'vue'
import { useI18n } from 'vue-i18n'
import { RouterLink, RouterView } from 'vue-router'
import { localeOptions, type Locale } from '@/i18n'
import { usePreferencesStore } from '@/stores/preferences'

const store = usePreferencesStore()

const themeOverrides: GlobalThemeOverrides = {
  common: {
    primaryColor: '#171717',
    primaryColorHover: '#404040',
    primaryColorPressed: '#000000',
    primaryColorSuppl: '#171717',
    borderRadius: '2px',
    fontFamily:
      '"Google Sans", ui-sans-system, -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Microsoft YaHei", "Noto Sans SC", sans-serif',
  },
  Button: { borderRadiusMedium: '2px', borderRadiusLarge: '2px' },
}
const { t, locale } = useI18n()

store.applyTheme()
locale.value = store.locale
document.documentElement.lang = store.locale
document.documentElement.dir = store.locale === 'fa' ? 'rtl' : 'ltr'

watch(
  () => store.locale,
  (value) => {
    locale.value = value
    document.title = t('meta.title')
  },
  { immediate: true },
)
</script>

<template>
  <NConfigProvider
    :theme="store.theme === 'dark' ? darkTheme : null"
    :theme-overrides="themeOverrides"
  >
    <div class="relative min-h-dvh">
      <header class="mx-auto flex w-full max-w-6xl items-center justify-between px-5 py-6 sm:px-8">
        <RouterLink to="/" class="group flex items-center gap-3">
          <span class="leading-tight">
            <span class="block font-bold tracking-tight">{{ t('nav.brand') }}</span>
            <span class="block text-xs tracking-[0.22em] opacity-50 uppercase">
              {{ t('nav.support') }}
            </span>
          </span>
        </RouterLink>

        <nav class="flex items-center gap-1.5">
          <button
            type="button"
            class="grid size-10 place-items-center rounded-full border border-stone-300/80 bg-white/70 dark:border-white/15 dark:bg-white/5 transition-colors hover:bg-neutral-950 hover:text-white dark:hover:bg-white dark:hover:text-neutral-950"
            :aria-label="t('nav.theme')"
            :title="t('nav.theme')"
            @click="store.toggleTheme()"
          >
            <Sun v-if="store.theme === 'dark'" class="size-5" />
            <Moon v-else class="size-5" />
          </button>
          <a
            href="https://github.com/MinimaxFlora"
            target="_blank"
            rel="noreferrer"
            class="hidden items-center gap-2 rounded-full bg-neutral-950 px-4 py-2.5 text-sm font-semibold text-white transition-opacity hover:opacity-85 sm:inline-flex dark:bg-white dark:text-neutral-950"
          >
            <Github class="size-4" />
            {{ t('nav.github') }}
          </a>
        </nav>
      </header>

      <div
        class="mx-auto flex w-full max-w-6xl flex-wrap items-center gap-1.5 px-5 sm:px-8"
        role="group"
        :aria-label="t('nav.language')"
      >
        <button
          v-for="option in localeOptions"
          :key="option.key"
          type="button"
          class="rounded-full px-3 py-1.5 text-[13px] transition-colors"
          :class="
            store.locale === option.key
              ? 'bg-neutral-950 font-semibold text-white dark:bg-white dark:text-neutral-950'
              : 'text-stone-500 hover:bg-stone-200/70 hover:text-stone-900 dark:text-stone-400 dark:hover:bg-white/10 dark:hover:text-white'
          "
          :aria-pressed="store.locale === option.key"
          @click="store.setLocale(option.key as Locale)"
        >
          {{ option.label }}
        </button>
      </div>

      <RouterView />

      <footer class="mx-auto w-full max-w-6xl px-5 pt-10 pb-10 sm:px-8">
        <div
          class="flex flex-col items-center justify-between gap-3 border-t border-current/15 pt-7 text-sm opacity-50 sm:flex-row dark:border-white/10"
        >
          <p>© {{ new Date().getFullYear() }} MinimaxFlora</p>
          <p class="inline-flex items-center gap-2">
            <Heart class="size-4" />
            {{ t('footer') }}
          </p>
        </div>
      </footer>
    </div>
  </NConfigProvider>
</template>
