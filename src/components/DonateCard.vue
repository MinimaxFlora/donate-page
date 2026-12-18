<script setup lang="ts">
import { ArrowUpRight, ShieldCheck } from 'lucide-vue-next'
import { useI18n } from 'vue-i18n'
import type { PaymentMethod } from '@/config/donate'
import BrandMark from './BrandMark.vue'
import { NButton, NCard } from 'naive-ui'

defineProps<{ method: PaymentMethod; selected: boolean; loading: boolean; disabled: boolean }>()
const emit = defineEmits<{ pay: [PaymentMethod] }>()
const { t } = useI18n()
</script>

<template>
  <NCard
    :bordered="false"
    :content-style="{ padding: '1.75rem' }"
    class="group relative overflow-hidden p-6 transition duration-500 hover:-translate-y-1.5 hover:shadow-[0_36px_90px_-36px_rgba(28,25,23,0.45)] sm:p-8"
    :class="selected ? 'ring-2 ring-gold/70' : ''"
  >
    <div
      class="pointer-events-none absolute -top-24 -right-24 size-56 rounded-full opacity-20 blur-3xl transition duration-500 group-hover:opacity-35"
      :style="{ backgroundColor: method.accent }"
    />
    <div class="relative flex items-start justify-between gap-4">
      <div
        class="grid size-14 place-items-center rounded-2xl text-white shadow-lg transition duration-500 group-hover:-rotate-3 group-hover:scale-105"
        :style="{ backgroundColor: method.accent }"
      >
        <BrandMark :id="method.id" class="size-8" />
      </div>
      <ShieldCheck class="size-5 text-stone-400 dark:text-stone-500" />
    </div>

    <h3 class="relative mt-6 text-2xl font-bold tracking-tight">
      {{ t(`payment.${method.id}.name`) }}
    </h3>
    <p class="relative mt-1.5 text-sm text-stone-500 dark:text-stone-400">
      {{ t(`payment.${method.id}.desc`) }}
    </p>

    <NButton
      block
      round
      size="large"
      class="relative mt-6 !text-white"
      :color="method.accent"
      :loading="loading"
      :disabled="disabled"
      @click="emit('pay', method)"
    >
      {{ loading ? t('payment.redirecting') : t('payment.pay') }}
      <template #icon><ArrowUpRight class="size-4" /></template>
    </NButton>
  </NCard>
</template>
