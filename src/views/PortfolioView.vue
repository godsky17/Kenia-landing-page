<script setup>
import { computed, ref } from 'vue'
import PageHero from '@/components/layout/PageHero.vue'
import SectionHeader from '@/components/layout/SectionHeader.vue'
import CtaBanner from '@/components/layout/CtaBanner.vue'
import BaseButton from '@/components/ui/BaseButton.vue'
import TestimonialCard from '@/components/blocks/TestimonialCard.vue'
import HeroStatsCard from '@/components/features/portfolio/HeroStatsCard.vue'
import ProjectFilters from '@/components/features/portfolio/ProjectFilters.vue'
import PortfolioCard from '@/components/features/portfolio/PortfolioCard.vue'
import TransformationCase from '@/components/features/portfolio/TransformationCase.vue'
import { useAsync } from '@/composables/useAsync'
import { fetchPortfolio } from '@/api/portfolio'
import { fetchTestimonials } from '@/api/testimonials'
import { contact } from '@/config/contact'

const { data: portfolio, loading, error } = useAsync(fetchPortfolio)
const { data: testimonials } = useAsync(fetchTestimonials)

const active = ref('all')
const visible = computed(() => {
  const list = portfolio.value?.projects ?? []
  return active.value === 'all' ? list : list.filter((p) => p.categories.includes(active.value))
})
</script>

<template>
  <PageHero>
    <template #title>
      L'art de capter l'attention. <span class="block text-olive">La science de convertir.</span>
    </template>
    Découvrez une sélection de contenus vidéo verticaux (Reels, TikToks), de productions visuelles pour
    marques et de campagnes social media générant de la croissance réelle.

    <template #aside>
      <HeroStatsCard v-if="portfolio" v-bind="portfolio.hero" />
    </template>
  </PageHero>

  <div v-if="portfolio" class="container-page pb-2">
    <ProjectFilters v-model="active" :categories="portfolio.categories" />
  </div>

  <section class="section pt-8">
    <div class="container-page">
      <p v-if="loading" class="animate-pulse text-center text-muted">Chargement des projets…</p>
      <p v-else-if="error" class="text-center text-primary">Impossible de charger le portfolio.</p>
      <div v-else-if="visible.length" class="grid gap-6 md:grid-cols-2 lg:grid-cols-12">
        <PortfolioCard v-for="p in visible" :key="p.id" :project="p" />
      </div>
      <p v-else-if="portfolio" class="text-center text-muted">Aucun projet dans cette catégorie pour le moment.</p>
    </div>
  </section>

  <section v-if="portfolio" class="container-page pb-16">
    <TransformationCase :data="portfolio.transformation" />
  </section>

  <section v-if="testimonials?.length" class="bg-blush py-16">
    <div class="container-page">
      <SectionHeader
        align="center"
        title="Ce que disent les dirigeants et créateurs"
        subtitle="La réputation digitale ne se décrète pas : elle se construit avec des partenaires exigeants et des livrables sans compromis."
      />
      <div class="grid gap-5 md:grid-cols-3">
        <TestimonialCard
          v-for="t in testimonials"
          :key="t.id"
          :quote="t.quote"
          :author="t.author"
          :role="t.role"
          :rating="t.rating"
        />
      </div>
    </div>
  </section>

  <CtaBanner
    id="contact"
    title="Votre marque mérite le même standing et ces mêmes résultats."
    text="Discutons de vos objectifs sous 24h : modélisation de votre devis personnalisé ou échange confidentiel en direct."
  >
    <template #actions>
      <BaseButton variant="gold" to="/simulateur">Estimer mon budget projet</BaseButton>
      <BaseButton variant="ghost" :href="contact.whatsapp">Échanger sur WhatsApp</BaseButton>
    </template>
  </CtaBanner>
</template>