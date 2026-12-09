import { ApronProduct, CustomerReview } from '../types/apron';

export const HERO_BARISTA_IMAGE = '/src/assets/images/hero_apron_barista_1793987457398.jpg';
export const CHEF_APRON_IMAGE = '/src/assets/images/collection_chef_apron_1793987457239.jpg';
export const ARTISAN_APRON_IMAGE = '/src/assets/images/collection_artisan_apron_1793987456437.jpg';
export const WORKSHOP_CANVAS_IMAGE = '/src/assets/images/collection_canvas_workshop_1793987458057.jpg';
export const FABRIC_SWATCHES_IMAGE = '/src/assets/images/apron_fabric_swatches_1793987458259.jpg';

export const PRODUCTS: ApronProduct[] = [
  {
    id: 'heritage-embroidered-apron',
    name: 'Le Tablier de Cuisine Brodé',
    tagline: 'Galon géométrique amazigh signature en six coloris dont Orange, Beige & Marron',
    category: 'culinary',
    price: 1250,
    currency: 'DA',
    rating: 4.9,
    reviewCount: 48,
    image: '/src/assets/images/apron_v2_red_trim_1796464837048.jpg',
    galleryImages: [
      '/src/assets/images/apron_v2_red_trim_1796464837048.jpg',
      '/src/assets/images/apron_v2_black_trim_1796464839337.jpg',
      '/src/assets/images/apron_v2_brown_trim_1796464841741.jpg',
      '/src/assets/images/apron_v2_beige_trim_1796464841839.jpg',
      '/src/assets/images/apron_v2_green_trim_1796464838782.jpg',
      '/src/assets/images/apron_v2_orange_trim_1796464843262.jpg'
    ],
    fabric: 'Gabardine Sergée Brossée Épaisse',
    weight: '320 g/m²',
    strapType: 'Tour de Cou Réglable',
    pocketConfig: 'Poche centrale brodée + large ceinture à nouer',
    colors: [
      { name: 'Rouge Carmin', hex: '#B91C1C' },
      { name: 'Noir Obsidienne', hex: '#18181B' },
      { name: 'Marron Expresso', hex: '#5C2A1E' },
      { name: 'Beige Sable', hex: '#D6C3A5' },
      { name: 'Vert Émeraude', hex: '#065F46' },
      { name: 'Orange Terracotta', hex: '#C2410C' }
    ],
    description: 'Cousu main dans l’atelier Tafat Création avec notre galon géométrique amazigh signature encadrant la bavette, l’ourlet et la grande poche centrale. Décliné en six coloris d’atelier dont Orange Terracotta, Beige Sable et Marron Expresso.',
    features: [
      'Galon géométrique amazigh tissé sur la bavette, l’ourlet et la poche',
      'Gabardine sergée épaisse respirante au toucher doux et résistant',
      'Larges liens ajustables à nouer devant ou dans le dos',
      'Disponible en Rouge, Noir, Marron, Beige Sable, Vert Émeraude et Orange'
    ],
    inStock: true,
    isBestseller: true
  },
  {
    id: 'heritage-embroidered-tablecloth',
    name: 'La Nappe Brodée',
    tagline: 'Nappe grand format à galon amazigh en six teintes dont Marron, Beige & Orange',
    category: 'culinary',
    price: 2200,
    currency: 'DA',
    rating: 5.0,
    reviewCount: 62,
    image: '/src/assets/images/black_tablecloth_amazigh_exact_1796377728543.jpg',
    galleryImages: [
      '/src/assets/images/black_tablecloth_amazigh_exact_1796377728543.jpg',
      '/assets/aistudio/image_69c950b9.png',
      '/src/assets/images/sand_tablecloth_micro_trim_1796230786100.jpg',
      '/src/assets/images/tablecloth_emerald_amazigh_1796463461446.jpg',
      '/src/assets/images/tablecloth_brown_amazigh_1796463913052.jpg'
    ],
    fabric: 'Gabardine Épaisse Mélangée Brossée',
    weight: '320 g/m²',
    strapType: 'Nappe de Table',
    pocketConfig: 'Bordure géométrique sur tout le pourtour · 150 × 240 cm',
    colors: [
      { name: 'Noir Obsidienne', hex: '#18181B' },
      { name: 'Rouge Carmin', hex: '#B91C1C' },
      { name: 'Beige Sable', hex: '#D6C3A5' },
      { name: 'Vert Émeraude', hex: '#065F46' },
      { name: 'Marron Chocolat', hex: '#5C2A1E' },
      { name: 'Orange Terracotta', hex: '#C2410C' }
    ],
    description: 'Taillée pour sublimer votre salle à manger avec un savoir-faire artisanal. Confectionnée en gabardine épaisse soulignée du fin galon brodé amazigh multicolore, disponible en Noir, Rouge, Beige Sable, Vert Émeraude, Marron Chocolat et Orange.',
    features: [
      'Dimensions généreuses 150 × 240 cm avec coins onglets soignés',
      'Fin galon amazigh multicolore cousu sur les quatre côtés',
      'Tissage dense résistant aux taches conçu pour le quotidien et les réceptions',
      'Nouvelles teintes d’atelier Marron Chocolat, Beige Sable et Orange Terracotta'
    ],
    inStock: true,
    isBestseller: true
  },
  {
    id: 'heritage-embroidered-towels',
    name: 'Les Serviettes de Table Brodées',
    tagline: 'Serviettes 45 × 45 cm à galon amazigh : 7 coloris dont Orange, Beige & Marron',
    category: 'culinary',
    price: 300,
    currency: 'DA',
    priceLabel: '300 DA / pièce',
    rating: 4.9,
    reviewCount: 34,
    image: '/src/assets/images/black_oak_amazigh_napkins_1796380568083.jpg',
    galleryImages: [
      '/src/assets/images/black_oak_amazigh_napkins_1796380568083.jpg',
      '/src/assets/images/red_oak_amazigh_napkins_1796380567831.jpg',
      '/src/assets/images/white_oak_amazigh_napkins_1796380568987.jpg',
      '/src/assets/images/green_oak_amazigh_napkins_1796380569219.jpg'
    ],
    fabric: 'Pure Gabardine Absorbante Épaisse',
    weight: '420 g/m²',
    strapType: 'Lot de 6',
    pocketConfig: 'Bordure géométrique amazighe · 45 × 45 cm chacune',
    colors: [
      { name: 'Noir Obsidienne', hex: '#18181B' },
      { name: 'Rouge Carmin', hex: '#B91C1C' },
      { name: 'Blanc Pur', hex: '#F5F5F4' },
      { name: 'Vert Émeraude', hex: '#065F46' },
      { name: 'Orange Terracotta', hex: '#C2410C' },
      { name: 'Beige Sable', hex: '#D6C3A5' },
      { name: 'Marron Chocolat', hex: '#5C2A1E' }
    ],
    description: 'Lot de six serviettes carrées 45 × 45 cm douces et absorbantes, ornées de notre galon géométrique amazigh signature. Disponibles en Noir, Rouge, Blanc, Vert ainsi qu’en Orange Terracotta, Beige Sable et Marron Chocolat sur commande.',
    features: [
      'Comprend 6 serviettes carrées 45 × 45 cm en pure gabardine texturée',
      'Galon géométrique amazigh multicolore cousu solidement sur tout le pourtour',
      'Coloris : Noir, Rouge, Blanc, Vert, Orange Terracotta, Beige Sable & Marron',
      'Teinture grand teint et ourlets renforcés pour lavages fréquents'
    ],
    inStock: true,
    isNew: true
  },
  {
    id: 'heritage-embroidered-oven-mitts',
    name: 'Les Maniques Matelassées',
    tagline: 'Tissage Foudha rayé à biais coloré (8 coloris dont Orange, Beige & Marron)',
    category: 'culinary',
    price: 900,
    currency: 'DA',
    rating: 4.9,
    reviewCount: 51,
    image: '/src/assets/images/foudha_black_potholders_1796236377417.jpg',
    galleryImages: [
      '/src/assets/images/foudha_black_potholders_1796236377417.jpg',
      '/src/assets/images/foudha_red_edge_potholders_1796378883908.jpg',
      '/src/assets/images/foudha_green_edge_potholders_1796378884220.jpg',
      '/src/assets/images/foudha_white_edge_potholders_1796378884416.jpg',
      '/src/assets/images/potholders_foudha_navy_1796463461886.jpg',
      '/src/assets/images/potholders_foudha_orange_1796463911908.jpg'
    ],
    fabric: 'Tissu Foudha & Gabardine Isolante Matelassée',
    weight: '480 g/m²',
    strapType: 'Paire de 2',
    pocketConfig: 'Carré 22 × 22 cm · Biais Foudha (8 coloris)',
    colors: [
      { name: 'Foudha & Noir', hex: '#18181B' },
      { name: 'Foudha & Rouge', hex: '#B91C1C' },
      { name: 'Foudha & Vert', hex: '#065F46' },
      { name: 'Foudha & Blanc', hex: '#F5F5F4' },
      { name: 'Foudha & Bleu Marine', hex: '#1E3A5F' },
      { name: 'Foudha & Orange', hex: '#C2410C' },
      { name: 'Foudha & Beige', hex: '#D6C3A5' },
      { name: 'Foudha & Marron', hex: '#5C2A1E' }
    ],
    description: 'Maniques carrées à matelassage losange conçues pour protéger mains et plans de travail jusqu’à 240 °C. Confectionnées en authentique tissu Foudha rayé avec biais Noir, Rouge, Vert, Blanc, Bleu Marine, Orange, Beige ou Marron.',
    features: [
      'Double épaisseur matelassée haute protection contre la chaleur',
      'Authentique tissage Foudha rayé avec biais au choix en 8 coloris d’atelier',
      'Boucle d’angle assortie pour suspendre facilement en cuisine',
      'Format carré pratique 22 × 22 cm facile à laver au quotidien'
    ],
    inStock: true,
    isBestseller: true
  },
  {
    id: 'heritage-runner-placemats',
    name: 'L’Ensemble Chemin de Table & Sets Foudha',
    tagline: 'Tissage Foudha & 4 sets coordonnés : 8 bordures dont Beige, Orange & Marron',
    category: 'bistro',
    price: 5000,
    currency: 'DA',
    rating: 4.9,
    reviewCount: 29,
    image: '/src/assets/images/striped_kabyle_runner_placemats_1795278758220.jpg',
    galleryImages: [
      '/src/assets/images/striped_kabyle_runner_placemats_1795278758220.jpg',
      '/src/assets/images/green_border_kabyle_runner_placemats_1795280247311.jpg',
      '/src/assets/images/red_border_kabyle_runner_placemats_1795280247523.jpg',
      '/src/assets/images/cream_border_kabyle_runner_placemats_1795280247302.jpg',
      '/src/assets/images/runner_4seats_foudha_navy_1796463462290.jpg',
      '/src/assets/images/runner_4seats_foudha_beige_1796463913420.jpg'
    ],
    fabric: 'Tissage Rayé Foudha & Gabardine',
    weight: '340 g/m²',
    strapType: 'Chemin + 4 Sets',
    pocketConfig: 'Chemin 40 × 200 cm + quatre sets 32 × 45 cm',
    colors: [
      { name: 'Bordure Noire', hex: '#18181B' },
      { name: 'Bordure Vert Émeraude', hex: '#065F46' },
      { name: 'Bordure Rouge Carmin', hex: '#B91C1C' },
      { name: 'Bordure Blanc Cassé', hex: '#F3EFE6' },
      { name: 'Bordure Bleu Marine', hex: '#1E3A5F' },
      { name: 'Bordure Beige', hex: '#D6C3A5' },
      { name: 'Bordure Orange', hex: '#C2410C' },
      { name: 'Bordure Marron', hex: '#5C2A1E' }
    ],
    description: 'Sublimez vos repas quotidiens et tables de fête avec ce chemin de table central et ses quatre sets assortis en tissage traditionnel Foudha rayé rouge, noir et or, encadrés de gabardine Noire, Verte, Rouge, Blanc Cassé, Bleu Marine, Beige, Orange ou Marron.',
    features: [
      'Comprend 1 chemin de table central (40 × 200 cm) et 4 sets rectangulaires',
      'Authentique tissage Foudha rayé rouge, noir et or avec cadre uni',
      'Doublure gabardine épaisse protégeant les tables en bois de la chaleur',
      'Huit coloris de bordure dont Beige, Orange Terracotta et Marron Chocolat'
    ],
    inStock: true,
    isNew: true
  },
  {
    id: 'obsidian-amazigh-runner-placemats',
    name: 'L’Ensemble Chemin de Table & Sets Amazighs',
    tagline: 'Galon amazigh continu sur 4 sets & chemin en 8 teintes dont Orange, Beige & Marron',
    category: 'bistro',
    price: 5000,
    currency: 'DA',
    rating: 5.0,
    reviewCount: 24,
    image: '/src/assets/images/obsidian_amazigh_runner_placemats_1795279307367.jpg',
    galleryImages: [
      '/src/assets/images/obsidian_amazigh_runner_placemats_1795279307367.jpg',
      '/src/assets/images/green_amazigh_runner_placemats_1795279798281.jpg',
      '/src/assets/images/red_amazigh_runner_placemats_1795279799394.jpg',
      '/src/assets/images/cream_amazigh_runner_placemats_1795279798864.jpg',
      '/src/assets/images/runner_4seats_amazigh_navy_1796463464090.jpg'
    ],
    fabric: 'Gabardine Épaisse Mélangée Brossée',
    weight: '340 g/m²',
    strapType: 'Chemin + 4 Sets',
    pocketConfig: 'Chemin 40 × 200 cm + quatre sets 32 × 45 cm',
    colors: [
      { name: 'Noir Obsidienne', hex: '#18181B' },
      { name: 'Vert Émeraude', hex: '#065F46' },
      { name: 'Rouge Carmin', hex: '#B91C1C' },
      { name: 'Blanc Cassé', hex: '#F3EFE6' },
      { name: 'Bleu Marine', hex: '#1E3A5F' },
      { name: 'Orange Terracotta', hex: '#C2410C' },
      { name: 'Beige Sable', hex: '#D6C3A5' },
      { name: 'Marron Chocolat', hex: '#5C2A1E' }
    ],
    description: 'Chemin de table central et quatre sets de table rectangulaires assortis, finis par une bordure brodée amazighe fine et continue sur les quatre côtés. Disponibles en Noir, Vert, Rouge, Blanc Cassé, Bleu Marine, Orange Terracotta, Beige Sable et Marron Chocolat.',
    features: [
      'Comprend 1 chemin de table central (40 × 200 cm) et 4 sets rectangulaires',
      'Fin galon géométrique amazigh multicolore cousu sur tout le pourtour',
      'Tissu gabardine épais protégeant votre table de la chaleur et des éclaboussures',
      'Disponible dans nos 8 teintes dont Orange Terracotta, Beige Sable et Marron'
    ],
    inStock: true,
    isNew: true
  },
  {
    id: 'heritage-runner-placemats-6-seats',
    name: 'L’Ensemble Chemin de Table & 6 Sets Foudha',
    tagline: 'Format table 6 places Foudha rayé : 8 bordures dont Marron, Orange & Beige',
    category: 'bistro',
    price: 6000,
    currency: 'DA',
    rating: 5.0,
    reviewCount: 19,
    image: '/src/assets/images/foudha_6seats_wide_green_1796396301847.jpg',
    galleryImages: [
      '/src/assets/images/foudha_6seats_wide_green_1796396301847.jpg',
      '/src/assets/images/foudha_6seats_exact_red_1796396837659.jpg',
      '/src/assets/images/foudha_6seats_exact_cream_1796396838089.jpg',
      '/src/assets/images/foudha_6seats_exact_black_1796396839158.jpg',
      '/src/assets/images/runner_6seats_foudha_navy_1796463465018.jpg',
      '/src/assets/images/runner_6seats_foudha_brown_1796463914155.jpg'
    ],
    fabric: 'Tissage Rayé Foudha & Gabardine',
    weight: '340 g/m²',
    strapType: 'Chemin + 6 Sets',
    pocketConfig: 'Table 6 places · Chemin 40 × 240 cm + six sets 32 × 45 cm',
    colors: [
      { name: 'Bordure Vert Émeraude', hex: '#065F46' },
      { name: 'Bordure Rouge Carmin', hex: '#B91C1C' },
      { name: 'Bordure Blanc Cassé', hex: '#F3EFE6' },
      { name: 'Bordure Noire', hex: '#18181B' },
      { name: 'Bordure Bleu Marine', hex: '#1E3A5F' },
      { name: 'Bordure Marron', hex: '#5C2A1E' },
      { name: 'Bordure Orange', hex: '#C2410C' },
      { name: 'Bordure Beige', hex: '#D6C3A5' }
    ],
    description: 'Pensé spécialement pour les grandes tables de 6 convives : un chemin de table allongé et ses six sets assortis en tissage traditionnel Foudha rayé rouge et or, encadrés de gabardine Vert Émeraude, Rouge, Blanc Cassé, Noire, Bleu Marine, Marron, Orange ou Beige.',
    features: [
      'Comprend 1 chemin de table grand format (40 × 240 cm) et 6 sets rectangulaires',
      'Authentique tissage Foudha rayé idéal pour les tables familiales à 6 places',
      'Doublure gabardine épaisse protégeant les tables en bois de la chaleur',
      'Huit coloris de bordure dont Marron Chocolat, Orange Terracotta et Beige'
    ],
    inStock: true,
    isNew: true
  },
  {
    id: 'obsidian-amazigh-runner-placemats-6-seats',
    name: 'L’Ensemble Chemin de Table & 6 Sets Amazighs',
    tagline: 'Table 6 places à galon amazigh continu en 8 coloris dont Orange, Beige & Marron',
    category: 'bistro',
    price: 6000,
    currency: 'DA',
    rating: 5.0,
    reviewCount: 16,
    image: '/src/assets/images/amazigh_6seats_clean_black_1796397788604.jpg',
    galleryImages: [
      '/src/assets/images/amazigh_6seats_clean_black_1796397788604.jpg',
      '/src/assets/images/amazigh_6seats_clean_green_1796397789112.jpg',
      '/src/assets/images/amazigh_6seats_red_1796397423769.jpg',
      '/src/assets/images/amazigh_6seats_clean_cream_1796397788457.jpg',
      '/src/assets/images/runner_6seats_amazigh_navy_1796463464394.jpg',
      '/src/assets/images/runner_6seats_amazigh_orange_1796463914952.jpg'
    ],
    fabric: 'Gabardine Épaisse Mélangée Brossée',
    weight: '340 g/m²',
    strapType: 'Chemin + 6 Sets',
    pocketConfig: 'Table 6 places · Chemin 40 × 240 cm + six sets 32 × 45 cm',
    colors: [
      { name: 'Noir Obsidienne', hex: '#18181B' },
      { name: 'Vert Émeraude', hex: '#065F46' },
      { name: 'Rouge Carmin', hex: '#B91C1C' },
      { name: 'Blanc Cassé', hex: '#F3EFE6' },
      { name: 'Bleu Marine', hex: '#1E3A5F' },
      { name: 'Orange Terracotta', hex: '#C2410C' },
      { name: 'Beige Sable', hex: '#D6C3A5' },
      { name: 'Marron Chocolat', hex: '#5C2A1E' }
    ],
    description: 'Conçu pour les grandes tables de 6 convives : un chemin de table central grand format et six sets de table rectangulaires assortis, finis par notre bordure brodée amazighe continue sur les quatre côtés. Disponibles en 8 teintes dont Orange Terracotta, Beige Sable et Marron Chocolat.',
    features: [
      'Comprend 1 chemin de table grand format (40 × 240 cm) et 6 sets rectangulaires',
      'Fin galon géométrique amazigh multicolore cousu sur tout le pourtour',
      'Gabardine épaisse protégeant votre table de la chaleur et des éclaboussures',
      'Huit coloris d’atelier dont Orange Terracotta, Beige Sable et Marron Chocolat'
    ],
    inStock: true,
    isNew: true
  }
];

