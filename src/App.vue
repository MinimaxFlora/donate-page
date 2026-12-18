<script setup lang="ts">
import { Github, Heart, Languages, Moon, Sun } from 'lucide-vue-next'
import { darkTheme, NConfigProvider, NDropdown, type GlobalThemeOverrides } from 'naive-ui'
import { watch } from 'vue'
import { useI18n } from 'vue-i18n'
import { RouterLink, RouterView } from 'vue-router'
import { localeOptions, type Locale } from '@/i18n'
import { usePreferencesStore } from '@/stores/preferences'

const store = usePreferencesStore()

const themeOverrides: GlobalThemeOverrides = {
  common: {
    primaryColor: '#b8912f',
    primaryColorHover: '#c9a45c',
    primaryColorPressed: '#9a7a24',
    primaryColorSuppl: '#c9a45c',
    borderRadius: '14px',
    fontFamily:
      'Inter, ui-sans-system, -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Microsoft YaHei", sans-serif',
  },
  Button: { borderRadiusMedium: '999px', borderRadiusLarge: '999px' },
  Card: { borderRadius: '28px' },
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
    <div class="grain relative min-h-dvh overflow-x-clip">
      <div class="pointer-events-none absolute inset-0 -z-10 overflow-hidden" aria-hidden="true">
        <div
          class="absolute -top-40 left-1/2 h-[34rem] w-[54rem] -translate-x-1/2 rounded-full bg-gold/25 blur-3xl dark:bg-gold/10"
        />
        <div
          class="absolute top-1/3 -right-40 size-[28rem] rounded-full bg-emerald-400/15 blur-3xl dark:bg-emerald-400/5"
        />
        <div
          class="absolute bottom-0 -left-40 size-[28rem] rounded-full bg-sky-400/15 blur-3xl dark:bg-sky-400/5"
        />
        <div
          class="absolute inset-0 bg-[linear-gradient(to_right,rgba(120,113,108,0.07)_1px,transparent_1px),linear-gradient(to_bottom,rgba(120,113,108,0.07)_1px,transparent_1px)] bg-[size:72px_72px] [mask-image:radial-gradient(ellipse_at_top,black,transparent_70%)]"
        />
      </div>

      <header class="mx-auto flex w-full max-w-7xl items-center justify-between px-5 py-6 sm:px-8">
        <RouterLink to="/" class="group flex items-center gap-3">
          <img
            :src="'logo.svg'"
            alt=""
            class="size-11 transition duration-500 group-hover:-rotate-6"
          />
          <span class="leading-tight">
            <span class="block font-bold tracking-tight">{{ t('nav.brand') }}</span>
            <span
              class="block text-xs tracking-[0.22em] text-stone-500 uppercase dark:text-stone-400"
            >
              {{ t('nav.support') }}
            </span>
          </span>
        </RouterLink>

        <nav class="flex items-center gap-1.5">
          <NDropdown
            trigger="click"
            :options="[...localeOptions]"
            @select="(key: string) => store.setLocale(key as Locale)"
          >
            <button
              type="button"
              class="grid size-11 place-items-center rounded-full border border-stone-900/10 bg-white/60 backdrop-blur transition hover:-translate-y-0.5 hover:bg-white dark:border-white/10 dark:bg-white/5 dark:hover:bg-white/10"
              :aria-label="t('nav.language')"
              :title="t('nav.language')"
            >
              <Languages class="size-5" />
            </button>
          </NDropdown>
          <button
            type="button"
            class="grid size-11 place-items-center rounded-full border border-stone-900/10 bg-white/60 backdrop-blur transition hover:-translate-y-0.5 hover:bg-white dark:border-white/10 dark:bg-white/5 dark:hover:bg-white/10"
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
            class="hidden items-center gap-2 rounded-full bg-stone-950 px-4 py-2.5 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-stone-800 sm:inline-flex dark:bg-white dark:text-stone-950 dark:hover:bg-stone-200"
          >
            <Github class="size-4" />
            {{ t('nav.github') }}
          </a>
        </nav>
      </header>

      <RouterView />

      <footer class="mx-auto w-full max-w-7xl px-5 pt-10 pb-10 sm:px-8">
        <div
          class="flex flex-col items-center justify-between gap-3 border-t border-stone-900/10 pt-7 text-sm text-stone-500 sm:flex-row dark:border-white/10 dark:text-stone-400"
        >
          <p>© {{ new Date().getFullYear() }} MinimaxFlora</p>
          <p class="inline-flex items-center gap-2">
            <Heart class="size-4 fill-rose-500 text-rose-500" />
            {{ t('footer') }}
          </p>
        </div>
      </footer>
    </div>
  </NConfigProvider>
</template>
