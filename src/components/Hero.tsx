import React, { useState, useEffect } from 'react';
import { ShieldCheck, Scissors, Layers, ArrowRight, Eye, ChevronLeft, ChevronRight } from 'lucide-react';
import { CatalogFilter } from '../types/apron';
import { WhatsAppIcon, WHATSAPP_DISPLAY_NUMBER, buildWhatsAppHref } from './WhatsAppIcon';

interface HeroProps {
  onExploreCatalog: (filter?: CatalogFilter) => void;
  onQuickViewProductId?: (productId: string) => void;
  onOpenCustomStudio?: () => void;
  onOpenAiAdvisor?: () => void;
}

interface ShowcaseItem {
  productId: string;
  src: string;
  alt: string;
  categoryLabel: string;
  title: string;
  subtitle: string;
}

const SHOWCASE_GALLERY: ShowcaseItem[] = [
  {
    productId: 'heritage-embroidered-apron',
    src: '/assets/aistudio/image_25fb885b.png',
    alt: 'Tablier de cuisine rouge carmin brodé et torchon assorti',
    categoryLabel: 'Tabliers de Cuisine',
    title: 'Le Tablier Brodé Carmin',
    subtitle: 'Gabardine 320 g/m² · Galon géométrique tissé & poche centrale'
  },
  {
    productId: 'obsidian-amazigh-runner-placemats-6-seats',
    src: '/src/assets/images/amazigh_6seats_red_1796397423769.jpg',
    alt: 'Ensemble chemin de table et 6 sets rouge carmin à galon amazigh sur table en chêne',
    categoryLabel: 'Table 6 Places · Amazigh',
    title: 'Chemin & 6 Sets Amazighs',
    subtitle: 'Fin galon amazigh sur les 4 côtés · Chemin 40 × 240 cm'
  },
  {
    productId: 'heritage-runner-placemats-6-seats',
    src: '/src/assets/images/foudha_6seats_wide_green_1796396301847.jpg',
    alt: 'Ensemble chemin de table et 6 sets Foudha à bordure vert émeraude',
    categoryLabel: 'Table 6 Places · Foudha',
    title: 'Chemin & 6 Sets Foudha',
    subtitle: 'Tissage rayé rouge et or · Bordure gabardine Vert Émeraude'
  },
  {
    productId: 'heritage-embroidered-tablecloth',
    src: '/src/assets/images/black_tablecloth_amazigh_exact_1796377728543.jpg',
    alt: 'Nappe de table noir obsidienne avec fin galon tissé amazigh',
    categoryLabel: 'Nappes d’Atelier',
    title: 'La Nappe Brodée Obsidienne',
    subtitle: 'Grand format 150 × 240 cm · Fin galon amazigh continu'
  },
  {
    productId: 'heritage-embroidered-towels',
    src: '/src/assets/images/black_oak_amazigh_napkins_1796380568083.jpg',
    alt: 'Lot de 6 serviettes de table carrées noires avec bordure amazighe',
    categoryLabel: 'Serviettes · Lot de 6',
    title: 'Serviettes Carrées Amazighes',
    subtitle: '45 × 45 cm · Pure gabardine absorbante 420 g/m²'
  },
  {
    productId: 'heritage-runner-placemats',
    src: '/src/assets/images/striped_kabyle_runner_placemats_1795278758220.jpg',
    alt: 'Chemin de table et 4 sets coordonnés en tissage rayé Foudha à bordure noire',
    categoryLabel: 'Table 4 Places · Foudha',
    title: 'Chemin & 4 Sets Foudha',
    subtitle: 'Rayures traditionnelles · Doublure gabardine protectrice'
  },
  {
    productId: 'heritage-embroidered-oven-mitts',
    src: '/src/assets/images/foudha_black_potholders_1796236377417.jpg',
    alt: 'Paire de maniques carrées matelassées en tissu Foudha à biais noir',
    categoryLabel: 'Accessoires Cuisine',
    title: 'Maniques Matelassées Foudha',
    subtitle: 'Protection 240 °C · Double épaisseur 480 g/m²'
  }
];

