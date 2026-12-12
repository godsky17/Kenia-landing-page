<script setup>
import { ArrowRight, CircleCheck, Handshake, LayoutGrid, Mail, Phone, Smartphone, Zap } from 'lucide-vue-next'
import PageHero from '@/components/layout/PageHero.vue'
import SectionHeader from '@/components/layout/SectionHeader.vue'
import CtaBanner from '@/components/layout/CtaBanner.vue'
import BaseButton from '@/components/ui/BaseButton.vue'
import BaseCard from '@/components/ui/BaseCard.vue'
import IconBadge from '@/components/ui/IconBadge.vue'
import ContactTile from '@/components/ui/ContactTile.vue'
import StatsGrid from '@/components/blocks/StatsGrid.vue'
import StatCard from '@/components/blocks/StatCard.vue'
import PlatformList from '@/components/blocks/PlatformList.vue'
import HeroPortrait from '@/components/features/home/HeroPortrait.vue'
import ServiceCard from '@/components/features/services/ServiceCard.vue'
import CertificationCompact from '@/components/features/certifications/CertificationCompact.vue'
import QuoteInlineForm from '@/components/features/quote/QuoteInlineForm.vue'
import { useAsync } from '@/composables/useAsync'
import { fetchServices } from '@/api/services'
import { fetchCertifications } from '@/api/certifications'
import { contact } from '@/config/contact'
import { heroStats, platforms, impact } from '@/content/home'

const { data: services, loading: loadingServices, error: errorServices } = useAsync(fetchServices)
const { data: certifications, loading: loadingCerts, error: errorCerts } = useAsync(fetchCertifications)

const serviceSpans = ['lg:col-span-4', 'lg:col-span-2', 'lg:col-span-3']
const phoneIcons = { MTN: Phone, CELTIIS: Smartphone }
</script>

