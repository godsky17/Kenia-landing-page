<script setup>
import { RouterLink } from 'vue-router'
import { BadgeCheck, Phone, Smartphone, Mail, CirclePlay, Video, Globe, Camera } from 'lucide-vue-next'
// import AppLogo from './AppLogo.vue'
import AppLogo from '../../src/components/layout/AppLogo.vue'
import ContactLine from '@/components/ui/ContactLine.vue'
import { contact } from '@/config/contact'
import { mainNav } from '@/config/navigation'

const year = new Date().getFullYear()
const phoneIcons = { MTN: Phone, CELTIIS: Smartphone }
const socials = [
  { label: 'YouTube', icon: CirclePlay, href: '#' },
  { label: 'Vidéos', icon: Video, href: '#' },
  { label: 'Site web', icon: Globe, href: '#' },
  { label: 'Instagram', icon: Camera, href: '#' },
]
</script>

<template>
  <footer class="mt-16 bg-sand">
    <div class="container-page grid gap-10 py-14 md:grid-cols-2 lg:grid-cols-[1.4fr_1.2fr_1fr_1fr]">
      <div>
        <AppLogo tagline="Stratégie digitale & influence" />
        <p class="mt-4 max-w-sm text-sm text-muted">
          Accompagnement éditorial d'exception, acquisition d'audience qualifiée et gestion de
          réputation digitale pour dirigeants, marques et institutions.
        </p>
        <p class="mt-4 inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-wider text-olive">
          <BadgeCheck :size="16" /> Excellence &amp; méthodologie certifiée
        </p>
      </div>

      <div>
        <h3 class="text-lg">Coordonnées directes</h3>
        <div class="mt-4 space-y-4">
          <ContactLine
            v-for="p in contact.phones"
            :key="p.operator"
            :icon="phoneIcons[p.operator] ?? Phone"
            :label="`Ligne ${p.operator}`"
            :value="p.number"
            :href="`tel:${p.tel}`"
          />
          <ContactLine :icon="Mail" label="Messagerie directe" :value="contact.email" :href="`mailto:${contact.email}`" />
        </div>
      </div>

      <div>
        <h3 class="text-lg">Navigation</h3>
        <ul class="mt-4 space-y-2">
          <li v-for="item in mainNav" :key="item.label">
            <RouterLink :to="item.to" class="text-sm text-muted transition hover:text-primary">
              {{ item.label }}
            </RouterLink>
          </li>
        </ul>
      </div>

      <div>
        <h3 class="text-lg">Réseaux &amp; influence</h3>
        <p class="mt-4 text-sm text-muted">Suivez les analyses de tendances et stratégies d'acquisition.</p>
        <div class="mt-4 flex gap-3">
          <a
            v-for="s in socials"
            :key="s.label"
            :href="s.href"
            :aria-label="s.label"
            class="inline-flex size-10 items-center justify-center rounded-full bg-white text-primary transition hover:bg-primary hover:text-white"
          >
            <component :is="s.icon" :size="18" />
          </a>
        </div>
      </div>
    </div>

    <div class="border-t border-ink/10">
      <div class="container-page flex flex-col gap-2 py-6 text-xs text-muted md:flex-row md:justify-between">
        <p>© {{ year }} Kénia Hounmenou. Tous droits réservés.</p>
        <p class="flex flex-wrap gap-x-6 gap-y-1">
          <a href="#" class="hover:text-primary">Mentions légales &amp; confidentialité</a>
          <span class="font-semibold text-olive">Garantie Qualité &amp; Engagement Stratégique</span>
        </p>
      </div>
    </div>
  </footer>
</template>