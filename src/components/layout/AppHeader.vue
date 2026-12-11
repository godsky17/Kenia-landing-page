<script setup>
import { ref, watch } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import { Menu, X, ArrowRight } from 'lucide-vue-next'
import AppLogo from '../../src/components/layout/AppLogo.vue'
import BaseButton from '@/components/ui/BaseButton.vue'
import { mainNav } from '@/config/navigation'

defineProps({
  ctaLabel: { type: String, default: 'Estimer mon projet' },
  ctaTo: { type: [String, Object], default: '/simulateur' },
})

const open = ref(false)
const route = useRoute()
watch(() => route.fullPath, () => (open.value = false))
</script>

<template>
  <header class="sticky top-0 z-50 border-b border-sand/70 bg-white/90 backdrop-blur">
    <div class="container-page flex h-16 items-center justify-between gap-6">
      <AppLogo />

      <nav class="hidden items-center gap-7 lg:flex" aria-label="Navigation principale">
        <RouterLink
          v-for="item in mainNav"
          :key="item.label"
          :to="item.to"
          class="nav-link"
          :exact-active-class="item.anchor ? '' : undefined"
        >
          {{ item.label }}
        </RouterLink>
      </nav>

      <div class="flex items-center gap-3">
        <BaseButton :to="ctaTo" class="hidden sm:inline-flex">
          {{ ctaLabel }}
          <template #icon-right><ArrowRight :size="16" /></template>
        </BaseButton>
        <button
          class="inline-flex size-10 items-center justify-center rounded-full bg-blush text-primary lg:hidden"
          :aria-expanded="open"
          aria-label="Menu"
          @click="open = !open"
        >
          <component :is="open ? X : Menu" :size="20" />
        </button>
      </div>
    </div>

    <!-- Menu mobile -->
    <nav v-if="open" class="border-t border-sand bg-white lg:hidden" aria-label="Navigation mobile">
      <div class="container-page flex flex-col py-3">
        <RouterLink
          v-for="item in mainNav"
          :key="item.label"
          :to="item.to"
          class="nav-link py-2.5"
          :exact-active-class="item.anchor ? '' : undefined"
        >
          {{ item.label }}
        </RouterLink>
        <BaseButton :to="ctaTo" class="mt-3 sm:hidden">{{ ctaLabel }}</BaseButton>
      </div>
    </nav>
  </header>
</template>