<script setup>
import { RouterView, useRoute } from 'vue-router'
import AppHeader from '@/components/layout/AppHeader.vue'
import AppFooter from '@/components/layout/AppFooter.vue'

const route = useRoute()
</script>

<template>
  <div class="flex min-h-screen flex-col">
    <AppHeader class="print:hidden" :cta-label="route.meta.ctaLabel" :cta-to="route.meta.ctaTo" />
    <main class="flex-1">
      <RouterView />
    </main>
    <AppFooter class="print:hidden" />
  </div>
</template>