<script setup lang="ts">
import { Check, Heart } from 'lucide-vue-next'
import { ref, watch } from 'vue'
import { useI18n } from 'vue-i18n'
import { amountSchema, suggestedAmounts } from '@/config/donate'
import { usePreferencesStore } from '@/stores/preferences'
import { NButton, NCard, NInputNumber } from 'naive-ui'

const { t } = useI18n()
const store = usePreferencesStore()
const custom = ref<number | null>(store.amount)
const invalid = ref(false)

watch(
  () => store.amount,
  (amount) => {
    if (amount !== null && custom.value !== amount) custom.value = amount
  },
)

function choose(amount: number | null) {
  invalid.value = false
  store.setAmount(amount)
  custom.value = amount
}

function applyCustom() {
  const parsed = amountSchema.safeParse(custom.value)
  invalid.value = !parsed.success
  if (parsed.success) store.setAmount(parsed.data)
}
</script>

<template>
  <NCard :bordered="false" :content-style="{ padding: '1.75rem' }">
    <div class="flex flex-wrap items-end justify-between gap-4">
      <div>
        <h2 class="font-display text-3xl font-semibold tracking-tight">{{ t('amount.title') }}</h2>
        <p class="mt-2 max-w-xl text-sm leading-6 text-stone-500 dark:text-stone-400">
          {{ t('amount.subtitle') }}
        </p>
      </div>
      <p
        v-if="store.amount"
        class="inline-flex items-center gap-2 rounded-full bg-gold/15 px-4 py-2 text-sm font-semibold text-amber-800 dark:text-gold-light"
      >
        <Check class="size-4" />
        {{ t('amount.selected', { amount: store.amount.toFixed(2) }) }}
      </p>
    </div>

    <div class="mt-7 flex flex-wrap gap-2.5">
      <NButton
        v-for="amount in suggestedAmounts"
        :key="amount"
        round
        :type="store.amount === amount ? 'primary' : 'default'"
        @click="choose(amount)"
      >
        ¥{{ amount.toFixed(2) }}
      </NButton>
      <NButton round :type="store.amount === null ? 'primary' : 'default'" @click="choose(null)">
        <template #icon><Heart class="size-4" /></template>
        {{ t('amount.clear') }}
      </NButton>
    </div>

    <form class="mt-6 flex max-w-md gap-2" @submit.prevent="applyCustom">
      <label class="sr-only" for="custom-amount">{{ t('amount.custom') }}</label>
      <NInputNumber
        id="custom-amount"
        v-model:value="custom"
        class="flex-1"
        :min="0.01"
        :max="100000"
        :precision="2"
        :show-button="false"
        :placeholder="t('amount.placeholder')"
      >
        <template #prefix>¥</template>
        <template #suffix>{{ t('amount.unit') }}</template>
      </NInputNumber>
      <NButton attr-type="submit" type="primary" round>{{ t('amount.custom') }}</NButton>
    </form>
    <p v-if="invalid" class="mt-3 text-sm text-red-600 dark:text-red-400">
      {{ t('amount.invalid') }}
    </p>
  </NCard>
</template>
