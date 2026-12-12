<script setup>
import { ArrowRight, BadgeCheck, History } from 'lucide-vue-next'

defineProps({
  before: { type: Object, required: true }, // { title, items: [{ strong?, text }] }
  after: { type: Object, required: true },
})
</script>

<template>
  <div class="grid items-center gap-4 md:grid-cols-[1fr_auto_1.2fr]">
    <div class="rounded-2xl bg-blush p-5">
      <div class="flex items-center justify-between gap-2">
        <p class="text-sm font-bold uppercase tracking-wide text-ink/70">{{ before.title }}</p>
        <History :size="16" class="text-muted" />
      </div>
      <ul class="mt-3 space-y-1.5 text-sm text-muted">
        <li v-for="i in before.items" :key="i.text">
          <strong v-if="i.strong" class="font-semibold text-ink">{{ i.strong }}</strong> {{ i.text }}
        </li>
      </ul>
    </div>

    <span
      aria-hidden="true"
      class="mx-auto inline-flex size-10 rotate-90 items-center justify-center rounded-full bg-primary text-white md:rotate-0"
    >
      <ArrowRight :size="18" />
    </span>

    <div class="rounded-2xl bg-primary p-5 text-white">
      <div class="flex items-center justify-between gap-2">
        <p class="text-sm font-bold uppercase tracking-wide text-gold">{{ after.title }}</p>
        <BadgeCheck :size="18" class="text-gold" />
      </div>
      <ul class="mt-3 space-y-1.5 text-sm text-white/90">
        <li v-for="i in after.items" :key="i.text">
          <strong v-if="i.strong" class="font-bold text-white">{{ i.strong }}</strong> {{ i.text }}
        </li>
      </ul>
    </div>
  </div>
</template>