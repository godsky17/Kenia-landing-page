<script setup>
import { computed } from 'vue'
import { RouterLink } from 'vue-router'
import { ArrowUpRight, Play } from 'lucide-vue-next'
import BaseCard from '@/components/ui/BaseCard.vue'
import BaseBadge from '@/components/ui/BaseBadge.vue'
import IconBadge from '@/components/ui/IconBadge.vue'
import CheckList from '@/components/ui/CheckList.vue'
import InfoCard from '@/components/blocks/InfoCard.vue'
import { resolveIcon } from '@/utils/icons'

const props = defineProps({ service: { type: Object, required: true } })
const tiles = computed(() => props.service.features?.filter((f) => f.text) ?? [])
const rows = computed(() => props.service.features?.filter((f) => !f.text) ?? [])
</script>

<template>
  <BaseCard :variant="service.featured ? 'red' : 'white'" class="flex h-full flex-col md:p-8">
    <div class="flex items-start justify-between gap-3">
      <IconBadge :icon="resolveIcon(service.icon)" :tone="service.featured ? 'white' : 'blush'" size="lg" />
      <BaseBadge v-if="service.badge" :tone="service.featured ? 'gold' : 'soft'">{{ service.badge }}</BaseBadge>
    </div>

    <h3 class="mt-5 text-2xl">{{ service.title }}</h3>
    <p class="mt-3 text-sm" :class="service.featured ? 'text-white/85' : 'text-muted'">{{ service.description }}</p>

    <div v-if="tiles.length" class="mt-6 grid gap-3 sm:grid-cols-2">
      <InfoCard
        v-for="f in tiles"
        :key="f.title"
        layout="inline"
        surface="blush"
        :icon="resolveIcon(f.icon)"
        :title="f.title"
        :text="f.text"
      />
    </div>

    <ul v-if="rows.length" class="mt-6 space-y-2">
      <li
        v-for="r in rows"
        :key="r.title"
        class="flex items-center gap-3 rounded-xl border border-sand px-4 py-3 text-sm"
      >
        <component :is="resolveIcon(r.icon)" :size="16" class="shrink-0 text-olive" /> {{ r.title }}
      </li>
    </ul>

    <CheckList v-if="service.checklist?.length" class="mt-6" tone="light" :items="service.checklist" />

    <div v-if="service.footer" class="mt-auto pt-6">
      <div v-if="service.featured" class="flex items-center justify-between rounded-xl bg-black/15 px-4 py-3">
        <div>
          <p class="eyebrow text-[10px] text-gold">{{ service.footer.label }}</p>
          <p class="font-display font-bold">{{ service.footer.value }}</p>
        </div>
        <Play :size="20" class="text-gold" />
      </div>
      <div v-else class="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p class="eyebrow text-[10px]">{{ service.footer.label }}</p>
          <p v-if="service.footer.value" class="text-sm font-semibold text-primary">{{ service.footer.value }}</p>
        </div>
        <RouterLink
          v-if="service.footer.link"
          :to="service.footer.link.to"
          class="inline-flex items-center gap-1 text-sm font-semibold text-primary hover:underline"
        >
          {{ service.footer.link.label }} <ArrowUpRight :size="14" />
        </RouterLink>
      </div>
    </div>
  </BaseCard>
</template>