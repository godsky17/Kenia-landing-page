<script setup>
import CtaBanner from '@/components/layout/CtaBanner.vue'
import BaseButton from '@/components/ui/BaseButton.vue'
import { contact } from '@/config/contact'
</script>

<template>
  <section class="section bg-hero"> … </section>
  <CtaBanner id="contact" title="Votre marque mérite le même standing." text="Discutons de vos objectifs sous 24h.">
    <template #actions>
      <BaseButton variant="gold" to="/simulateur">Estimer mon budget projet</BaseButton>
      <BaseButton variant="ghost" :href="contact.whatsapp">Échanger sur WhatsApp</BaseButton>
    </template>
  </CtaBanner>
</template>