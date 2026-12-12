<script setup>
import { BadgeCheck } from 'lucide-vue-next'
import BaseCard from '@/components/ui/BaseCard.vue'
import IconBadge from '@/components/ui/IconBadge.vue'
import { resolveIcon } from '@/utils/icons'

defineProps({
  certification: { type: Object, required: true },
  accent: { type: String, default: 'primary' }, // primary | olive (liseré gauche)
})
</script>

<template>
  <BaseCard class="relative h-full overflow-hidden">
    <span
      class="absolute inset-y-4 left-0 w-1 rounded-r-full"
      :class="accent === 'olive' ? 'bg-olive' : 'bg-primary'"
    />
    <IconBadge :icon="resolveIcon(certification.compact.icon)" tone="blush" size="sm" />
    <p class="eyebrow mt-4 text-[10px]">Certification agréée</p>
    <h3 class="mt-1 text-xl">{{ certification.compact.title }}</h3>
    <p class="mt-2 text-sm text-muted">{{ certification.compact.text }}</p>
    <p class="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-olive">
      <BadgeCheck :size="14" /> {{ certification.compact.seal }}
    </p>
  </BaseCard>
</template>