<script setup>
import PageHero from '@/components/layout/PageHero.vue'
import BaseButton from '@/components/ui/BaseButton.vue'
</script>

<template>
  <PageHero align="center" title="Page introuvable.">
    Le lien est peut-être erroné ou la page a été déplacée.
    <template #actions>
      <BaseButton to="/">Retour à l'accueil</BaseButton>
    </template>
  </PageHero>
</template>