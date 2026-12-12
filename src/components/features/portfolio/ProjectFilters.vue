<script setup>
import BaseChip from '@/components/ui/BaseChip.vue'

const model = defineModel()
defineProps({ categories: { type: Array, required: true } }) // [{ id, label, count? }]
</script>

<template>
  <div class="flex flex-wrap gap-2" role="group" aria-label="Filtrer les projets">
    <BaseChip v-for="c in categories" :key="c.id" :active="model === c.id" @click="model = c.id">
      {{ c.label }}<template v-if="c.count"> ({{ c.count }})</template>
    </BaseChip>
  </div>
</template>