export const CUSTOMER_REVIEWS: CustomerReview[] = [
  {
    id: 'rev-1',
    author: 'Chef Karim Mansouri',
    role: 'Chef Cuisinier, Table d’Hôtes Le Jasmin',
    location: 'Alger, Algérie',
    rating: 5,
    date: '14 octobre 2026',
    comment: 'Nous avons équipé notre cuisine avec les tabliers brodés Tafat Création. La gabardine épaisse résiste parfaitement à la chaleur des fourneaux et le galon tissé garde toute sa tenue.',
    apronPurchased: 'Le Tablier de Cuisine Brodé',
    verifiedPurchase: true
  },
  {
    id: 'rev-2',
    author: 'Yasmine Aït Ali',
    role: 'Architecte d’Intérieur',
    location: 'Tizi Ouzou, Algérie',
    rating: 5,
    date: '28 septembre 2026',
    comment: 'Les finitions et la robustesse de la gabardine épaisse sont remarquables au quotidien. Même après de nombreux lavages, les galons amazighs gardent tout leur éclat.',
    apronPurchased: 'Les Serviettes de Table Brodées',
    verifiedPurchase: true
  },
  {
    id: 'rev-3',
    author: 'Nadia Khelifi',
    role: 'Hôte de Maison d’Hôtes',
    location: 'Béjaïa, Algérie',
    rating: 5,
    date: '19 août 2026',
    comment: 'Notre grande table de six convives est métamorphosée. Le tombé du chemin de table et la précision de la bordure amazighe sur les six sets impressionnent chacun de nos invités.',
    apronPurchased: 'L’Ensemble Chemin de Table & 6 Sets Amazighs',
    verifiedPurchase: true
  }
];

