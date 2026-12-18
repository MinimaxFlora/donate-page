<script setup lang="ts">
import { ArrowRight, Check } from 'lucide-vue-next'
import { NInputNumber, NModal } from 'naive-ui'
import { computed, ref } from 'vue'
import { useI18n } from 'vue-i18n'
import BrandMark from '@/components/BrandMark.vue'
import {
  amountSchema,
  createOrderResponseSchema,
  payApiBase,
  paymentMethods,
  suggestedAmounts,
  type PaymentMethod,
} from '@/config/donate'
import { usePreferencesStore } from '@/stores/preferences'

const { t } = useI18n()
const store = usePreferencesStore()
const custom = ref<number | null>(null)
const invalid = ref(false)
const paying = ref(false)
const showError = ref(false)
const errorText = ref('')
const method = computed<PaymentMethod>(
  () => paymentMethods.find((item) => item.id === store.method) ?? paymentMethods[1]!,
)

function chooseAmount(amount: number) {
  invalid.value = false
  custom.value = null
  store.setAmount(amount)
}
function applyCustom() {
  const parsed = amountSchema.safeParse(custom.value)
  invalid.value = !parsed.success
  if (parsed.success) store.setAmount(parsed.data)
}

async function pay() {
  if (!store.amount || paying.value) return
  paying.value = true
  try {
    const response = await fetch(`${payApiBase}/api/orders`, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ amount: store.amount, type: method.value.apiType }),
    })
    const data: unknown = await response.json().catch(() => null)
    if (!response.ok) {
      const msg =
        data && typeof data === 'object' && 'msg' in data && typeof data.msg === 'string'
          ? data.msg
          : ''
      throw new Error(msg || t('checkout.failed'))
    }
    const order = createOrderResponseSchema.parse(data)
    window.location.assign(order.pay_url || order.pay_info!)
  } catch (error) {
    errorText.value = error instanceof Error && error.message ? error.message : t('checkout.failed')
    showError.value = true
    paying.value = false
  }
}
</script>

<template>
  <main class="mx-auto w-full max-w-6xl px-5 sm:px-8">
    <section class="grid gap-14 pt-8 pb-24 lg:grid-cols-[1fr_30rem] lg:gap-20 lg:pt-14">
      <div>
        <p class="text-xs font-semibold tracking-[0.32em] uppercase opacity-50">
          {{ t('hero.badge') }}
        </p>
        <h1 class="font-display mt-5 max-w-xl text-5xl leading-[1.12] font-semibold sm:text-6xl">
          {{ t('hero.title') }}
        </h1>
        <p class="mt-7 max-w-lg text-base leading-8 opacity-70">{{ t('hero.subtitle') }}</p>
        <div class="mt-12 max-w-lg border-t border-current/15">
          <div
            v-for="key in ['server', 'device', 'time']"
            :key="key"
            class="flex items-baseline justify-between gap-8 border-b border-current/15 py-4"
          >
            <h3 class="text-sm font-semibold">{{ t(`purpose.items.${key}.title`) }}</h3>
            <p class="text-end text-sm opacity-60">{{ t(`purpose.items.${key}.text`) }}</p>
          </div>
        </div>
        <p class="mt-8 max-w-lg text-xs leading-6 opacity-50">{{ t('hero.note') }}</p>
      </div>

      <div
        class="h-fit rounded-[1.75rem] border border-stone-200 bg-white p-7 shadow-[0_24px_60px_-32px_rgba(60,45,20,0.35)] sm:p-9 dark:border-white/10 dark:bg-neutral-900"
      >
        <div class="flex items-baseline justify-between">
          <h2 class="text-sm font-semibold tracking-[0.18em] uppercase">
            {{ t('checkout.amount') }}
          </h2>
          <span class="text-xs tabular-nums opacity-40">01</span>
        </div>
        <div class="mt-6 grid grid-cols-3 gap-2.5">
          <button
            v-for="amount in suggestedAmounts"
            :key="amount"
            type="button"
            class="rounded-2xl border border-stone-200 bg-stone-50 px-2 py-4 text-base font-semibold tabular-nums transition-colors dark:border-white/10 dark:bg-white/5"
            :class="
              store.amount === amount && custom === null
                ? 'border-neutral-950 bg-neutral-950 text-white dark:border-white dark:bg-white dark:text-neutral-950'
                : 'hover:border-stone-400 hover:bg-white dark:hover:bg-white/10'
            "
            @click="chooseAmount(amount)"
          >
            ¥{{ amount.toFixed(2) }}
          </button>
        </div>
        <div class="mt-4">
          <label class="sr-only" for="custom-amount">{{ t('checkout.custom') }}</label>
          <NInputNumber
            id="custom-amount"
            v-model:value="custom"
            class="w-full"
            :min="1"
            :max="1000"
            :precision="2"
            :show-button="false"
            :placeholder="t('checkout.placeholder')"
            @update:value="applyCustom"
          >
            <template #prefix>¥</template>
            <template #suffix>{{ t('checkout.unit') }}</template>
          </NInputNumber>
          <p v-if="invalid" class="mt-2 text-sm opacity-60">{{ t('checkout.invalid') }}</p>
        </div>

        <div class="mt-10 flex items-baseline justify-between">
          <h2 class="text-sm font-semibold tracking-[0.18em] uppercase">
            {{ t('checkout.method') }}
          </h2>
          <span class="text-xs tabular-nums opacity-40">02</span>
        </div>
        <div class="mt-6 space-y-2.5" role="radiogroup" :aria-label="t('checkout.method')">
          <button
            v-for="item in paymentMethods"
            :key="item.id"
            type="button"
            role="radio"
            :aria-checked="method.id === item.id"
            class="flex w-full items-center gap-4 rounded-2xl border px-4 py-3.5 text-start transition-colors"
            :class="
              method.id === item.id
                ? 'border-neutral-950 bg-stone-50 dark:border-white dark:bg-white/5'
                : 'border-stone-200 opacity-70 hover:border-stone-400 hover:opacity-100 dark:border-white/10'
            "
            @click="store.setMethod(item.id)"
          >
            <span
              class="grid size-10 shrink-0 place-items-center rounded-full text-white"
              :style="{ backgroundColor: item.accent }"
            >
              <BrandMark :id="item.id" class="size-5" />
            </span>
            <span class="flex-1 font-semibold">{{ t(`checkout.${item.id}`) }}</span>
            <Check v-if="method.id === item.id" class="size-5" />
          </button>
        </div>

        <div class="mt-8 flex items-baseline justify-between">
          <span class="text-sm opacity-60">{{ t('checkout.total') }}</span>
          <span class="font-display text-4xl font-semibold tabular-nums">
            ¥{{ (store.amount ?? 0).toFixed(2) }}
          </span>
        </div>
        <button
          type="button"
          class="mt-6 flex w-full items-center justify-center gap-2 rounded-full bg-neutral-950 py-4 font-semibold text-white transition-opacity hover:opacity-85 disabled:opacity-30 dark:bg-white dark:text-neutral-950"
          :disabled="!store.amount || paying"
          @click="pay"
        >
          {{ paying ? t('checkout.redirecting') : t('checkout.pay') }}
          <ArrowRight class="size-4 rtl:rotate-180" />
        </button>
        <p class="mt-4 text-center text-xs leading-5 opacity-50">{{ t('checkout.secure') }}</p>
      </div>
    </section>

    <NModal
      v-model:show="showError"
      preset="dialog"
      :title="t('checkout.failed')"
      :content="errorText"
      :positive-text="t('checkout.close')"
      @positive-click="showError = false"
    />
  </main>
</template>
