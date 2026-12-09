import React, { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { WhatsAppIcon, WHATSAPP_DISPLAY_NUMBER, buildWhatsAppHref } from './WhatsAppIcon';

interface PackSlide {
  id: string;
  label: string;
  title: string;
  spec: string;
  retailPrice?: number;
  image: string;
}

const KITCHEN_OVERVIEW_IMAGE = '/src/assets/images/obsidian_pack_kitchen_narrow_hem_1795283262249.jpg';

const OBSIDIAN_PACK_PIECES: PackSlide[] = [
  {
    id: 'obsidian-striped-runner',
    label: '01',
    title: 'Chemin de Table Foudha Rayé & 4 Sets (Bordure Noire)',
    spec: 'Chemin 40 × 200 cm + quatre sets 32 × 45 cm · Bordure gabardine noire',
    retailPrice: 84,
    image: '/assets/aistudio/image_0c967822.png'
  },
  {
    id: 'obsidian-amazigh-runner',
    label: '02',
    title: 'Chemin de Table & 4 Sets Contour Amazigh Obsidienne',
    spec: 'Chemin 40 × 200 cm + quatre sets 32 × 45 cm · Galon fin sur 4 côtés',
    retailPrice: 88,
    image: '/assets/aistudio/image_00dfa712.png'
  },
  {
    id: 'obsidian-oven-mitts',
    label: '03',
    title: 'Maniques Matelassées Broderie Obsidienne (Paire de 2)',
    spec: 'Gabardine matelassée isolante 480 g/m² · Protection jusqu’à 240 °C',
    retailPrice: 38,
    image: '/assets/aistudio/image_4a984d19.png'
  },
  {
    id: 'obsidian-kitchen-towels',
    label: '04',
    title: 'Serviettes & Torchons Brodés Obsidienne (Lot de 6)',
    spec: 'Pure gabardine absorbante 420 g/m² · Format 45 × 70 cm',
    retailPrice: 48,
    image: '/assets/aistudio/image_9f582d9d.png'
  },
  {
    id: 'obsidian-kitchen-apron',
    label: '05',
    title: 'Tablier de Cuisine Brodé Obsidienne',
    spec: 'Gabardine sergée brossée 320 g/m² · Poche et ourlet brodés',
    retailPrice: 89,
    image: '/assets/aistudio/image_738ec42e.png'
  },
  {
    id: 'obsidian-tablecloth',
    label: '06',
    title: 'Nappe de Salle à Manger Brodée Obsidienne',
    spec: 'Grand format 150 × 240 cm · Bordure tissée à onglets fins',
    retailPrice: 118,
    image: '/assets/aistudio/image_f422b015.png'
  }
];

const GALLERY_SLIDES: PackSlide[] = [
  {
    id: 'obsidian-all-six-kitchen',
    label: 'Pack 6',
    title: 'Les 6 Pièces Obsidienne Mises en Scène en Cuisine',
    spec: 'Ensemble complet assorti Noir Obsidienne sur l’îlot central et la table de réception',
    image: KITCHEN_OVERVIEW_IMAGE
  },
  ...OBSIDIAN_PACK_PIECES
];

const INDIVIDUAL_TOTAL = OBSIDIAN_PACK_PIECES.reduce(
  (sum, piece) => sum + (piece.retailPrice || 0),
  0
);
const PACK_PRICE = 395;
const PACK_SAVINGS = INDIVIDUAL_TOTAL - PACK_PRICE;

export const ObsidianPackSection: React.FC = () => {
  const [activeSlideIndex, setActiveSlideIndex] = useState(0);
  const [selectedSize, setSelectedSize] = useState<'S/M' | 'L/XL'>('S/M');

  const activeSlide = GALLERY_SLIDES[activeSlideIndex];

  return (
    <section
      id="obsidian-pack"
      className="py-14 lg:py-20 bg-stone-50 dark:bg-stone-900 border-t border-stone-200 dark:border-stone-800 transition-colors"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4 border-b border-stone-200 dark:border-stone-800 pb-6">
          <div className="space-y-1.5 max-w-2xl">
            <div className="text-xs font-semibold text-amber-900 dark:text-amber-400 uppercase tracking-widest">
              Collection Cuisine & Table Obsidienne
            </div>
            <h2 className="font-serif-display text-3xl sm:text-4xl font-bold text-stone-950 dark:text-stone-100 text-balance">
              Le Pack Complet Cuisine 6 Pièces Noir Obsidienne
            </h2>
          </div>

          <div className="flex items-center gap-2 text-xs font-medium text-stone-600 dark:text-stone-400 whitespace-nowrap shrink-0">
            <span>6 Pièces Coordonnées</span>
            <span aria-hidden="true">·</span>
            <span>Tissage Noir Obsidienne</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono tabular-nums font-semibold text-amber-900 dark:text-amber-400">
              Économisez {PACK_SAVINGS}$
            </span>
          </div>
        </div>

        {/* Main 2-Column Pack Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left 7 Columns: Full-Kitchen 6-Product Scene + 7-Tile Strip (Kitchen + 6 Items) */}
          <div className="lg:col-span-7 space-y-4">
            <div className="relative aspect-[4/3] bg-white dark:bg-stone-950 rounded-xl overflow-hidden border border-stone-200 dark:border-stone-800 shadow-sm">
              <img
                src={activeSlide.image}
                alt={activeSlide.title}
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />

              {/* Bottom Caption Scrim */}
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-stone-950/85 via-stone-950/45 to-transparent p-5 sm:p-6 flex items-end justify-between gap-4">
                <div className="space-y-0.5 text-stone-100">
                  <div className="text-[11px] font-mono tabular-nums text-amber-300 uppercase tracking-wider">
                    {activeSlideIndex === 0
                      ? `Vue Complète en Cuisine · Les 6 Créations (${OBSIDIAN_PACK_PIECES.length} Pièces)`
                      : `Pièce ${activeSlide.label} sur 06 · Valeur à l'unité $${activeSlide.retailPrice}`}
                  </div>
                  <h3 className="font-serif-display text-lg sm:text-xl font-bold text-white">
                    {activeSlide.title}
                  </h3>
                  <p className="text-xs text-stone-200">{activeSlide.spec}</p>
                </div>
              </div>

              {/* Prev / Next Arrows */}
              <button
                type="button"
                onClick={() =>
                  setActiveSlideIndex(
                    (prev) => (prev - 1 + GALLERY_SLIDES.length) % GALLERY_SLIDES.length
                  )
                }
                aria-label="Vue précédente du pack"
                className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-stone-950/65 hover:bg-stone-950/90 text-white flex items-center justify-center transition-colors"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={() => setActiveSlideIndex((prev) => (prev + 1) % GALLERY_SLIDES.length)}
                aria-label="Vue suivante du pack"
                className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-stone-950/65 hover:bg-stone-950/90 text-white flex items-center justify-center transition-colors"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>

            {/* Kitchen Scene + 6 Pieces Thumbnail Strip */}
            <div className="grid grid-cols-4 sm:grid-cols-7 gap-2">
              {GALLERY_SLIDES.map((slide, idx) => {
                const isActive = idx === activeSlideIndex;
                return (
                  <button
                    key={slide.id}
                    type="button"
                    onClick={() => setActiveSlideIndex(idx)}
                    aria-label={`Voir ${slide.title}`}
                    aria-pressed={isActive}
                    className={`group relative rounded-lg overflow-hidden border transition-all text-left bg-white dark:bg-stone-950 ${
                      isActive
                        ? 'border-amber-800 dark:border-amber-400 ring-2 ring-amber-800/35 dark:ring-amber-400/35'
                        : 'border-stone-200 dark:border-stone-800 opacity-80 hover:opacity-100'
                    }`}
                  >
                    <div className="aspect-[4/3] overflow-hidden">
                      <img
                        src={slide.image}
                        alt={slide.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                    <div className="px-1.5 py-1 flex items-center justify-between text-[10px]">
                      <span className="font-mono tabular-nums font-semibold text-stone-700 dark:text-stone-300">
                        {slide.label}
                      </span>
                      <span className="font-mono tabular-nums text-stone-500 dark:text-stone-400">
                        {slide.retailPrice ? `$${slide.retailPrice}` : 'Pack'}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right 5 Columns: Contiguous Purchase Module */}
          <div className="lg:col-span-5 bg-white dark:bg-stone-950 rounded-xl border border-stone-200 dark:border-stone-800 p-6 sm:p-7 shadow-sm space-y-6">
            <div className="space-y-1">
              <div className="text-xs font-semibold uppercase tracking-widest text-amber-900 dark:text-amber-400">
                Coffret Obsidienne 6 Produits
              </div>
              <h3 className="font-serif-display text-2xl font-bold text-stone-950 dark:text-stone-100">
                Six Pièces Assorties Cuisine & Table
              </h3>
              <p className="text-xs text-stone-600 dark:text-stone-400 leading-relaxed">
                Pensé pour habiller toute votre cuisine et votre table à manger en gabardine Noir Obsidienne ornée de fins galons tissés amazighs.
              </p>
            </div>

            {/* Return to Full Kitchen Scene Quick Link */}
            {activeSlideIndex !== 0 && (
              <button
                type="button"
                onClick={() => setActiveSlideIndex(0)}
                className="w-full py-2 px-3 rounded-lg bg-stone-100 dark:bg-stone-900 hover:bg-stone-200/70 dark:hover:bg-stone-800 text-xs font-semibold text-stone-800 dark:text-stone-200 transition-colors text-left flex items-center justify-between"
              >
                <span>Afficher les 6 pièces réunies en cuisine</span>
                <span className="font-mono text-[11px] text-amber-900 dark:text-amber-400">Vue d'ensemble</span>
              </button>
            )}

            {/* Itemized 6-Piece Checklist */}
            <div className="divide-y divide-stone-200/80 dark:divide-stone-800 border-t border-b border-stone-200 dark:border-stone-800">
              {OBSIDIAN_PACK_PIECES.map((piece, idx) => {
                const slideIdx = idx + 1;
                const isActive = slideIdx === activeSlideIndex;
                return (
                  <button
                    key={piece.id}
                    type="button"
                    onClick={() => setActiveSlideIndex(slideIdx)}
                    className={`w-full py-2.5 px-2 -mx-2 rounded-lg flex items-center justify-between gap-3 text-left transition-colors ${
                      isActive
                        ? 'bg-amber-50/80 dark:bg-amber-950/30'
                        : 'hover:bg-stone-50 dark:hover:bg-stone-900/60'
                    }`}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <img
                        src={piece.image}
                        alt={piece.title}
                        className="w-10 h-8 rounded object-cover shrink-0 border border-stone-200 dark:border-stone-700"
                        referrerPolicy="no-referrer"
                      />
                      <div className="min-w-0">
                        <div className="text-xs font-semibold text-stone-900 dark:text-stone-100 truncate">
                          {piece.label}. {piece.title}
                        </div>
                        <div className="text-[11px] text-stone-500 dark:text-stone-400 truncate">
                          {piece.spec}
                        </div>
                      </div>
                    </div>
                    <span className="font-mono tabular-nums text-xs text-stone-500 dark:text-stone-400 line-through shrink-0">
                      ${piece.retailPrice}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Apron Size Selector */}
            <div className="flex items-center justify-between gap-4">
              <span className="text-xs font-semibold text-stone-700 dark:text-stone-300">
                Taille du tablier incluse :
              </span>
              <div className="flex items-center gap-1.5 p-1 bg-stone-100 dark:bg-stone-900 rounded-lg">
                {(['S/M', 'L/XL'] as const).map((size) => (
                  <button
                    key={size}
                    type="button"
                    onClick={() => setSelectedSize(size)}
                    className={`px-3 py-1 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 ${
                      selectedSize === size
                        ? 'bg-white dark:bg-stone-800 text-stone-950 dark:text-stone-100 shadow-xs'
                        : 'text-stone-600 dark:text-stone-400 hover:text-stone-900 dark:hover:text-stone-100'
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Pricing Summary */}
            <div className="space-y-1.5 text-xs">
              <div className="flex items-center justify-between text-stone-500 dark:text-stone-400">
                <span>Valeur cumulée à l'unité (6 produits)</span>
                <span className="font-mono tabular-nums line-through">${INDIVIDUAL_TOTAL}</span>
              </div>
              <div className="flex items-center justify-between text-emerald-700 dark:text-emerald-400 font-semibold">
                <span>Économie Coffret Complet</span>
                <span className="font-mono tabular-nums">-${PACK_SAVINGS}</span>
              </div>
              <div className="flex items-baseline justify-between pt-2 border-t border-stone-200 dark:border-stone-800">
                <span className="text-sm font-bold text-stone-950 dark:text-stone-100">
                  Total Pack Obsidienne 6 Pièces
                </span>
                <span className="font-mono tabular-nums text-2xl font-bold text-amber-900 dark:text-amber-400">
                  ${PACK_PRICE}
                </span>
              </div>
            </div>

            {/* Direct WhatsApp Pack CTA */}
            <a
              href={buildWhatsAppHref(
                `Bonjour Tafat Création, je souhaite commander le Coffret Complet Cuisine 6 Pièces Noir Obsidienne (taille tablier ${selectedSize}).`
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-3.5 px-4 text-xs font-bold uppercase tracking-wider rounded-xl transition-all flex items-center justify-center gap-2 shadow-sm whitespace-nowrap bg-[#143321] hover:bg-[#1c452d] dark:bg-emerald-700 dark:hover:bg-emerald-600 text-stone-100"
            >
              <WhatsAppIcon className="w-4 h-4 text-[#25D366] dark:text-white shrink-0" />
              <span>Commander sur WhatsApp · {WHATSAPP_DISPLAY_NUMBER}</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
