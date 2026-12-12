<script setup>
defineProps({ columns: { type: Number, default: 4 } })
const cols = {
  2: 'sm:grid-cols-2',
  3: 'sm:grid-cols-2 lg:grid-cols-3',
  4: 'grid-cols-2 lg:grid-cols-4',
}
</script>

<template>
  <div class="grid gap-4" :class="cols[columns]">
    <slot />
  </div>
</template>