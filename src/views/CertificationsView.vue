<script setup>
import { computed } from 'vue'
import { Smartphone, Phone, Mail, ShieldCheck } from 'lucide-vue-next'
import SectionHeader from '@/components/layout/SectionHeader.vue'
import CtaBanner from '@/components/layout/CtaBanner.vue'
import BaseCard from '@/components/ui/BaseCard.vue'
import BaseButton from '@/components/ui/BaseButton.vue'
import ContactLine from '@/components/ui/ContactLine.vue'
import StatsGrid from '@/components/blocks/StatsGrid.vue'
import StatCard from '@/components/blocks/StatCard.vue'
import InfoCard from '@/components/blocks/InfoCard.vue'
import NumberedStep from '@/components/blocks/NumberedStep.vue'
import CertificationCard from '@/components/features/certifications/CertificationCard.vue'
import CertificationFeatured from '@/components/features/certifications/CertificationFeatured.vue'
import { useAsync } from '@/composables/useAsync'
import { fetchCertifications } from '@/api/certifications'
import { resolveIcon } from '@/utils/icons'
import { contact } from '@/config/contact'
import { stats, method, veille, engagements } from '@/content/certifications'

const { data: certifications, loading, error } = useAsync(fetchCertifications)
const standard = computed(() => certifications.value?.filter((c) => c.type === 'standard') ?? [])
const featured = computed(() => certifications.value?.find((c) => c.type === 'featured'))
const phoneIcons = { MTN: Phone, CELTIIS: Smartphone }
</script>

<template>
  <!-- Hero -->
  <section class="bg-hero pb-12 pt-16 md:pt-24">
    <div class="container-page">
      <h1 class="max-w-3xl">L'expertise validée par les standards internationaux.</h1>
      <p class="mt-5 max-w-3xl text-muted">
        Dans un écosystème digital saturé, l'intuition ne suffit plus. Chaque campagne et stratégie
        déployée repose sur des cadres méthodologiques rigoureux, certifiés par les plus grandes
        institutions mondiales de la tech, du marketing de contenu et de l'acquisition.
      </p>
      <StatsGrid class="mt-10">
        <StatCard
          v-for="s in stats"
          :key="s.label"
          label-first
          :icon="resolveIcon(s.icon)"
          :label="s.label"
          :value="s.value"
          :suffix="s.suffix"
          :caption="s.caption"
        />
      </StatsGrid>
    </div>
  </section>

  <!-- Piliers -->
  <section class="section pt-8">
    <div class="container-page">
      <SectionHeader title="Les piliers d'une exécution de haut rang" />
      <p v-if="loading" class="animate-pulse text-muted">Chargement des certifications…</p>
      <p v-else-if="error" class="text-primary">Impossible de charger les certifications.</p>
      <template v-else>
        <div class="grid gap-6 lg:grid-cols-2">
          <CertificationCard
            v-for="(c, i) in standard"
            :key="c.id"
            :certification="c"
            :badge-tone="i === 0 ? 'red' : 'gold'"
            :button-variant="i === 0 ? 'primary' : 'soft'"
          />
        </div>
        <CertificationFeatured v-if="featured" :certification="featured" class="mt-6" />
      </template>
    </div>
  </section>

  <!-- Méthodologie -->
  <section class="section">
    <div class="container-page">
      <SectionHeader
        align="center"
        eyebrow="De la théorie à l'exécution"
        title="Le Cadre Méthodologique en 4 Étapes"
        subtitle="Comment ces diplômes et accréditations internationales se traduisent concrètement au quotidien sur vos comptes de marque."
      />
      <div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <NumberedStep
          v-for="m in method"
          :key="m.number"
          :number="m.number"
          :icon="resolveIcon(m.icon)"
          :title="m.title"
          :text="m.text"
          :deliverable="m.deliverable"
        />
      </div>
    </div>
  </section>

  <!-- Veille + Engagements -->
  <section class="container-page grid gap-6 pb-8 lg:grid-cols-2">
    <BaseCard variant="soft" class="md:p-8">
      <h3 class="text-2xl">{{ veille.title }}</h3>
      <p class="mt-3 text-sm text-muted">{{ veille.text }}</p>
      <div class="mt-6 space-y-3">
        <InfoCard
          v-for="i in veille.items"
          :key="i.title"
          layout="inline"
          surface="white"
          :icon="resolveIcon(i.icon)"
          :title="i.title"
          :text="i.text"
        />
      </div>
    </BaseCard>

    <BaseCard class="flex flex-col md:p-8">
      <p class="eyebrow">{{ engagements.eyebrow }}</p>
      <h3 class="mt-2 text-2xl">{{ engagements.title }}</h3>
      <p class="mt-3 text-sm text-muted">{{ engagements.text }}</p>
      <div class="mt-6 space-y-3">
        <InfoCard
          v-for="i in engagements.items"
          :key="i.title"
          layout="inline"
          surface="blush"
          :icon="resolveIcon(i.icon)"
          :title="i.title"
          :text="i.text"
        />
      </div>
      <div class="mt-auto flex items-center justify-between border-t border-sand pt-4 text-xs text-muted">
        <span>{{ engagements.note }}</span>
        <span class="inline-flex items-center gap-1 font-semibold text-olive">
          <ShieldCheck :size="14" /> {{ engagements.seal }}
        </span>
      </div>
    </BaseCard>
  </section>

  <!-- CTA -->
  <CtaBanner
    id="contact"
    title="Confiez votre visibilité à une experte accréditée."
    text="Prestations payantes & sur-mesure. Transformons votre présence digitale en levier d'affaires mesurable, avec la certitude d'une méthodologie éprouvée."
  >
    <div class="flex flex-wrap gap-x-8 gap-y-3">
      <ContactLine
        v-for="p in contact.phones"
        :key="p.operator"
        tone="light"
        :icon="phoneIcons[p.operator] ?? Phone"
        :label="p.operator"
        :value="p.number"
        :href="`tel:${p.tel}`"
      />
      <ContactLine tone="light" :icon="Mail" :value="contact.email" :href="`mailto:${contact.email}`" />
    </div>
    <template #actions>
      <BaseButton variant="gold" to="/simulateur">Estimer mon projet</BaseButton>
      <BaseButton variant="ghost" :href="contact.whatsapp">WhatsApp Direct</BaseButton>
    </template>
  </CtaBanner>
</template>