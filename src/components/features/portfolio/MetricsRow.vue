<script setup>
defineProps({
  metrics: { type: Array, required: true }, // [{ value, label }]
  variant: { type: String, default: 'soft' }, // soft | dark
})
</script>

<template>
  <div class="grid gap-2" :style="{ gridTemplateColumns: `repeat(${metrics.length}, minmax(0, 1fr))` }">
    <div
      v-for="m in metrics"
      :key="m.label"
      class="rounded-xl px-3 py-3"
      :class="variant === 'dark' ? 'flex flex-col-reverse bg-black/20 text-left' : 'bg-blush text-center'"
    >
      <p class="font-display text-xl font-bold" :class="variant === 'dark' ? 'text-white' : 'text-primary'">{{ m.value }}</p>
      <p
        :class="variant === 'dark'
          ? 'text-[10px] font-bold uppercase tracking-widest text-gold'
          : 'mt-0.5 text-[11px] text-muted'"
      >
        {{ m.label }}
      </p>
    </div>
  </div>
</template>