export const FABRIC_DETAILS = [
  {
    id: 'linen-9oz',
    name: 'Lin Belge Lavé à la Pierre (9oz)',
    origin: 'Flandres, Belgique',
    durability: 'Élevée (Prélavé)',
    weightGsm: '280 g/m²',
    waterResist: 'Respirabilité optimale',
    bestFor: 'Cuisines chaudes, pâtisserie, poterie, cuisine maison, service café',
    description: 'Fibres de lin pur tissées selon un savoir-faire européen historique. Exceptionnellement respirant, absorbant et de plus en plus souple lavage après lavage.'
  },
  {
    id: 'canvas-14oz',
    name: 'Toile Cirée Épaisse (14oz)',
    origin: 'Atelier Textile Traditionnel',
    durability: 'Extrême (Usage Intensif)',
    weightGsm: '450 g/m²',
    waterResist: '100 % Déperlant eau & huile',
    bestFor: 'Menuiserie, forge, atelier mécanique, jardinage, grillades en plein air',
    description: 'Imprégnée de cire naturelle sans solvant. Les liquides perlent directement en surface et la patine s’embellit avec le temps.'
  },
  {
    id: 'denim-12oz',
    name: 'Denim Brut Japonais (12oz)',
    origin: 'Okayama, Japon',
    durability: 'Très Élevée',
    weightGsm: '340 g/m²',
    waterResist: 'Modérée',
    bestFor: 'Bars à café de spécialité, torréfactions, brasseries artisanales, bistrots',
    description: 'Denim selvedge tissé sur métier traditionnel et teint à l’indigo authentique. Se patine de manière unique au fil de vos gestes quotidiens.'
  }
];
