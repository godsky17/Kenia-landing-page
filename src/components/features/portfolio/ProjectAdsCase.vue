<script setup>
import { ArrowUpRight, TrendingUp } from 'lucide-vue-next'
import BaseCard from '@/components/ui/BaseCard.vue'
import BaseBadge from '@/components/ui/BaseBadge.vue'
import MetricsRow from './MetricsRow.vue'

defineProps({ project: { type: Object, required: true } })
</script>

<template>
  <BaseCard variant="red" class="flex h-full flex-col md:p-8">
    <div class="flex items-center justify-between gap-3">
      <BaseBadge tone="gold">{{ project.tag }}</BaseBadge>
      <TrendingUp :size="18" class="text-white/80" />
    </div>

    <h3 class="mt-5 text-2xl">{{ project.title }}</h3>
    <p class="mt-3 text-sm text-white/85">{{ project.description }}</p>

    <MetricsRow class="mt-auto pt-6" variant="dark" :metrics="project.metrics" />

    <p class="mt-4 flex items-center justify-between gap-3 text-xs text-white/80">
      {{ project.footer }}
      <ArrowUpRight :size="16" class="shrink-0" />
    </p>
  </BaseCard>
</template>