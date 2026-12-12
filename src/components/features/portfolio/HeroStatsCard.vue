<script setup>
import BaseCard from '@/components/ui/BaseCard.vue'

defineProps({
  eyebrow: { type: String, default: '' },
  value: { type: String, required: true },
  label: { type: String, default: '' },
  progress: { type: Number, default: 0.8 }, // 0 à 1
  items: { type: Array, default: () => [] }, // [{ value, label }]
})
</script>

<template>
  <BaseCard class="mx-auto w-full max-w-md md:p-8">
    <p class="eyebrow text-[10px]">{{ eyebrow }}</p>
    <div class="mt-3 flex items-baseline justify-between gap-3">
      <p class="font-serif text-5xl text-primary">{{ value }}</p>
      <p class="text-right text-xs text-muted">{{ label }}</p>
    </div>
    <div class="mt-4 h-1.5 overflow-hidden rounded-full bg-sand" role="presentation">
      <div class="h-full rounded-full bg-primary" :style="{ width: `${Math.round(progress * 100)}%` }" />
    </div>
    <div class="mt-4 flex justify-between gap-4 text-xs text-muted">
      <p v-for="i in items" :key="i.label">
        <strong class="font-bold text-primary">{{ i.value }}</strong> {{ i.label }}
      </p>
    </div>
  </BaseCard>
</template>