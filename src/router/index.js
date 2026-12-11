import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '@/views/HomeView.vue'

export default createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { path: '/', name: 'home', component: HomeView },
    { path: '/portfolio', name: 'portfolio', component: () => import('@/views/PortfolioView.vue') },
    { path: '/certifications', name: 'certifications', component: () => import('@/views/CertificationsView.vue') },
    {
      path: '/simulateur',
      name: 'simulator',
      component: () => import('@/views/SimulatorView.vue'),
      meta: { ctaLabel: 'Mon Devis', ctaTo: '/simulateur' },
    },
    {
      path: '/confirmation',
      name: 'confirmation',
      component: () => import('@/views/QuoteConfirmationView.vue'),
      meta: { ctaLabel: 'Mon Devis', ctaTo: '/confirmation' },
    },
  ],
  scrollBehavior(to, from, saved) {
    if (saved) return saved
    if (to.hash) return { el: to.hash, top: 80, behavior: 'smooth' }
    return { top: 0 }
  },
})