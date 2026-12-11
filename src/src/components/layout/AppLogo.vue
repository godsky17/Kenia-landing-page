<script setup>
import { RouterLink } from 'vue-router'

defineProps({
  tagline: { type: String, default: 'Stratégie digitale' },
})
</script>

<template>
  <RouterLink to="/" class="inline-flex items-center gap-2.5" aria-label="Kénia Hounmenou - Accueil">
    <span class="flex size-9 items-center justify-center rounded-full bg-primary font-display text-xs font-bold text-white">
      KH
    </span>
    <span class="leading-none">
      <span class="block font-display text-lg font-bold text-primary">Kénia Hounmenou</span>
      <span class="mt-1 block text-[9px] font-semibold uppercase tracking-[0.2em] text-muted">{{ tagline }}</span>
    </span>
  </RouterLink>
</template>