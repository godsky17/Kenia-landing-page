<script setup>
import { Check } from 'lucide-vue-next'

const model = defineModel()
defineProps({
  value: { type: [String, Number], required: true },
  type: { type: String, default: 'checkbox' }, // checkbox | radio
  name: { type: String, default: undefined },
  title: { type: String, required: true },
  description: { type: String, default: '' },
})
</script>

<template>
  <label
    class="group flex cursor-pointer items-start gap-3 rounded-xl border-2 border-transparent bg-blush p-4 transition hover:bg-sand/70 has-checked:border-primary/40 has-checked:bg-sand/60 has-focus-visible:ring-2 has-focus-visible:ring-primary/40"
  >
    <input v-model="model" :type="type" :name="name" :value="value" class="sr-only" />
    <span
      aria-hidden="true"
      class="mt-0.5 inline-flex size-5 shrink-0 items-center justify-center border-2 border-olive/40 bg-white transition group-has-checked:border-primary group-has-checked:bg-primary"
      :class="type === 'radio' ? 'rounded-full' : 'rounded'"
    >
      <Check v-if="type === 'checkbox'" :size="12" :stroke-width="3" class="text-white opacity-0 group-has-checked:opacity-100" />
      <span v-else class="size-2 rounded-full bg-white opacity-0 group-has-checked:opacity-100" />
    </span>
    <span class="min-w-0">
      <span class="block text-sm font-semibold text-ink">{{ title }}</span>
      <span v-if="description" class="mt-0.5 block text-xs text-muted">{{ description }}</span>
      <span v-if="$slots.extra" class="mt-1 block text-xs font-bold text-primary"><slot name="extra" /></span>
    </span>
  </label>
</template>