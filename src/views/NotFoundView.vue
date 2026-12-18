<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import { RouterLink } from 'vue-router'
import { NButton } from 'naive-ui'

const { t } = useI18n()
</script>

<template>
  <main class="mx-auto flex w-full max-w-4xl flex-col items-center px-5 py-28 text-center sm:px-8">
    <p class="font-display text-8xl font-semibold text-gold">404</p>
    <h1 class="mt-6 text-3xl font-bold">{{ t('notFound.title') }}</h1>
    <RouterLink to="/" class="mt-9">
      <NButton type="primary" round size="large">{{ t('notFound.back') }}</NButton>
    </RouterLink>
  </main>
</template>
