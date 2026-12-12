export const services = [
  {
    id: 1, icon: 'users', badge: 'Pilier majeur', featured: false,
    title: 'Gestion des Réseaux Sociaux & Community Management',
    description: "Prise en charge intégrale de votre identité en ligne. De la stratégie éditoriale quotidienne à la modération bienveillante, nous transformons de simples abonnés en ambassadeurs fidèles.",
    features: [
      { icon: 'calendar', title: 'Planning & Calendrier', text: 'Stratégie 30 jours, thématiques ciblées et storytelling continu.' },
      { icon: 'messages', title: 'Modération Active', text: 'Réponses aux DMs et commentaires avec réactivité et courtoisie.' },
      { icon: 'chart', title: 'Analytics & Reportings', text: 'Bilan mensuel chiffré des KPI de croissance et ROI visibilité.' },
      { icon: 'sprout', title: 'Growth & Tendance', text: 'Veille permanente des formats audio et vidéo algorithmes porteurs.' },
    ],
    footer: {
      label: 'Prestations modulables selon vos volumes',
      link: { label: 'Inclure dans mon devis', to: '/simulateur' },
    },
  },
  {
    id: 2, icon: 'clapperboard', badge: 'Haute conversion', featured: true,
    title: 'Création de Contenus Publicitaires',
    description: "Formats conçus pour capturer l'attention dès les 3 premières secondes. Idéal pour les lancements de produits et promotions d'offres.",
    checklist: [
      'Reels & TikToks dynamiques scénarisés',
      'Visuels graphiques de prestige (carrousels premium)',
      "Copywriting persuasif orienté passage à l'action",
    ],
    footer: { label: 'Format phare', value: 'Short-Video Ads' },
  },
  {
    id: 3, icon: 'megaphone', badge: null, featured: false,
    title: 'Conseil & Accompagnement Stratégique',
    description: "Pour les chefs d'entreprise, consultants et créateurs souhaitant piloter eux-mêmes ou réaligner leur image avec un regard d'experte.",
    features: [
      { icon: 'scan-search', title: 'Audit 360° complet de votre empreinte digitale existante' },
      { icon: 'user-check', title: 'Sessions de coaching individuel 1-on-1 pour dirigeants' },
    ],
    footer: { label: 'Livrable clé en main', value: 'Feuille de route 90 jours' },
  },
]