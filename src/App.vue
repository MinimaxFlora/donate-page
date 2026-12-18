<script setup lang="ts">
import { ChevronDown, Github, Heart, Moon, Sun } from 'lucide-vue-next'
import { darkTheme, NConfigProvider, NDropdown, type GlobalThemeOverrides } from 'naive-ui'
import { computed, watch } from 'vue'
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
const currentLocaleLabel = computed(
  () => localeOptions.find((option) => option.key === store.locale)?.label ?? '简体中文',
)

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
    <div class="relative flex h-dvh flex-col overflow-hidden">
      <header
        class="mx-auto flex w-full max-w-6xl shrink-0 items-center justify-between px-5 py-3 sm:px-8"
      >
        <RouterLink to="/" aria-label="Home"
          ><img src="/logo.svg" alt="" class="size-9"
        /></RouterLink>

        <nav class="flex items-center gap-1.5">
          <NDropdown
            trigger="click"
            :options="[...localeOptions]"
            @select="(key: string) => store.setLocale(key as Locale)"
          >
            <button
              type="button"
              class="inline-flex h-10 items-center gap-1 rounded-full border border-stone-300/80 bg-white/70 px-3.5 text-sm transition-colors hover:bg-neutral-950 hover:text-white dark:border-white/15 dark:bg-white/5 dark:hover:bg-white dark:hover:text-neutral-950"
              :aria-label="t('nav.language')"
              :title="t('nav.language')"
            >
              {{ currentLocaleLabel }}
              <ChevronDown class="size-4 opacity-60" />
            </button>
          </NDropdown>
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

      <div class="min-h-0 flex-1 overflow-hidden"><RouterView /></div>

      <footer class="mx-auto w-full max-w-6xl shrink-0 px-5 pb-3 sm:px-8">
        <div
          class="flex items-center justify-between gap-3 border-t border-current/15 pt-3 text-xs opacity-50"
        >
          <img src="/logo.svg" alt="" class="size-5 opacity-80" />
          <p class="inline-flex items-center gap-2">
            <Heart class="size-4" />
            {{ t('footer') }}
          </p>
        </div>
      </footer>
    </div>
  </NConfigProvider>
</template>
