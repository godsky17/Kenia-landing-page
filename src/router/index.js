import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '@/views/HomeView.vue'
import { useQuoteStore } from '@/stores/quote'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { path: '/', name: 'home', component: HomeView, meta: { title: 'Accueil' } },
    {
      path: '/portfolio',
      name: 'portfolio',
      component: () => import('@/views/PortfolioView.vue'),
      meta: { title: 'Portfolio' },
    },
    {
      path: '/certifications',
      name: 'certifications',
      component: () => import('@/views/CertificationsView.vue'),
      meta: { title: 'Certifications' },
    },
    {
      path: '/simulateur',
      name: 'simulator',
      component: () => import('@/views/SimulatorView.vue'),
      meta: { title: 'Simulateur de devis', ctaLabel: 'Mon Devis', ctaTo: '/simulateur' },
    },
    {
      path: '/confirmation',
      name: 'confirmation',
      component: () => import('@/views/QuoteConfirmationView.vue'),
      meta: { title: 'Confirmation', ctaLabel: 'Mon Devis', ctaTo: '/simulateur' },
      beforeEnter: () => {
        if (!useQuoteStore().submission) return { name: 'simulator' }
      },
    },
    {
      path: '/:pathMatch(.*)*',
      name: 'not-found',
      component: () => import('@/views/NotFoundView.vue'),
      meta: { title: 'Page introuvable' },
    },
  ],
  scrollBehavior(to, from, saved) {
    if (saved) return saved
    if (to.hash) return { el: to.hash, top: 80, behavior: 'smooth' }
    return { top: 0 }
  },
})

router.afterEach((to) => {
  document.title = to.meta.title
    ? `${to.meta.title} | Kénia Hounmenou`
    : 'Kénia Hounmenou | Stratégie digitale'
})

export default router