<template>
  <!-- Hero -->
  <PageHero>
    <template #title>
      Votre activité mérite <span class="text-wine">d'être remarquée et convertie.</span>
    </template>
    Stratégie de communication digitale d'impact, création de contenus percutants et gestion complète
    de vos réseaux sociaux et des vidéos de motivation et coaching par
    <strong class="text-primary">Kénia Hounmenou</strong>. Donnez à votre marque le standing qu'elle mérite.

    <template #actions>
      <BaseButton to="/simulateur">
        Estimer mon devis gratuit
        <template #icon-right>
          <span class="inline-flex size-6 items-center justify-center rounded-full bg-gold text-wine">
            <ArrowRight :size="14" />
          </span>
        </template>
      </BaseButton>
      <BaseButton variant="soft" :to="{ path: '/', hash: '#prestations' }">
        <template #icon-left><LayoutGrid :size="16" /></template>
        Découvrir mes prestations
      </BaseButton>
    </template>

    <template #extra>
      <StatsGrid :columns="3">
        <StatCard v-for="s in heroStats" :key="s.label" variant="soft" :value="s.value" :label="s.label" />
      </StatsGrid>
    </template>

    <template #aside>
      <HeroPortrait
        src="/images/kenia-portrait.jpg"
        alt="Portrait de Kénia Hounmenou"
        name="Kénia Hounmenou"
        role="Social media strategist & brand creator"
        badge-title="Résultats vérifiés"
        badge-text="Audience qualifiée & ventes"
      />
    </template>
  </PageHero>

  <div class="container-page py-6">
    <PlatformList :platforms="platforms" note="3 certifications officielles" />
  </div>

  <!-- Prestations -->
  <section id="prestations" class="section">
    <div class="container-page">
      <SectionHeader title="Une architecture complète pour propulser votre audience.">
        <template #aside>
          Chaque pack répond à un défi précis : notoriété éclair, rétention de clientèle, ou acquisition
          directe par le contenu.
        </template>
      </SectionHeader>

      <p v-if="loadingServices" class="animate-pulse text-muted">Chargement des prestations…</p>
      <p v-else-if="errorServices" class="text-primary">Impossible de charger les prestations.</p>
      <div v-else class="grid gap-6 lg:grid-cols-6">
        <ServiceCard
          v-for="(s, i) in services"
          :key="s.id"
          :service="s"
          :class="serviceSpans[i]"
        />

        <BaseCard variant="soft" class="flex flex-col md:p-8 lg:col-span-3">
          <div class="flex items-start gap-3">
            <IconBadge :icon="Handshake" tone="gold" size="lg" />
            <h3 class="text-2xl">Tarifs sur devis selon vos besoins</h3>
          </div>
          <p class="mt-4 text-sm text-muted">
            Compte tenu de la diversité des marques, nous adaptons la fréquence, les supports et
            l'intensité opérationnelle à votre politique interne, à vos objectifs et votre rentabilité.
          </p>
          <div class="mt-4 flex flex-wrap gap-2">
            <span class="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5 text-xs font-medium">
              <CircleCheck :size="14" class="text-olive" /> Zéro engagement forcé
            </span>
            <span class="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5 text-xs font-medium">
              <Zap :size="14" class="text-olive" /> Proposition sous 2h
            </span>
          </div>
          <div class="mt-auto flex flex-wrap items-center justify-between gap-3 pt-6">
            <p class="text-sm text-muted">Simulez votre devis sans frais en 1 minute</p>
            <BaseButton to="/simulateur">Lancer le calcul</BaseButton>
          </div>
        </BaseCard>
      </div>
    </div>
  </section>

  <!-- Certifications + impact -->
  <section class="section pt-0">
    <div class="container-page">
      <SectionHeader
        align="center"
        title="Certifications Officielles & Cadre Méthodologique"
        subtitle="Un travail rigoureux reposant sur des protocoles marketing éprouvés et reconnus par les institutions internationales de la communication."
      />
      <p v-if="loadingCerts" class="animate-pulse text-center text-muted">Chargement…</p>
      <p v-else-if="errorCerts" class="text-center text-primary">Impossible de charger les certifications.</p>
      <div v-else class="grid gap-5 md:grid-cols-3">
        <CertificationCompact
          v-for="(c, i) in certifications"
          :key="c.id"
          :certification="c"
          :accent="i === 1 ? 'olive' : 'primary'"
        />
      </div>

      <BaseCard class="mt-6 grid items-center gap-6 md:p-8 lg:grid-cols-[1fr_1.4fr]">
        <div>
          <p class="eyebrow">{{ impact.eyebrow }}</p>
          <h3 class="mt-2 text-2xl">{{ impact.title }}</h3>
          <p class="mt-3 text-sm text-muted">{{ impact.text }}</p>
        </div>
        <StatsGrid :columns="3">
          <StatCard
            v-for="s in impact.stats"
            :key="s.label"
            variant="soft"
            label-first
            :label="s.label"
            :value="s.value"
            :caption="s.caption"
          />
        </StatsGrid>
      </BaseCard>
    </div>
  </section>

  <!-- Mini-simulateur -->
  <section class="section pt-0">
    <div class="container-page">
      <BaseCard class="md:p-10">
        <SectionHeader
          title="Calculez votre estimation sur-mesure en quelques clics"
          subtitle="Sélectionnez vos besoins pour obtenir instantanément une estimation transparente et recevoir une proposition détaillée sans engagement."
        />
        <QuoteInlineForm />
      </BaseCard>
    </div>
  </section>

  <!-- CTA -->
  <CtaBanner
    id="contact"
    title="Prêt à faire franchir un cap décisif à votre communication ?"
    text="Contactez directement Kénia Hounmenou pour un premier échange téléphonique sans intermédiaire ou pour convenir d'un audit exploratoire."
  >
    <template #actions>
      <ContactTile
        v-for="p in contact.phones"
        :key="p.operator"
        :icon="phoneIcons[p.operator] ?? Phone"
        :label="`Ligne directe ${p.operator}`"
        :value="p.number"
        :href="`tel:${p.tel}`"
      />
      <ContactTile :icon="Mail" label="Messagerie dédiée" :value="contact.email" :href="`mailto:${contact.email}`" />
    </template>
  </CtaBanner>
</template>