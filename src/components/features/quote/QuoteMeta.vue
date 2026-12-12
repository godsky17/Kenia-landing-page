<script setup>
defineProps({
  items: { type: Array, required: true }, // [{ label, value, highlight? }]
})
</script>

<template>
  <dl class="grid gap-x-8 gap-y-5 rounded-2xl bg-blush p-5 sm:grid-cols-2">
    <div v-for="i in items" :key="i.label">
      <dt class="eyebrow text-[10px] text-muted">{{ i.label }}</dt>
      <dd class="mt-1 font-semibold" :class="i.highlight ? 'text-primary' : 'text-ink'">{{ i.value }}</dd>
    </div>
  </dl>
</template>