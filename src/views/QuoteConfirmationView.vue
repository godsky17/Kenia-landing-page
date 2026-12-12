<script setup>
import { computed } from 'vue'
import { ArrowRight, BadgeCheck, Mail, SlidersHorizontal } from 'lucide-vue-next'
import PageHero from '@/components/layout/PageHero.vue'
import SectionHeader from '@/components/layout/SectionHeader.vue'
import BaseButton from '@/components/ui/BaseButton.vue'
import BaseCard from '@/components/ui/BaseCard.vue'
import CheckList from '@/components/ui/CheckList.vue'
import NumberedStep from '@/components/blocks/NumberedStep.vue'
import TestimonialCard from '@/components/blocks/TestimonialCard.vue'
import LinkCard from '@/components/blocks/LinkCard.vue'
import InlineCta from '@/components/blocks/InlineCta.vue'
import ReferenceBadge from '@/components/features/quote/ReferenceBadge.vue'
import QuoteSummary from '@/components/features/quote/QuoteSummary.vue'
import ContactCard from '@/components/features/quote/ContactCard.vue'
import { useQuoteStore } from '@/stores/quote'
import { contact } from '@/config/contact'
import { nextSteps, testimonial, charter } from '@/content/confirmation'

const store = useQuoteStore()
const submission = computed(() => store.submission)
const print = () => window.print()
</script>

<template>
  <template v-if="submission">
    <PageHero
      align="center"
      title="Votre estimation est prête. Bienvenue dans l'univers de votre future visibilité !"
    >
      <template #top>
        <span class="flex size-20 items-center justify-center rounded-full bg-wine text-gold ring-8 ring-primary/10">
          <BadgeCheck :size="40" />
        </span>
      </template>

      Nous avons bien reçu vos critères de projet. Une proposition détaillée accompagnée de la fiche de
      cadrage vous sera transmise dans un délai de 24 heures par mail.

      <template #extra>
        <ReferenceBadge :reference="submission.reference" />
      </template>
    </PageHero>

    <section class="container-page grid items-start gap-6 pb-16 lg:grid-cols-[1.7fr_1fr]">
      <div class="space-y-6">
        <QuoteSummary :submission="submission" @print="print" />

        <BaseCard class="md:p-8 print:hidden">
          <SectionHeader
            eyebrow="Protocole de démarrage"
            title="Les 3 Prochaines Étapes Immédiates"
            subtitle="Voici comment s'organise le passage à l'action pour maximiser l'impact de vos publications dès la première quinzaine."
          />
          <div class="grid gap-4 md:grid-cols-3">
            <NumberedStep
              v-for="s in nextSteps"
              :key="s.number"
              variant="compact"
              :number="s.number"
              :tone="s.tone"
              :title="s.title"
              :subtitle="s.subtitle"
              :text="s.text"
            />
          </div>
        </BaseCard>

        <InlineCta
          class="print:hidden"
          title="Vous souhaitez modifier un paramètre du projet ?"
          text="Vous pouvez réajuster vos choix ou planifier un nouvel audit personnalisé à tout moment."
        >
          <template #actions>
            <BaseButton variant="soft" to="/simulateur" class="bg-white">
              <template #icon-left><SlidersHorizontal :size="16" /></template>
              Réajuster le simulateur
            </BaseButton>
            <BaseButton :href="contact.whatsapp">
              Contacter le secrétariat
              <template #icon-right><ArrowRight :size="16" /></template>
            </BaseButton>
          </template>
        </InlineCta>
      </div>

      <aside class="space-y-4 print:hidden lg:sticky lg:top-24">
        <ContactCard
          title="Envie d'accélérer le démarrage de votre campagne ?"
          text="Ne laissez pas vos idées en attente. Entrez en liaison directe avec Kénia pour réserver prioritairement le créneau de tournage de ce mois."
        />

        <TestimonialCard v-bind="testimonial">
          <div class="rounded-xl bg-blush p-4">
            <p class="mb-3 inline-flex items-center gap-2 text-xs font-bold text-olive">
              <BadgeCheck :size="14" /> {{ charter.title }}
            </p>
            <CheckList :items="charter.items" />
          </div>
        </TestimonialCard>

        <LinkCard
          :icon="Mail"
          title="Consulter votre boîte email"
          text="L'accusé de réception y figure"
          href="mailto:"
        />
      </aside>
    </section>
  </template>
</template>