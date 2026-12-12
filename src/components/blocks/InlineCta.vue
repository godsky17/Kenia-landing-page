<script setup>
defineProps({
  title: { type: String, required: true },
  text: { type: String, default: '' },
})
</script>

<template>
  <div class="flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-blush p-6">
    <div class="min-w-0">
      <h3 class="text-xl">{{ title }}</h3>
      <p v-if="text" class="mt-1 text-sm text-muted">{{ text }}</p>
    </div>
    <div v-if="$slots.actions" class="flex flex-wrap gap-3">
      <slot name="actions" />
    </div>
  </div>
</template>