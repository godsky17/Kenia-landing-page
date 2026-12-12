<script setup>
import { Quote } from 'lucide-vue-next'
import BaseCard from '@/components/ui/BaseCard.vue'
import StarRating from '@/components/ui/StarRating.vue'
import AvatarInitials from '@/components/ui/AvatarInitials.vue'

defineProps({
  quote: { type: String, required: true },
  author: { type: String, default: '' },
  role: { type: String, default: '' },
  rating: { type: Number, default: 5 },
  avatar: { type: String, default: '' },
  variant: { type: String, default: 'card' }, // card | compact
})
</script>

<template>
  <BaseCard v-if="variant === 'card'" as="figure" class="flex h-full flex-col">
    <StarRating :value="rating" />
    <blockquote class="mt-4 flex-1 text-sm italic text-ink/80">« {{ quote }} »</blockquote>
    <figcaption class="mt-5 flex items-center gap-3 border-t border-sand pt-4">
      <AvatarInitials :name="author" :src="avatar" />
      <span>
        <span class="block text-sm font-semibold text-primary">{{ author }}</span>
        <span class="block text-xs text-muted">{{ role }}</span>
      </span>
    </figcaption>
    <div v-if="$slots.default" class="mt-4"><slot /></div>
  </BaseCard>

  <figure v-else class="flex gap-3 rounded-2xl bg-white p-4 shadow-card">
    <span class="inline-flex size-9 shrink-0 items-center justify-center rounded-full bg-primary text-white">
      <Quote :size="16" />
    </span>
    <div>
      <blockquote class="text-sm italic text-ink/80">« {{ quote }} »</blockquote>
      <figcaption class="mt-2 text-xs font-bold text-primary">— {{ [author, role].filter(Boolean).join(', ') }}</figcaption>
    </div>
  </figure>
</template>