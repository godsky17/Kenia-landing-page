export const portfolio = {
  hero: {
    eyebrow: 'Performances consolidées',
    value: '+45M',
    label: 'Vues cumulées vidéo',
    progress: 0.82,
    items: [
      { value: 'x4.8', label: 'Taux conv. moy.' },
      { value: '18', label: 'Marques suivies' },
    ],
  },

  categories: [
    { id: 'all', label: 'Tous les projets', count: 24 },
    { id: 'video', label: 'Vidéos & Reels Ads' },
    { id: 'campaign', label: 'Campagnes & Shooting Photo' },
    { id: 'identity', label: 'Identité & Carrousels B2B' },
    { id: 'growth', label: 'Croissance & Métriques' },
  ],

  projects: [
    {
      id: 1, layout: 'video-case', size: 'wide', categories: ['video'],
      title: 'Lancement Cosmétique Naturel - Glow Essence',
      description: 'Conception intégrale du script, hook neuro-cognitif des 3 premières secondes (« Arrêtez de laver votre peau avec ça »), tournage macro-texturé et synchronisation sonore dynamique orientée achat compulsif raisonné.',
      media: {
        src: '/images/portfolio/glow-essence.jpg',
        alt: 'Femme appliquant un sérum au visage',
        hook: 'Hook Taux: 78.4%',
        views: '2.4M Vues',
        videoUrl: null,
      },
      metrics: [
        { value: '2.4M', label: 'Impressions' },
        { value: '+340%', label: 'Ventes J+3' },
        { value: '84K', label: 'Partages' },
      ],
      insight: {
        title: 'Clé Stratégie Kénia',
        text: "Remplacement de l'approche publicitaire formelle par un format « unfiltered morning routine » : crédibilité décuplée, ratio commentaires positifs à 98.2%.",
      },
    },
    {
      id: 2, layout: 'visual-case', size: 'normal', categories: ['campaign'],
      title: "Maison d'Ébène",
      description: 'Maroquinerie éco-luxe artisanale. Direction de lumière naturelle dorée, textures cuir grainé et composition éditoriale haute voltage.',
      media: {
        src: '/images/portfolio/maison-ebene.jpg',
        alt: "Sac en cuir bordeaux sur socle en pierre",
        caption: 'Direction artistique, stylisme & post-traitement',
      },
      footer: { label: 'Engagement Feed Instagram', value: '+186%' },
    },
    {
      id: 3, layout: 'ads-case', size: 'normal', categories: ['growth', 'video'],
      tag: 'Meta Ads Performance',
      title: 'PayAfrik — Acquisition',
      description: 'Série de 4 micro-spots de 15s résolvant un problème bancaire quotidien en 3 étapes concrètes, optimisés pour la conversion mobile instantanée.',
      metrics: [
        { value: '-42%', label: 'CPA réduit' },
        { value: '5.2x', label: 'ROAS Ads' },
      ],
      footer: '+14 200 téléchargements app',
    },
    {
      id: 4, layout: 'carousel-case', size: 'normal', categories: ['identity'],
      tag: 'Storytelling & Autorité',
      title: "Carrousel Leadership : « Le coût invisible d'une marque sans voix »",
      description: 'Architecture narrative en 7 diapositives. Conçu pour maximiser le temps passé par publication et provoquer des prises de contact privées qualifiées.',
      slides: [
        {
          label: 'Slide 01 / 05',
          quote: "87% des acheteurs consultent le profil social du dirigeant avant de signer un contrat supérieur à 10 000€.",
          hint: 'Swipe pour la méthode',
          author: 'Kénia Hounmenou',
        },
        // Slides 2 et 3 : contenu provisoire, absent des maquettes
        {
          label: 'Slide 02 / 05',
          quote: "Une marque sans voix laisse ses concurrents raconter l'histoire à sa place.",
          hint: 'Swipe pour la méthode',
          author: 'Kénia Hounmenou',
        },
        {
          label: 'Slide 03 / 05',
          quote: 'Chaque publication est une preuve : régularité, clarté, autorité.',
          hint: 'Swipe pour la méthode',
          author: 'Kénia Hounmenou',
        },
      ],
      footer: '1200 enregistrements • 85 Leads DM',
    },
    {
      id: 5, layout: 'micro-video-case', size: 'normal', categories: ['video'],
      client: 'Le Jardin des Saveurs',
      title: 'Micro-vidéo Signature',
      description: 'Immersion visuelle sensorielle avec mise en avant du chef et captation des textures gourmandes.',
      media: {
        src: '/images/portfolio/jardin-des-saveurs.jpg',
        alt: 'Plat gastronomique dressé',
        caption: 'Expérience Gustative & ASMR',
      },
      footer: "Complet 3 semaines d'affilée",
    },
  ],

  transformation: {
    title: "La métamorphose en chiffres : Cas Réel d'une Marque Retail",
    period: '90 Jours Chrono',
    before: {
      title: 'Situation initiale',
      items: [
        { strong: '1 200', text: 'abonnés dormants' },
        { strong: '250', text: 'vues moyennes par post' },
        { strong: '0', text: 'vente directe attribuée au social' },
        { text: 'Publications aléatoires sans charte' },
      ],
    },
    after: {
      title: 'Après accompagnement',
      items: [
        { strong: '48 000', text: 'communauté engagée' },
        { strong: '1.1M', text: 'portée mensuelle organique' },
        { strong: '32%', text: "du chiffre d'affaires global via TikTok/IG" },
        { text: 'Calendrier éditorial automatisé à 100%' },
      ],
    },
    chart: {
      title: "Courbe d'engagement & conversions",
      points: [
        { label: 'Mois 1', sub: 'Refonte', value: 15 },
        { label: 'Mois 2', sub: 'Amplification', value: 45 },
        { label: 'Mois 3', sub: 'Conversion', value: 92 },
      ],
    },
  },
}