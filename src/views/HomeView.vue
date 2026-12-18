<script setup lang="ts">
import { ArrowDown, ArrowRight, Cpu, Download, Heart, Server, Wrench } from 'lucide-vue-next'
import { Motion } from 'motion-v'
import { computed, ref } from 'vue'
import { useI18n } from 'vue-i18n'
import AmountPicker from '@/components/AmountPicker.vue'
import BrandMark from '@/components/BrandMark.vue'
import DonateCard from '@/components/DonateCard.vue'
import { NButton, NModal, NTag } from 'naive-ui'
import { paymentMethods, type PaymentMethod } from '@/config/donate'
import { usePreferencesStore } from '@/stores/preferences'

const { t } = useI18n()
const store = usePreferencesStore()
const active = ref<PaymentMethod | null>(null)

const purposes = computed(() => [
  { icon: Server, key: 'server' },
  { icon: Cpu, key: 'device' },
  { icon: Wrench, key: 'time' },
])

function open(method: PaymentMethod) {
  active.value = method
  store.setMethod(method.id)
}
</script>

<template>
  <main class="mx-auto w-full max-w-7xl px-5 sm:px-8">
    <section
      class="grid items-center gap-14 pt-10 pb-20 lg:grid-cols-[1.08fr_0.92fr] lg:pt-16 lg:pb-28"
    >
      <Motion
        :initial="{ opacity: 0, y: 28 }"
        :animate="{ opacity: 1, y: 0 }"
        :transition="{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }"
      >
        <NTag round :bordered="false" type="warning" class="tracking-[0.18em] uppercase">{{
          t('hero.badge')
        }}</NTag>
        <h1
          class="text-balance font-display mt-7 text-6xl leading-[1.02] font-semibold tracking-tight sm:text-7xl lg:text-8xl"
        >
          {{ t('hero.titleA') }}<br />
          <span
            class="bg-gradient-to-r from-amber-700 via-gold to-amber-500 bg-clip-text text-transparent dark:from-gold-light dark:via-gold dark:to-amber-300"
          >
            {{ t('hero.titleB') }}
          </span>
        </h1>
        <p class="mt-7 max-w-2xl text-lg leading-8 text-stone-600 dark:text-stone-300">
          {{ t('hero.subtitle') }}
        </p>
        <div class="mt-9 flex flex-wrap items-center gap-3">
          <a href="#payment">
            <NButton type="primary" round size="large">
              {{ t('hero.primary') }}
              <template #icon><ArrowDown class="size-4" /></template>
            </NButton>
          </a>
          <a href="#purpose">
            <NButton round size="large">
              {{ t('hero.secondary') }}
              <template #icon><ArrowRight class="size-4" /></template>
            </NButton>
          </a>
        </div>
        <p class="mt-5 text-sm text-stone-500 dark:text-stone-400">{{ t('hero.note') }}</p>
      </Motion>

      <Motion
        class="relative mx-auto w-full max-w-md lg:max-w-none"
        :initial="{ opacity: 0, y: 36, rotate: 2 }"
        :animate="{ opacity: 1, y: 0, rotate: 0 }"
        :transition="{ duration: 0.85, delay: 0.12, ease: [0.22, 1, 0.36, 1] }"
      >
        <div
          class="absolute inset-6 rotate-6 rounded-[2.5rem] bg-gradient-to-br from-gold-light to-amber-600 opacity-70 blur-[1px]"
        />
        <div
          class="relative overflow-hidden rounded-[2.5rem] bg-stone-950 p-8 text-white shadow-[0_40px_100px_-36px_rgba(12,10,9,0.8)] sm:p-10"
        >
          <div
            class="absolute -top-24 -right-24 size-64 rounded-full bg-gold/30 blur-3xl"
            aria-hidden="true"
          />
          <div class="relative flex items-center justify-between">
            <p class="text-xs font-semibold tracking-[0.28em] text-gold-light">
              {{ t('hero.cardLabel') }}
            </p>
            <Heart class="size-6 fill-gold-light text-gold-light" />
          </div>
          <p class="font-display relative mt-16 text-4xl leading-tight font-semibold sm:text-5xl">
            {{ t('hero.cardTitle') }}
          </p>
          <p class="relative mt-5 max-w-sm leading-7 text-stone-300">{{ t('hero.cardText') }}</p>
          <div
            class="relative mt-14 flex items-center justify-between border-t border-white/10 pt-6"
          >
            <div class="flex -space-x-3">
              <span
                class="grid size-12 place-items-center rounded-full bg-[#07c160] ring-4 ring-stone-950"
              >
                <BrandMark id="wechat" class="size-7" />
              </span>
              <span
                class="grid size-12 place-items-center rounded-full bg-[#1677ff] ring-4 ring-stone-950"
              >
                <BrandMark id="alipay" class="size-7" />
              </span>
            </div>
            <p class="font-display text-2xl text-gold-light italic">Thank you</p>
          </div>
        </div>
      </Motion>
    </section>

    <Motion
      :initial="{ opacity: 0, y: 28 }"
      :while-in-view="{ opacity: 1, y: 0 }"
      :in-view-options="{ once: true, margin: '-80px' }"
      :transition="{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }"
    >
      <AmountPicker />
    </Motion>

    <section id="payment" class="scroll-mt-8 pt-20">
      <Motion
        class="mx-auto max-w-2xl text-center"
        :initial="{ opacity: 0, y: 24 }"
        :while-in-view="{ opacity: 1, y: 0 }"
        :in-view-options="{ once: true, margin: '-80px' }"
        :transition="{ duration: 0.65 }"
      >
        <NTag round :bordered="false" type="warning" class="tracking-[0.18em] uppercase">{{
          t('payment.title')
        }}</NTag>
        <h2 class="font-display mt-6 text-4xl font-semibold tracking-tight sm:text-5xl">
          {{ t('payment.title') }}
        </h2>
        <p class="mt-4 text-stone-500 dark:text-stone-400">{{ t('payment.subtitle') }}</p>
      </Motion>

      <div class="mx-auto mt-10 grid max-w-4xl gap-6 md:grid-cols-2">
        <Motion
          v-for="(method, index) in paymentMethods"
          :key="method.id"
          :initial="{ opacity: 0, y: 32 }"
          :while-in-view="{ opacity: 1, y: 0 }"
          :in-view-options="{ once: true, margin: '-60px' }"
          :transition="{ duration: 0.65, delay: index * 0.12 }"
        >
          <DonateCard :method="method" :selected="store.method === method.id" @open="open" />
        </Motion>
      </div>
    </section>

    <section id="purpose" class="scroll-mt-8 py-24">
      <div class="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <Motion
          :initial="{ opacity: 0, y: 24 }"
          :while-in-view="{ opacity: 1, y: 0 }"
          :in-view-options="{ once: true }"
          :transition="{ duration: 0.65 }"
        >
          <NTag round :bordered="false" type="warning" class="tracking-[0.18em] uppercase">{{
            t('purpose.title')
          }}</NTag>
          <h2
            class="font-display mt-6 text-4xl leading-tight font-semibold tracking-tight sm:text-5xl"
          >
            {{ t('purpose.title') }}
          </h2>
          <p class="mt-4 text-stone-500 dark:text-stone-400">{{ t('purpose.subtitle') }}</p>
        </Motion>
        <div class="grid gap-4 sm:grid-cols-3">
          <Motion
            v-for="(item, index) in purposes"
            :key="item.key"
            class="rounded-[1.75rem] border border-stone-900/8 bg-white/55 p-6 backdrop-blur transition duration-500 hover:-translate-y-1 hover:bg-white/85 dark:border-white/10 dark:bg-white/[0.04] dark:hover:bg-white/[0.07]"
            :initial="{ opacity: 0, y: 28 }"
            :while-in-view="{ opacity: 1, y: 0 }"
            :in-view-options="{ once: true }"
            :transition="{ duration: 0.6, delay: index * 0.1 }"
          >
            <span
              class="grid size-12 place-items-center rounded-2xl bg-gold/15 text-amber-800 dark:text-gold-light"
            >
              <component :is="item.icon" class="size-6" />
            </span>
            <h3 class="mt-6 font-bold">{{ t(`purpose.items.${item.key}.title`) }}</h3>
            <p class="mt-2 text-sm leading-6 text-stone-500 dark:text-stone-400">
              {{ t(`purpose.items.${item.key}.text`) }}
            </p>
          </Motion>
        </div>
      </div>
    </section>

    <NModal
      :show="active !== null"
      preset="card"
      :style="{ width: 'min(28rem, calc(100vw - 1.5rem))' }"
      :bordered="false"
      @update:show="
        (show: boolean) => {
          if (!show) active = null
        }
      "
    >
      <div v-if="active" class="text-center">
        <div
          class="mx-auto grid size-14 place-items-center rounded-2xl text-white shadow-lg"
          :style="{ backgroundColor: active.accent }"
        >
          <BrandMark :id="active.id" class="size-8" />
        </div>
        <h2 class="mt-5 text-2xl font-bold">{{ t(`payment.${active.id}.name`) }}</h2>
        <p class="mt-2 text-sm text-stone-500 dark:text-stone-400">
          {{ t('payment.scanTip', { tool: t(`payment.${active.id}.tool`) }) }}
        </p>
        <p
          v-if="store.amount"
          class="mx-auto mt-4 w-fit rounded-full bg-gold/15 px-4 py-2 text-sm font-semibold text-amber-800 dark:text-gold-light"
        >
          {{ t('payment.amountTip', { amount: store.amount.toFixed(2) }) }}
        </p>
        <div class="mt-6 rounded-[1.75rem] bg-white p-3 ring-1 ring-stone-900/5">
          <img
            :src="active.qrImage"
            :alt="`${t(`payment.${active.id}.name`)} QR`"
            class="mx-auto max-h-[52dvh] w-full object-contain"
            draggable="false"
          />
        </div>
        <a
          :href="active.qrImage"
          :download="active.downloadName"
          class="mt-6 inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold text-white transition hover:brightness-110 active:scale-[0.98]"
          :style="{ backgroundColor: active.accent }"
        >
          <Download class="size-4" />
          {{ t('payment.download') }}
        </a>
        <p class="mt-4 text-xs text-stone-400">{{ t('payment.longPress') }}</p>
      </div>
    </NModal>
  </main>
</template>
