<script setup>
import { ref, watch } from 'vue'
import { Play } from 'lucide-vue-next'

const props = defineProps({
  src: { type: String, default: '' },
  alt: { type: String, default: '' },
  ratio: { type: String, default: 'landscape' }, // portrait | landscape | wide | square
  play: { type: Boolean, default: false },
  videoUrl: { type: String, default: '' },
  rounded: { type: Boolean, default: true },
})

const failed = ref(false)
watch(() => props.src, () => { failed.value = false })

// Ratio + hauteur maximale : ajustez les max-h ici pour tous les visuels du site
const ratios = {
  portrait: 'aspect-[3/4] max-h-96',
  landscape: 'aspect-[4/3] max-h-72',
  wide: 'aspect-[16/10] max-h-64',
  square: 'aspect-square max-h-80',
}
</script>

<template>
  <div class="relative w-full overflow-hidden bg-brand" :class="[ratios[ratio], rounded ? 'rounded-2xl' : '']">
    <img
      v-if="src && !failed"
      :src="src"
      :alt="alt"
      loading="lazy"
      decoding="async"
      class="absolute inset-0 size-full object-cover"
      @error="failed = true"
    />

    <component
      :is="videoUrl ? 'a' : 'span'"
      v-if="play"
      :href="videoUrl || undefined"
      :target="videoUrl ? '_blank' : undefined"
      :rel="videoUrl ? 'noopener' : undefined"
      :aria-label="videoUrl ? 'Voir la vidéo' : undefined"
      :aria-hidden="videoUrl ? undefined : 'true'"
      class="absolute left-1/2 top-1/2 inline-flex size-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-primary shadow-card"
    >
      <Play :size="22" class="fill-current" />
    </component>

    <div
      v-if="$slots.caption"
      class="absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 bg-linear-to-t from-black/70 to-transparent p-3 pt-8 text-xs font-semibold text-white"
    >
      <slot name="caption" />
    </div>
  </div>
</template>