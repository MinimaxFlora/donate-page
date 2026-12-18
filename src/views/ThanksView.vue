<script setup lang="ts">
import { ArrowLeft, Github } from 'lucide-vue-next'
import { Motion } from 'motion-v'
import { useI18n } from 'vue-i18n'
import { RouterLink } from 'vue-router'
import { NButton } from 'naive-ui'

const { t } = useI18n()
</script>

<template>
  <main class="mx-auto flex w-full max-w-4xl flex-col items-center px-5 py-24 text-center sm:px-8">
    <Motion
      :initial="{ opacity: 0, scale: 0.9 }"
      :animate="{ opacity: 1, scale: 1 }"
      :transition="{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }"
      class="grid size-24 place-items-center rounded-[2rem] bg-stone-950 text-gold-light shadow-2xl dark:bg-gold-light dark:text-stone-950"
    >
      <img :src="'logo.svg'" alt="" class="size-16" />
    </Motion>
    <h1 class="font-display mt-10 text-6xl font-semibold tracking-tight">
      {{ t('thanks.title') }}
    </h1>
    <p class="mt-6 max-w-2xl text-lg leading-8 text-stone-500 dark:text-stone-400">
      {{ t('thanks.text') }}
    </p>
    <div class="mt-10 flex flex-wrap justify-center gap-3">
      <RouterLink to="/">
        <NButton type="primary" round size="large"
          ><template #icon><ArrowLeft class="size-4" /></template>{{ t('thanks.back') }}</NButton
        >
      </RouterLink>
      <a href="https://github.com/MinimaxFlora" target="_blank" rel="noreferrer">
        <NButton round size="large"
          ><template #icon><Github class="size-4" /></template>{{ t('thanks.github') }}</NButton
        >
      </a>
    </div>
  </main>
</template>
