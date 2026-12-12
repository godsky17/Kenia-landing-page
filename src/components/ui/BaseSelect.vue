<script setup>
defineOptions({ inheritAttrs: false })
defineProps({ label: { type: String, default: '' } })
const model = defineModel()
</script>

<template>
  <label class="block">
    <span v-if="label" class="eyebrow text-[10px]">{{ label }}</span>
    <select v-model="model" v-bind="$attrs" class="field" :class="label ? 'mt-1.5' : ''">
      <slot />
    </select>
  </label>
</template>