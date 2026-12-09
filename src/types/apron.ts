export type ApronCategory = 
  | 'all' 
  | 'culinary' 
  | 'barista' 
  | 'artisan' 
  | 'workshop' 
  | 'bistro' 
  | 'family';

export type CatalogFilter =
  | 'all'
  | 'cuisine'
  | 'table'
  | 'foudha'
  | 'amazigh';

export interface ApronProduct {
  id: string;
  name: string;
  tagline: string;
  category: ApronCategory;
  price: number;
  originalPrice?: number;
  currency?: 'DA' | '$';
  priceLabel?: string;
  rating: number;
  reviewCount: number;
  image: string;
  galleryImages: string[];
  fabric: string;
  weight: string;
  strapType: 'Dos Croisé' | 'Tour de Cou Réglable' | 'À Nouer à la Taille' | 'Nappe de Table' | 'Lot de 6' | 'Paire de 2' | 'Chemin + 4 Sets' | 'Chemin + 6 Sets' | 'Coffret 14 Pièces';
  pocketConfig: string;
  colors: { name: string; hex: string }[];
  description: string;
  features: string[];
  inStock: boolean;
  isBestseller?: boolean;
  isNew?: boolean;
}

export interface CustomApronConfig {
  style: 'bib' | 'crossback' | 'split-leg' | 'waist';
  fabric: 'linen-9oz' | 'canvas-14oz' | 'denim-12oz' | 'waterproof-10oz';
  color: { name: string; hex: string; bgClass: string };
  strapStyle: 'leather-tanned' | 'cotton-webbing' | 'denim-cross';
  hardware: 'antique-brass' | 'matte-black' | 'brushed-silver';
  pockets: ('chest-pen' | 'split-lap' | 'towel-loop' | 'scissor-holder')[];
  embroidery: {
    enabled: boolean;
    text: string;
    font: 'classic' | 'modern' | 'handwritten';
    threadColor: 'gold' | 'white' | 'cream' | 'black' | 'red';
    position: 'chest-center' | 'chest-left' | 'pocket-right';
  };
  size: 'S/M' | 'L/XL' | 'Custom Fit';
  quantity: number;
}

export interface CartItem {
  id: string;
  product: ApronProduct | null; // null if custom apron
  customConfig?: CustomApronConfig;
  selectedColor: { name: string; hex: string };
  selectedSize: string;
  strapOption?: string;
  embroideryText?: string;
  unitPrice: number;
  quantity: number;
}

export interface B2BInquiry {
  businessName: string;
  contactName: string;
  email: string;
  phone: string;
  industry: 'restaurant' | 'coffee-roaster' | 'pottery-studio' | 'salon-barber' | 'retail-craft';
  estimatedUnits: number;
  fabricPreference: string;
  logoUploadName?: string;
  message: string;
}

export interface CustomerReview {
  id: string;
  author: string;
  role: string;
  location: string;
  rating: number;
  date: string;
  comment: string;
  apronPurchased: string;
  verifiedPurchase: boolean;
}
