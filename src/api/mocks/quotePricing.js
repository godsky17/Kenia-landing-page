export const quotePricing = {
  currency: 'FCFA',
  includedPlatforms: 1,
  extraPlatformPrice: 20000,

  missions: [
    { id: 'community', icon: 'users', badge: 'Populaire', badgeTone: 'gold',
      title: 'Gestion de Communauté & Croissance',
      description: 'Animation éditoriale, programmation, engagement ciblé et modération réactive.',
      priceLabel: 'À partir de', price: 180000, unit: 'mois', extras: 'priced' },
    { id: 'video', icon: 'video', badge: 'Viralité', badgeTone: 'red',
      title: 'Micro-Vidéos & Création Visuelle',
      description: 'Scénarisation, montage rythmé de Reels / TikToks et visuels à haut taux de mémorisation.',
      priceLabel: 'À partir de', price: 250000, unit: 'mois', extras: 'priced' },
    { id: 'strategy', icon: 'lightbulb', badge: 'C-Level', badgeTone: 'soft',
      title: 'Stratégie 360° & Direction Éditoriale',
      description: 'Audit concurrentiel, positionnement de marque, charte de prise de parole et feuille de route.',
      priceLabel: 'Forfait Conseil', price: 320000, unit: 'base', extras: 'none' },
    { id: 'elite', icon: 'award', badge: 'Tout Inclus', badgeTone: 'solid',
      title: 'Pack Élite Performance Globale',
      description: 'Création audiovisuelle complète, animation omnicanale, Meta Ads et reporting hebdomadaire.',
      priceLabel: 'Accompagnement VIP', price: 480000, unit: 'mois', extras: 'included' },
  ],

  platforms: [
    { id: 'instagram', label: 'Instagram' },
    { id: 'tiktok', label: 'TikTok' },
    { id: 'facebook', label: 'Facebook' },
    { id: 'linkedin', label: 'LinkedIn' },
    { id: 'youtube', label: 'YouTube' },
  ],

  volumes: [
    { id: 'essential', title: 'Essentiel', summary: '3 posts/s • 6 vidéos/m',
      description: '3 publications par semaine et 6 vidéos courtes par mois.', price: 0, cadence: 'Hebdomadaire' },
    { id: 'growth', title: 'Croissance', summary: '4 carrousels • 3 capsules vidéo / semaine',
      description: '4 publications visuelles (carrousels) et 3 capsules vidéo par semaine.', price: 95000, cadence: 'Hebdomadaire' },
    { id: 'intensive', title: 'Intensif', summary: 'Quotidien + Stories',
      description: 'Publication quotidienne, Stories et capsules vidéo en continu.', price: 180000, cadence: 'Quotidienne' },
  ],

  addons: [
    { id: 'shooting', title: 'Option Sérénité : Tournage physique 4K sur site',
      description: '1 journée mensuelle complète de captation + modération prioritaire 7j/7',
      price: 100000, tag: 'Premium inclus' },
    { id: 'ads', title: 'Gestion des campagnes Meta Ads',
      description: 'Configuration, optimisation et reporting hebdomadaire', price: 80000, tag: 'Performance' },
    { id: 'photo', title: 'Shooting photo produits & marque',
      description: '1 séance mensuelle, retouche et banque de visuels', price: 60000, tag: 'Visuels' },
    { id: 'report', title: 'Audit mensuel & tableau de bord',
      description: 'Analyse des KPI et recommandations de scaling', price: 40000, tag: 'Analyse' },
  ],

  sectors: [
    { id: 'beauty', label: 'Cosmétique & Beauté' },
    { id: 'fashion', label: 'Mode & Maroquinerie' },
    { id: 'food', label: 'Restauration & Gastronomie' },
    { id: 'fintech', label: 'Fintech & Services financiers' },
    { id: 'realestate', label: 'Immobilier' },
    { id: 'education', label: 'Éducation & Formation' },
    { id: 'health', label: 'Santé & Bien-être' },
    { id: 'other', label: 'Autre' },
  ],

  durations: [
    { id: '1', title: '1 mois', label: '1 mois', description: 'Démarrage souple' },
    { id: '3', title: '3 mois', label: '3 mois conseillé', description: "Durée conseillée pour mesurer l'impact" },
    { id: '6', title: '6 mois', label: '6 mois', description: 'Accompagnement long terme' },
  ],
}