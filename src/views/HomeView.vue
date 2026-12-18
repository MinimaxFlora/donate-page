<script setup lang="ts">
import { ArrowRight, Check } from 'lucide-vue-next'
import { NInput, NModal } from 'naive-ui'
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
const customText = ref('')
const custom = computed<number | null>(() => {
  const value = Number(customText.value)
  return customText.value.trim() !== '' && Number.isFinite(value) ? value : null
})
const customMode = ref(false)
const invalid = ref(false)
const paying = ref(false)
const showError = ref(false)
const errorText = ref('')
const method = computed<PaymentMethod>(
  () => paymentMethods.find((item) => item.id === store.method) ?? paymentMethods[1]!,
)

const displayAmount = computed(() => (customMode.value ? (custom.value ?? 0) : (store.amount ?? 0)))
const canPay = computed(
  () =>
    !paying.value &&
    (customMode.value ? amountSchema.safeParse(custom.value).success : Boolean(store.amount)),
)

function chooseAmount(amount: number) {
  invalid.value = false
  customText.value = ''
  customMode.value = false
  store.setAmount(amount)
}
function applyCustom() {
  customMode.value = true
  const parsed = amountSchema.safeParse(custom.value)
  invalid.value = custom.value !== null && !parsed.success
  if (parsed.success) store.setAmount(parsed.data)
}
function onCustomInput(value: string) {
  customText.value = value.replace(/[^0-9.]/g, '')
  applyCustom()
}

async function pay() {
  if (!canPay.value) return
  const amount = customMode.value ? amountSchema.parse(custom.value) : store.amount!
  store.setAmount(amount)
  paying.value = true
  try {
    const response = await fetch(`${payApiBase}/api/orders`, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ amount, type: method.value.apiType }),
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
  <main class="mx-auto flex h-full w-full max-w-6xl items-center px-5 sm:px-8">
    <section class="grid w-full items-center gap-6 py-2 lg:grid-cols-[1fr_28rem] lg:gap-16">
      <div>
        <h1 class="hero-title font-display max-w-xl font-semibold">
          {{ t('hero.title') }}
        </h1>
        <p class="hero-body mt-5 max-w-lg opacity-70">{{ t('hero.subtitle') }}</p>
        <div class="purpose-list mt-8 max-w-lg border-t border-current/15">
          <div
            v-for="key in ['server', 'device', 'time']"
            :key="key"
            class="flex items-baseline justify-between gap-8 border-b border-current/15 py-3"
          >
            <h3 class="text-sm font-semibold">{{ t(`purpose.items.${key}.title`) }}</h3>
            <p class="text-end text-sm opacity-60">{{ t(`purpose.items.${key}.text`) }}</p>
          </div>
        </div>
        <p class="mt-5 max-w-lg text-xs leading-5 opacity-50">{{ t('hero.note') }}</p>
      </div>

      <div
        class="h-fit rounded-[1.75rem] border border-stone-200 bg-white p-5 shadow-[0_24px_60px_-32px_rgba(60,45,20,0.35)] sm:p-6 dark:border-white/10 dark:bg-neutral-900"
      >
        <h2 class="text-sm font-semibold tracking-[0.18em] uppercase">
          {{ t('checkout.amount') }}
        </h2>
        <div class="mt-4 grid auto-rows-[3.25rem] grid-cols-3 gap-2.5">
          <button
            v-for="amount in suggestedAmounts"
            :key="amount"
            type="button"
            class="h-full rounded-2xl border px-2 text-base font-semibold tabular-nums transition-colors"
            :class="
              store.amount === amount && !customMode
                ? 'amount-selected'
                : 'border-stone-200 bg-stone-50 hover:border-stone-400 hover:bg-white dark:border-white/10 dark:bg-white/5 dark:hover:bg-white/10'
            "
            @click="chooseAmount(amount)"
          >
            ¥{{ amount.toFixed(2) }}
          </button>
          <label class="sr-only" for="custom-amount">{{ t('checkout.custom') }}</label>
          <NInput
            id="custom-amount"
            :value="customText"
            class="amount-custom h-full w-full"
            :class="{ 'amount-custom--active': customMode }"
            inputmode="decimal"
            :placeholder="t('checkout.placeholder')"
            @focus="customMode = true"
            @update:value="onCustomInput"
          />
          <p v-if="invalid" class="col-span-3 text-sm opacity-60">{{ t('checkout.invalid') }}</p>
        </div>

        <h2 class="mt-5 text-sm font-semibold tracking-[0.18em] uppercase">
          {{ t('checkout.method') }}
        </h2>
        <div class="mt-4 space-y-2" role="radiogroup" :aria-label="t('checkout.method')">
          <button
            v-for="item in paymentMethods"
            :key="item.id"
            type="button"
            role="radio"
            :aria-checked="method.id === item.id"
            class="flex w-full items-center gap-4 rounded-2xl border px-4 py-2.5 text-start transition-colors"
            :class="
              method.id === item.id
                ? 'border-neutral-950 bg-stone-50 dark:border-white dark:bg-white/5'
                : 'border-stone-200 opacity-70 hover:border-stone-400 hover:opacity-100 dark:border-white/10'
            "
            @click="store.setMethod(item.id)"
          >
            <span
              class="grid size-9 shrink-0 place-items-center rounded-full text-white"
              :style="{ backgroundColor: item.accent }"
            >
              <BrandMark :id="item.id" class="size-5" />
            </span>
            <span class="flex-1 font-semibold">{{ t(`checkout.${item.id}`) }}</span>
            <Check v-if="method.id === item.id" class="size-5" />
          </button>
        </div>

        <div class="mt-4 flex items-baseline justify-between">
          <span class="text-sm opacity-60">{{ t('checkout.total') }}</span>
          <span
            :key="displayAmount"
            class="total-pop font-display text-3xl font-semibold tabular-nums"
          >
            ¥{{ displayAmount.toFixed(2) }}
          </span>
        </div>
        <button
          type="button"
          class="mt-4 flex w-full items-center justify-center gap-2 rounded-full bg-neutral-950 py-3.5 font-semibold text-white transition-opacity hover:opacity-85 disabled:opacity-30 dark:bg-white dark:text-neutral-950"
          :disabled="!canPay"
          @click="pay"
        >
          {{ paying ? t('checkout.redirecting') : t('checkout.pay') }}
          <ArrowRight class="size-4 rtl:rotate-180" />
        </button>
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
