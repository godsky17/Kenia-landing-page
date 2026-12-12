<script setup>
import { computed, ref } from 'vue'
import { Bookmark, ChevronLeft, ChevronRight, Star } from 'lucide-vue-next'
import BaseCard from '@/components/ui/BaseCard.vue'
import BaseBadge from '@/components/ui/BaseBadge.vue'

const props = defineProps({ project: { type: Object, required: true } })

const index = ref(0)
const slide = computed(() => props.project.slides[index.value])

function go(step) {
  const n = props.project.slides.length
  index.value = (index.value + step + n) % n
}
</script>

<template>
  <BaseCard class="flex h-full flex-col md:p-8">
    <div class="flex items-center justify-between gap-3">
      <BaseBadge tone="soft">{{ project.tag }}</BaseBadge>
      <div class="flex gap-1" aria-hidden="true">
        <span
          v-for="(s, i) in project.slides"
          :key="i"
          class="size-1.5 rounded-full transition"
          :class="i === index ? 'bg-primary' : 'bg-sand'"
        />
      </div>
    </div>

    <h3 class="mt-5 text-2xl">{{ project.title }}</h3>
    <p class="mt-3 text-sm text-muted">{{ project.description }}</p>

    <div v-if="slide" class="mt-5 rounded-xl bg-blush p-4" aria-live="polite">
      <div class="flex items-center justify-between">
        <p class="eyebrow text-[10px]">{{ slide.label }}</p>
        <Bookmark :size="14" class="text-muted" />
      </div>
      <p class="mt-3 text-sm font-semibold italic text-primary">« {{ slide.quote }} »</p>
      <div class="mt-4 flex items-center justify-between gap-3 text-[11px]">
        <span class="text-muted">{{ slide.hint }}</span>
        <span class="font-bold text-olive">{{ slide.author }}</span>
      </div>
    </div>

    <div class="mt-auto flex items-center justify-between gap-3 pt-5">
      <p class="inline-flex items-center gap-1.5 text-xs text-muted">
        <Star :size="14" class="fill-current text-olive" /> {{ project.footer }}
      </p>
      <div class="flex gap-2">
        <button
          type="button"
          aria-label="Slide précédente"
          class="inline-flex size-8 cursor-pointer items-center justify-center rounded-full bg-blush text-primary transition hover:bg-sand"
          @click="go(-1)"
        >
          <ChevronLeft :size="16" />
        </button>
        <button
          type="button"
          aria-label="Slide suivante"
          class="inline-flex size-8 cursor-pointer items-center justify-center rounded-full bg-blush text-primary transition hover:bg-sand"
          @click="go(1)"
        >
          <ChevronRight :size="16" />
        </button>
      </div>
    </div>
  </BaseCard>
</template>