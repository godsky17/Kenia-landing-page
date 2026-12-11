<script setup>
defineProps({
  eyebrow: { type: String, default: '' },
  title: { type: String, required: true },
  subtitle: { type: String, default: '' },
  align: { type: String, default: 'left' }, // left | center
})
</script>

<template>
  <div
    class="mb-10 flex flex-col gap-4"
    :class="align === 'center' ? 'items-center text-center' : 'md:flex-row md:items-end md:justify-between'"
  >
    <div class="max-w-2xl">
      <p v-if="eyebrow" class="eyebrow mb-2">{{ eyebrow }}</p>
      <h2>{{ title }}</h2>
      <p v-if="subtitle" class="mt-3 text-muted">{{ subtitle }}</p>
    </div>
    <div v-if="$slots.aside" class="max-w-sm text-sm text-muted">
      <slot name="aside" />
    </div>
  </div>
</template>