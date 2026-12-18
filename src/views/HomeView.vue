<script setup lang="ts">
import { Check, Cpu, Server, ShieldCheck, Wrench } from 'lucide-vue-next'
import { Motion } from 'motion-v'
import { NButton, NCard, NInputNumber, NModal, NTag } from 'naive-ui'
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

const purposes = computed(() => [
  { icon: Server, key: 'server' },
  { icon: Cpu, key: 'device' },
  { icon: Wrench, key: 'time' },
])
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
      body: JSON.stringify({
        amount: store.amount,
        type: method.value.id === 'wechat' ? 'wxpay' : 'alipay',
      }),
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
  <main class="mx-auto w-full max-w-7xl px-5 sm:px-8">
    <section class="grid items-start gap-12 pt-10 pb-20 lg:grid-cols-[1fr_1.05fr] lg:pt-16">
      <Motion
        :initial="{ opacity: 0, y: 28 }"
        :animate="{ opacity: 1, y: 0 }"
        :transition="{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }"
      >
        <img :src="'logo.svg'" alt="MinimaxFlora" class="size-24 sm:size-28" />
        <NTag round :bordered="false" type="warning" class="mt-6 tracking-[0.18em] uppercase">
          {{ t('hero.badge') }}
        </NTag>
        <h1
          class="font-display mt-6 text-5xl leading-[1.08] font-semibold tracking-tight text-balance sm:text-6xl"
        >
          {{ t('hero.title') }}
        </h1>
        <p class="mt-6 max-w-xl text-lg leading-8 text-stone-600 dark:text-stone-300">
          {{ t('hero.subtitle') }}
        </p>
        <p class="mt-4 max-w-xl text-sm leading-6 text-stone-500 dark:text-stone-400">
          {{ t('hero.note') }}
        </p>
        <div class="mt-10 grid gap-4 sm:grid-cols-3">
          <div
            v-for="item in purposes"
            :key="item.key"
            class="rounded-3xl border border-stone-900/8 bg-white/55 p-5 backdrop-blur dark:border-white/10 dark:bg-white/[0.04]"
          >
            <component :is="item.icon" class="size-6 text-amber-800 dark:text-gold-light" />
            <h3 class="mt-4 text-sm font-bold">{{ t(`purpose.items.${item.key}.title`) }}</h3>
            <p class="mt-1.5 text-xs leading-5 text-stone-500 dark:text-stone-400">
              {{ t(`purpose.items.${item.key}.text`) }}
            </p>
          </div>
        </div>
      </Motion>

      <Motion
        :initial="{ opacity: 0, y: 32 }"
        :animate="{ opacity: 1, y: 0 }"
        :transition="{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }"
      >
        <NCard
          :bordered="false"
          :content-style="{ padding: '2rem' }"
          class="shadow-[0_36px_90px_-36px_rgba(28,25,23,0.45)]"
        >
          <h2 class="text-xl font-bold">{{ t('checkout.amount') }}</h2>
          <div class="mt-5 grid grid-cols-3 gap-3">
            <button
              v-for="amount in suggestedAmounts"
              :key="amount"
              type="button"
              class="relative rounded-2xl border-2 px-3 py-4 text-lg font-bold transition hover:-translate-y-0.5"
              :class="
                store.amount === amount && custom === null
                  ? 'border-gold bg-gold/15 text-amber-900 dark:text-gold-light'
                  : 'border-stone-900/10 bg-white/60 dark:border-white/10 dark:bg-white/5'
              "
              @click="chooseAmount(amount)"
            >
              ¥{{ amount.toFixed(2) }}
              <Check
                v-if="store.amount === amount && custom === null"
                class="absolute top-2 end-2 size-4"
              />
            </button>
          </div>
          <form class="mt-4 flex gap-2" @submit.prevent="applyCustom">
            <label class="sr-only" for="custom-amount">{{ t('checkout.custom') }}</label>
            <NInputNumber
              id="custom-amount"
              v-model:value="custom"
              class="flex-1"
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
          </form>
          <p v-if="invalid" class="mt-2 text-sm text-stone-500 dark:text-stone-400">
            {{ t('checkout.invalid') }}
          </p>

          <h2 class="mt-9 text-xl font-bold">{{ t('checkout.method') }}</h2>
          <div
            class="mt-5 grid grid-cols-2 gap-3"
            role="radiogroup"
            :aria-label="t('checkout.method')"
          >
            <button
              v-for="item in paymentMethods"
              :key="item.id"
              type="button"
              role="radio"
              :aria-checked="method.id === item.id"
              class="relative flex items-center gap-3 rounded-2xl border-2 px-4 py-4 font-bold transition hover:-translate-y-0.5"
              :class="
                method.id === item.id
                  ? 'bg-white dark:bg-white/10'
                  : 'border-stone-900/10 bg-white/60 dark:border-white/10 dark:bg-white/5'
              "
              :style="method.id === item.id ? { borderColor: item.accent } : {}"
              @click="store.setMethod(item.id)"
            >
              <span
                class="grid size-11 shrink-0 place-items-center rounded-xl text-white"
                :style="{ backgroundColor: item.accent }"
              >
                <BrandMark :id="item.id" class="size-6" />
              </span>
              {{ t(`checkout.${item.id}`) }}
              <Check v-if="method.id === item.id" class="absolute top-2 end-2 size-4" />
            </button>
          </div>

          <div
            class="mt-8 flex items-center justify-between border-t border-stone-900/10 pt-6 dark:border-white/10"
          >
            <span class="text-sm text-stone-500 dark:text-stone-400">{{
              t('checkout.total')
            }}</span>
            <span class="font-display text-3xl font-semibold"
              >¥{{ (store.amount ?? 0).toFixed(2) }}</span
            >
          </div>
          <NButton
            block
            round
            size="large"
            class="mt-5 !text-white"
            :color="method.accent"
            :loading="paying"
            :disabled="!store.amount"
            @click="pay"
          >
            {{ paying ? t('checkout.redirecting') : t('checkout.pay') }}
          </NButton>
          <p
            class="mt-4 flex items-center justify-center gap-2 text-center text-xs text-stone-500 dark:text-stone-400"
          >
            <ShieldCheck class="size-4 shrink-0" />{{ t('checkout.secure') }}
          </p>
        </NCard>
      </Motion>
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
