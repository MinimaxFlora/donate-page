<script setup lang="ts">
import { ChevronDown, Github, Heart, Moon, Sun } from 'lucide-vue-next'
import { darkTheme, NConfigProvider, type GlobalThemeOverrides } from 'naive-ui'
import { computed, ref, watch } from 'vue'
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
const showLocales = ref(false)
function selectLocale(key: Locale) {
  store.setLocale(key)
  showLocales.value = false
}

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
          <div class="relative">
            <button
              type="button"
              class="inline-flex h-10 items-center gap-1 rounded-full border border-stone-300/80 bg-white/70 px-3.5 text-sm transition-colors hover:bg-neutral-950 hover:text-white dark:border-white/15 dark:bg-white/5 dark:hover:bg-white dark:hover:text-neutral-950"
              :aria-label="t('nav.language')"
              :title="t('nav.language')"
              aria-haspopup="menu"
              :aria-expanded="showLocales"
              @click="showLocales = !showLocales"
            >
              {{ currentLocaleLabel }}
              <ChevronDown class="size-4 opacity-60" />
            </button>
            <div
              v-if="showLocales"
              class="fixed inset-0 z-40"
              aria-hidden="true"
              @click="showLocales = false"
            />
            <div
              v-if="showLocales"
              role="menu"
              class="absolute end-0 z-50 mt-2 min-w-36 overflow-hidden rounded-2xl border border-stone-200 bg-white py-1.5 shadow-[0_20px_50px_-20px_rgba(60,45,20,0.45)] dark:border-white/10 dark:bg-neutral-900"
            >
              <button
                v-for="option in localeOptions"
                :key="option.key"
                type="button"
                role="menuitem"
                class="flex w-full items-center justify-between gap-4 px-4 py-2 text-start text-sm transition-colors hover:bg-stone-100 dark:hover:bg-white/10"
                :class="store.locale === option.key ? 'font-semibold' : 'opacity-70'"
                @click="selectLocale(option.key as Locale)"
              >
                {{ option.label }}
                <span v-if="store.locale === option.key" class="size-1.5 rounded-full bg-current" />
              </button>
            </div>
          </div>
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

      <footer class="mx-auto w-full max-w-6xl shrink-0 px-5 pb-4 sm:px-8">
        <div
          class="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-t border-stone-900/10 pt-4 dark:border-white/10"
        >
          <span class="inline-flex items-center gap-2.5">
            <img src="/logo.svg" alt="" class="size-6" />
            <span class="text-sm font-semibold tracking-[0.14em]">{{ t('footerBrand') }}</span>
            <span class="hidden h-3 w-px bg-stone-900/20 sm:block dark:bg-white/20" />
            <span class="hidden text-xs tracking-[0.18em] uppercase opacity-45 sm:block">
              MinimaxFlora
            </span>
          </span>
          <p class="inline-flex items-center gap-2 text-xs tracking-wide opacity-55">
            <Heart class="size-3.5 shrink-0" />
            {{ t('footer') }}
          </p>
        </div>
      </footer>
    </div>
  </NConfigProvider>
</template>
