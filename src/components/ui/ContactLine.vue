<script setup>
defineProps({
  icon: { type: [Object, Function], required: true },
  label: { type: String, default: '' },
  value: { type: String, required: true },
  href: { type: String, default: undefined },
  tone: { type: String, default: 'default' }, // default | light (sur fond rouge)
})
</script>

<template>
  <component :is="href ? 'a' : 'div'" :href="href" class="flex items-start gap-3">
    <component
      :is="icon"
      :size="18"
      class="mt-1 shrink-0"
      :class="tone === 'light' ? 'text-gold' : 'text-olive'"
    />
    <span>
      <span
        v-if="label"
        class="block text-[10px] font-bold uppercase tracking-widest"
        :class="tone === 'light' ? 'text-gold' : 'text-olive'"
      >
        {{ label }}
      </span>
      <span class="block text-sm" :class="tone === 'light' ? 'text-white' : 'text-ink'">{{ value }}</span>
    </span>
  </component>
</template>