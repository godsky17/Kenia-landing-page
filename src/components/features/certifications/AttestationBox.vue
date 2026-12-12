<script setup>
import { Award } from 'lucide-vue-next'
import IconBadge from '@/components/ui/IconBadge.vue'

defineProps({
  eyebrow: { type: String, default: "Attestation officielle d'aptitude" },
  title: { type: String, required: true },
  meta: { type: String, default: '' },
  status: { type: String, default: '' },
  note: { type: String, default: '' },
})
</script>

<template>
  <div class="flex flex-wrap items-center justify-between gap-4 rounded-2xl border-2 border-dashed border-gold/70 bg-cream p-4">
    <div class="flex items-center gap-3">
      <IconBadge :icon="Award" tone="gold" size="lg" circle />
      <div>
        <p class="eyebrow text-[10px]">{{ eyebrow }}</p>
        <p class="font-display font-bold text-primary">{{ title }}</p>
        <p v-if="meta" class="text-xs text-muted">{{ meta }}</p>
      </div>
    </div>
    <div v-if="status || note" class="text-right text-xs">
      <p v-if="status" class="inline-flex items-center gap-1.5 font-semibold text-olive">
        <span class="size-1.5 rounded-full bg-emerald-500" />{{ status }}
      </p>
      <p v-if="note" class="mt-1 italic text-muted">{{ note }}</p>
    </div>
  </div>
</template>