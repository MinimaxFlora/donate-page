<script setup lang="ts">
import { ArrowUpRight, ScanLine } from 'lucide-vue-next'
import { useI18n } from 'vue-i18n'
import type { PaymentMethod } from '@/config/donate'
import BrandMark from './BrandMark.vue'
import { NButton, NCard } from 'naive-ui'

defineProps<{ method: PaymentMethod; selected: boolean }>()
const emit = defineEmits<{ open: [PaymentMethod] }>()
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
      <ScanLine class="size-5 text-stone-400 dark:text-stone-500" />
    </div>

    <h3 class="relative mt-6 text-2xl font-bold tracking-tight">
      {{ t(`payment.${method.id}.name`) }}
    </h3>
    <p class="relative mt-1.5 text-sm text-stone-500 dark:text-stone-400">
      {{ t(`payment.${method.id}.desc`) }}
    </p>

    <button
      type="button"
      class="relative mt-7 block w-full cursor-zoom-in overflow-hidden rounded-3xl bg-white p-3 shadow-inner ring-1 ring-stone-900/5 transition duration-500 group-hover:shadow-xl"
      :aria-label="`${t('payment.view')} ${t(`payment.${method.id}.name`)}`"
      @click="emit('open', method)"
    >
      <img
        :src="method.qrImage"
        :alt="`${t(`payment.${method.id}.name`)} QR`"
        class="mx-auto aspect-[4/5] w-full max-w-72 object-contain transition duration-700 group-hover:scale-[1.025]"
        loading="lazy"
        draggable="false"
      />
    </button>

    <NButton
      block
      round
      size="large"
      class="relative mt-6 !text-white"
      :color="method.accent"
      @click="emit('open', method)"
    >
      {{ t('payment.view') }}
      <template #icon><ArrowUpRight class="size-4" /></template>
    </NButton>
  </NCard>
</template>
