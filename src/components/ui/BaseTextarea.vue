<script setup>
defineOptions({ inheritAttrs: false })
defineProps({ label: { type: String, default: '' } })
const model = defineModel()
</script>

<template>
  <label class="block">
    <span v-if="label" class="eyebrow text-[10px]">{{ label }}</span>
    <textarea v-model="model" v-bind="$attrs" rows="4" class="field resize-y" :class="label ? 'mt-1.5' : ''" />
  </label>
</template>