export const Hero: React.FC<HeroProps> = ({
  onExploreCatalog,
  onQuickViewProductId
}) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const currentItem = SHOWCASE_GALLERY[activeIndex];

  useEffect(() => {
    if (isPaused) return;
    if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % SHOWCASE_GALLERY.length);
    }, 4500);
    return () => clearInterval(timer);
  }, [isPaused]);

  const handlePrev = () => setActiveIndex((prev) => (prev - 1 + SHOWCASE_GALLERY.length) % SHOWCASE_GALLERY.length);
  const handleNext = () => setActiveIndex((prev) => (prev + 1) % SHOWCASE_GALLERY.length);

  return (
    <section className="relative overflow-hidden bg-[#F7F4EC] dark:bg-stone-950 border-b border-stone-200 dark:border-stone-800 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-16">
        
        {/* Split Column Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-10 items-center">
          
          {/* Left Column: Brand Proposition */}
          <div className="lg:col-span-6 space-y-6">
            
            {/* Clean unboxed metadata kicker */}
            <div className="flex flex-wrap items-center gap-2 text-xs font-semibold tracking-wider text-[#143321] dark:text-amber-400 uppercase">
              <span>Tissage Foudha &amp; Gabardine Épaisse</span>
              <span aria-hidden="true" className="text-[#A67C32]">·</span>
              <span>Galon Amazigh</span>
            </div>

            {/* Display Headline */}
            <h1 className="font-serif-display text-4xl sm:text-5xl lg:text-[3.35rem] font-extrabold text-stone-950 dark:text-stone-50 leading-[1.12] tracking-tight text-balance">
              L’Élégance Artisanale,{' '}
              <span className="italic font-normal text-[#143321] dark:text-amber-400">
                De la Cuisine à Votre Table.
              </span>
            </h1>

            {/* Body Copy */}
            <p className="text-stone-700 dark:text-stone-300 text-base sm:text-lg leading-relaxed max-w-xl">
              Chez <strong className="font-semibold text-stone-950 dark:text-stone-100">Tafat Création</strong>, chaque tablier brodé, manique matelassée, nappe, serviette et ensemble chemin de table &amp; sets (4 ou 6 places) est confectionné en gabardine épaisse et tissage Foudha orné de galons amazighs.
            </p>

            {/* Primary CTA & Direct Collection Link */}
            <div className="flex flex-wrap items-center gap-4 pt-1">
              <button
                type="button"
                onClick={() => onExploreCatalog('all')}
                className="px-6 py-3 bg-[#143321] hover:bg-[#1c452d] dark:bg-amber-700 dark:hover:bg-amber-600 text-stone-50 text-sm font-semibold rounded-lg transition-colors inline-flex items-center gap-2.5 shadow-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-[#A67C32]"
              >
                <span>Découvrir la Collection</span>
                <ArrowRight className="w-4 h-4 shrink-0" />
              </button>

              <a
                href={buildWhatsAppHref()}
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-3 text-sm font-semibold text-[#143321] dark:text-emerald-300 bg-white dark:bg-stone-900 border border-[#143321]/25 dark:border-emerald-700/50 hover:border-[#25D366] hover:bg-emerald-50/70 dark:hover:bg-emerald-950/40 rounded-lg transition-colors inline-flex items-center gap-2 shadow-2xs focus:outline-none focus-visible:ring-2 focus-visible:ring-[#25D366]"
              >
                <WhatsAppIcon className="w-4 h-4 text-[#16A34A] dark:text-[#25D366] shrink-0" />
                <span>
                  WhatsApp <span className="font-mono tabular-nums">{WHATSAPP_DISPLAY_NUMBER}</span>
                </span>
              </a>
            </div>

            {/* Sub-Headline Craftsmanship Indicators */}
            <div className="pt-6 border-t border-stone-200/90 dark:border-stone-800/80 grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs text-stone-700 dark:text-stone-400">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-[#A67C32] dark:text-amber-400 shrink-0" />
                <span>Coutures Renforcées</span>
              </div>
              <div className="flex items-center gap-2">
                <Scissors className="w-4 h-4 text-[#A67C32] dark:text-amber-400 shrink-0" />
                <span>Galons Tissés Amazighs</span>
              </div>
              <div className="flex items-center gap-2">
                <Layers className="w-4 h-4 text-[#A67C32] dark:text-amber-400 shrink-0" />
                <span>Formats 4 &amp; 6 Convives</span>
              </div>
            </div>

          </div>

          {/* Right Column: Featured 7-Piece Collection Display */}
          <div className="lg:col-span-6 relative">
            <div
              className="relative rounded-2xl overflow-hidden shadow-xl border border-stone-300/70 dark:border-stone-800 bg-white dark:bg-stone-950 group"
              onMouseEnter={() => setIsPaused(true)}
              onMouseLeave={() => setIsPaused(false)}
            >
              {/* Main Showcase Frame */}
              <div className="relative aspect-[4/3] bg-stone-100 dark:bg-stone-900 overflow-hidden">
                <img
                  src={currentItem.src}
                  alt={currentItem.alt}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-700"
                />

                {/* Quick View Link on Showcase */}
                {onQuickViewProductId && (
                  <button
                    type="button"
                    onClick={() => onQuickViewProductId(currentItem.productId)}
                    aria-label={`Aperçu rapide : ${currentItem.title}`}
                    className="absolute top-3 right-3 z-10 px-3 py-1.5 rounded-lg bg-stone-950/75 hover:bg-stone-950 text-stone-100 text-xs font-medium backdrop-blur-xs transition-colors flex items-center gap-1.5 shadow-sm"
                  >
                    <Eye className="w-3.5 h-3.5 text-[#E3C582]" />
                    <span>Voir l’article</span>
                  </button>
                )}

                {/* Previous / Next Controls */}
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Article précédent"
                  className="absolute left-3 top-1/2 -translate-y-1/2 z-10 w-9 h-9 rounded-full bg-stone-950/60 hover:bg-stone-950/85 text-stone-100 flex items-center justify-center backdrop-blur-xs transition-colors"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Article suivant"
                  className="absolute right-3 top-1/2 -translate-y-1/2 z-10 w-9 h-9 rounded-full bg-stone-950/60 hover:bg-stone-950/85 text-stone-100 flex items-center justify-center backdrop-blur-xs transition-colors"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>

                {/* Bottom Caption Scrim */}
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-stone-950/85 via-stone-950/45 to-transparent flex items-end justify-between p-5 pt-12 pointer-events-none gap-4">
                  <div className="text-stone-100 space-y-0.5 min-w-0">
                    <div className="text-[11px] font-semibold uppercase tracking-wider text-[#E3C582]">
                      {currentItem.categoryLabel}
                    </div>
                    <h3 className="font-serif-display text-lg sm:text-xl font-bold truncate">
                      {currentItem.title}
                    </h3>
                    <p className="text-xs text-stone-300 truncate">
                      {currentItem.subtitle}
                    </p>
                  </div>
                  <span className="font-mono tabular-nums text-xs font-semibold text-stone-200 bg-stone-950/65 px-2.5 py-1 rounded-md shrink-0">
                    {activeIndex + 1} / {SHOWCASE_GALLERY.length}
                  </span>
                </div>
              </div>

              {/* 7-Piece Interactive Thumbnail Strip */}
              <div className="grid grid-cols-4 sm:grid-cols-7 gap-1.5 p-2.5 bg-white dark:bg-stone-950 border-t border-stone-200 dark:border-stone-800">
                {SHOWCASE_GALLERY.map((item, idx) => (
                  <button
                    key={`${item.src}-${idx}`}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    aria-label={`Voir ${item.title}`}
                    aria-pressed={activeIndex === idx}
                    className={`relative aspect-[4/3] rounded-lg overflow-hidden border transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#143321] ${
                      activeIndex === idx
                        ? 'border-[#143321] dark:border-amber-400 ring-2 ring-[#A67C32]/60 dark:ring-amber-400/40 opacity-100 scale-[1.03]'
                        : 'border-stone-200 dark:border-stone-800 opacity-65 hover:opacity-100'
                    }`}
                  >
                    <img
                      src={item.src}
                      alt={item.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            </div>

            {/* Subtle background backdrop accent */}
            <div className="absolute -bottom-4 -right-4 w-72 h-72 bg-[#143321]/10 dark:bg-amber-950/20 rounded-full blur-3xl -z-10 pointer-events-none" />
          </div>

        </div>

      </div>
    </section>
  );
};
