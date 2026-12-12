<script setup>
defineProps({
  label: { type: String, default: 'Dossier référencé' },
  reference: { type: String, required: true },
})
</script>

<template>
  <p class="inline-flex flex-wrap items-center justify-center gap-x-3 gap-y-1 rounded-full bg-white px-6 py-3 shadow-card">
    <span class="eyebrow text-[10px] text-muted">{{ label }}</span>
    <span class="font-display text-lg font-bold text-primary">N° {{ reference }}</span>
  </p>
</template>