import React, { useState } from 'react';
import { PRODUCTS } from '../data/products';
import { ApronProduct, CatalogFilter } from '../types/apron';
import { Eye, Star, SlidersHorizontal, ChevronLeft, ChevronRight } from 'lucide-react';

interface ShopCatalogProps {
  catalogFilter: CatalogFilter;
  setCatalogFilter: (filter: CatalogFilter) => void;
  onQuickView: (product: ApronProduct) => void;
  onOpenCustomStudio: () => void;
  searchQuery: string;
}

const matchesCatalogFilter = (productId: string, filter: CatalogFilter): boolean => {
  if (filter === 'all') return true;
  if (filter === 'cuisine') {
    return (
      productId === 'heritage-embroidered-apron' ||
      productId === 'heritage-embroidered-oven-mitts'
    );
  }
  if (filter === 'table') {
    return (
      productId === 'heritage-embroidered-tablecloth' ||
      productId === 'heritage-embroidered-towels' ||
      productId === 'heritage-runner-placemats' ||
      productId === 'obsidian-amazigh-runner-placemats' ||
      productId === 'heritage-runner-placemats-6-seats' ||
      productId === 'obsidian-amazigh-runner-placemats-6-seats'
    );
  }
  if (filter === 'foudha') {
    return (
      productId === 'heritage-embroidered-oven-mitts' ||
      productId === 'heritage-runner-placemats' ||
      productId === 'heritage-runner-placemats-6-seats'
    );
  }
  if (filter === 'amazigh') {
    return (
      productId === 'heritage-embroidered-apron' ||
      productId === 'heritage-embroidered-tablecloth' ||
      productId === 'heritage-embroidered-towels' ||
      productId === 'obsidian-amazigh-runner-placemats' ||
      productId === 'obsidian-amazigh-runner-placemats-6-seats'
    );
  }
  return true;
};

export const ShopCatalog: React.FC<ShopCatalogProps> = ({
  catalogFilter,
  setCatalogFilter,
  onQuickView,
  onOpenCustomStudio,
  searchQuery
}) => {
  const [sortBy, setSortBy] = useState<'featured' | 'price-asc' | 'price-desc' | 'rating'>('featured');
  const [slideIndices, setSlideIndices] = useState<Record<string, number>>({});

  const isMultiDisplayProduct = (productId: string) =>
    productId === 'heritage-embroidered-apron' ||
    productId === 'heritage-embroidered-tablecloth' ||
    productId === 'heritage-embroidered-towels' ||
    productId === 'heritage-embroidered-oven-mitts' ||
    productId === 'heritage-runner-placemats' ||
    productId === 'obsidian-amazigh-runner-placemats' ||
    productId === 'heritage-runner-placemats-6-seats' ||
    productId === 'obsidian-amazigh-runner-placemats-6-seats';

  const getSlideIndex = (productId: string) => slideIndices[productId] || 0;

  const setSlideIndex = (productId: string, nextIndex: number) => {
    setSlideIndices((prev) => ({ ...prev, [productId]: nextIndex }));
  };

  const categories: { id: CatalogFilter; label: string }[] = [
    { id: 'all', label: 'Tous les Modèles' },
    { id: 'table', label: 'Linge de Table' },
    { id: 'cuisine', label: 'Tabliers & Cuisine' },
    { id: 'foudha', label: 'Tissage Foudha' },
    { id: 'amazigh', label: 'Galon Amazigh' }
  ];

  // Filter products
  const filteredProducts = PRODUCTS.filter((product) => {
    const matchesCategory = matchesCatalogFilter(product.id, catalogFilter);
    const matchesSearch = 
      !searchQuery ||
      product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.fabric.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  // Sort products
  const sortedProducts = [...filteredProducts].sort((a, b) => {
    if (sortBy === 'price-asc') return a.price - b.price;
    if (sortBy === 'price-desc') return b.price - a.price;
    if (sortBy === 'rating') return b.rating - a.rating;
    return 0; // featured
  });

  return (
    <section id="catalog" className="py-12 lg:py-16 bg-stone-50 dark:bg-stone-900 transition-colors scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4 border-b border-stone-200 dark:border-stone-800 pb-6">
          <div>
            <div className="text-xs font-semibold text-amber-900 dark:text-amber-400 uppercase tracking-widest mb-1">
              Collection Cousue Main de l'Atelier
            </div>
            <h2 className="font-serif-display text-3xl sm:text-4xl font-bold text-stone-950 dark:text-stone-100">
              Linge de Table & Tabliers d'Artisan
            </h2>
          </div>

          {/* Sort Selector */}
          <div className="flex items-center gap-2 text-xs font-medium text-stone-600 dark:text-stone-300">
            <SlidersHorizontal className="w-4 h-4 text-amber-800 dark:text-amber-400" />
            <span>Trier par :</span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              className="bg-stone-100 dark:bg-stone-800 border border-stone-300 dark:border-stone-700 text-stone-900 dark:text-stone-100 rounded-md px-2.5 py-1.5 focus:outline-none focus:ring-1 focus:ring-amber-800"
            >
              <option value="featured">Sélection de l'Atelier</option>
              <option value="price-asc">Prix : Croissant</option>
              <option value="price-desc">Prix : Décroissant</option>
              <option value="rating">Mieux Notés</option>
            </select>
          </div>
        </div>

        {/* Interactive Category Segmented Controls (Functional Buttons) */}
        <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-8 no-scrollbar scroll-smooth">
          {categories.map((cat) => {
            const count = PRODUCTS.filter((p) => matchesCatalogFilter(p.id, cat.id)).length;
            const active = catalogFilter === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setCatalogFilter(cat.id)}
                className={`px-4 py-2 text-xs font-semibold rounded-lg transition-all whitespace-nowrap shrink-0 border flex items-center gap-1.5 ${
                  active
                    ? 'bg-[#143321] dark:bg-amber-700 text-stone-50 border-[#143321] dark:border-amber-700 shadow-sm'
                    : 'bg-stone-100 dark:bg-stone-800 text-stone-700 dark:text-stone-300 border-stone-300/80 dark:border-stone-700 hover:bg-stone-200 dark:hover:bg-stone-750'
                }`}
              >
                <span>{cat.label}</span>
                <span className={`font-mono tabular-nums text-[11px] ${active ? 'text-[#E3C582] dark:text-amber-200' : 'text-stone-400'}`}>
                  ({count})
                </span>
              </button>
            );
          })}
        </div>

        {/* Search status notice if active */}
        {searchQuery && (
          <div className="mb-6 text-sm text-stone-600 dark:text-stone-400 flex items-center justify-between">
            <span>
              Résultats pour « <strong className="text-stone-900 dark:text-stone-100">{searchQuery}</strong> » ({sortedProducts.length} trouvé{sortedProducts.length > 1 ? 's' : ''})
            </span>
          </div>
        )}

        {/* Product Grid */}
        {sortedProducts.length === 0 ? (
          <div className="text-center py-16 bg-stone-100 dark:bg-stone-850 rounded-2xl border border-stone-200 dark:border-stone-800 space-y-4">
            <p className="text-stone-600 dark:text-stone-400 text-base">
              Aucune pièce prête à porter ne correspond à votre recherche.
            </p>
            <button
              onClick={onOpenCustomStudio}
              className="px-5 py-2.5 bg-amber-900 text-stone-100 text-xs font-semibold rounded-lg hover:bg-amber-800 transition-colors"
            >
              Créer un Tablier Sur-Mesure dans l'Atelier
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {sortedProducts.map((product) => (
              <div
                key={product.id}
                className="group flex flex-col bg-white dark:bg-stone-950 rounded-xl border border-stone-200 dark:border-stone-800/80 overflow-hidden shadow-sm hover:shadow-md transition-all duration-300"
              >
                {/* Product Image Container */}
                {isMultiDisplayProduct(product.id) ? (
                  <div>
                    <div className="relative aspect-[4/3] bg-stone-100 dark:bg-stone-900 overflow-hidden">
                      {(() => {
                        const activeIdx = getSlideIndex(product.id);
                        const displayImgIdx = activeIdx < product.galleryImages.length ? activeIdx : 0;
                        const isPortraitSlide =
                          product.id === 'heritage-embroidered-apron' &&
                          displayImgIdx >= 1 &&
                          displayImgIdx <= 3;
                        return (
                          <img
                            src={product.galleryImages[displayImgIdx] || product.image}
                            alt={`${product.name} — ${product.colors[activeIdx]?.name || ''}`}
                            referrerPolicy="no-referrer"
                            className={`w-full h-full transition-transform duration-500 ${
                              isPortraitSlide
                                ? 'object-contain py-1.5'
                                : 'object-cover group-hover:scale-105'
                            }`}
                          />
                        );
                      })()}

                      {product.isBestseller && (
                        <div className="absolute top-3 left-3 bg-stone-900/90 text-stone-100 text-[10px] font-semibold tracking-wider uppercase px-2.5 py-1 rounded">
                          Coup de Cœur
                        </div>
                      )}
                      {product.isNew && (
                        <div className="absolute top-3 left-3 bg-amber-900/90 text-amber-100 text-[10px] font-semibold tracking-wider uppercase px-2.5 py-1 rounded">
                          Nouveauté
                        </div>
                      )}

                      {/* Quick View corner action */}
                      <button
                        type="button"
                        onClick={() => onQuickView(product)}
                        aria-label={`Aperçu rapide de ${product.name}`}
                        className="absolute top-3 right-3 px-2.5 py-1 bg-stone-900/85 hover:bg-stone-950 text-stone-100 text-[11px] font-semibold rounded backdrop-blur-xs transition-opacity opacity-0 group-hover:opacity-100 flex items-center gap-1 shadow-md"
                      >
                        <Eye className="w-3 h-3" />
                        <span>Aperçu Rapide</span>
                      </button>

                      {/* Prev / Next arrows */}
                      <button
                        type="button"
                        onClick={() => {
                          const current = getSlideIndex(product.id);
                          const baseCurrent = current < product.galleryImages.length ? current : 0;
                          setSlideIndex(
                            product.id,
                            (baseCurrent - 1 + product.galleryImages.length) % product.galleryImages.length
                          );
                        }}
                        aria-label="Coloris précédent"
                        className="absolute left-2 top-1/2 -translate-y-1/2 w-7 h-7 rounded-full bg-stone-950/60 hover:bg-stone-950/85 text-white flex items-center justify-center transition-colors"
                      >
                        <ChevronLeft className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          const current = getSlideIndex(product.id);
                          const baseCurrent = current < product.galleryImages.length ? current : 0;
                          setSlideIndex(product.id, (baseCurrent + 1) % product.galleryImages.length);
                        }}
                        aria-label="Coloris suivant"
                        className="absolute right-2 top-1/2 -translate-y-1/2 w-7 h-7 rounded-full bg-stone-950/60 hover:bg-stone-950/85 text-white flex items-center justify-center transition-colors"
                      >
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    </div>

                    {/* Multi-Colorway Image Display Strip */}
                    <div
                      className={`grid gap-1.5 p-2 bg-stone-50 dark:bg-stone-900 border-t border-b border-stone-200 dark:border-stone-800 ${
                        product.galleryImages.length === 2
                          ? 'grid-cols-2'
                          : product.galleryImages.length === 3
                            ? 'grid-cols-3'
                            : product.galleryImages.length === 4
                              ? 'grid-cols-4'
                              : product.galleryImages.length === 5
                                ? 'grid-cols-5'
                                : 'grid-cols-3 sm:grid-cols-6'
                      }`}
                    >
                      {product.galleryImages.map((imgSrc, idx) => {
                        const activeIdx = getSlideIndex(product.id);
                        return (
                          <button
                            key={imgSrc}
                            type="button"
                            onClick={() => setSlideIndex(product.id, idx)}
                            aria-label={`Sélectionner ${product.colors[idx]?.name || `Coloris ${idx + 1}`}`}
                            aria-pressed={activeIdx === idx}
                            className={`relative h-14 w-full rounded-md overflow-hidden border transition-all ${
                              activeIdx === idx
                                ? 'border-amber-800 dark:border-amber-400 ring-2 ring-amber-800/40 dark:ring-amber-400/40 opacity-100'
                                : 'border-stone-200 dark:border-stone-800 opacity-70 hover:opacity-100'
                            }`}
                          >
                            <img
                              src={imgSrc}
                              alt={product.colors[idx]?.name || `Option ${idx + 1}`}
                              referrerPolicy="no-referrer"
                              className="w-full h-full object-cover"
                            />
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ) : (
                  <div className="relative aspect-[4/3] bg-stone-100 dark:bg-stone-900 overflow-hidden">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      referrerPolicy="no-referrer"
                    />
                    
                    {/* Subtle Text Tag (Single allowed) */}
                    {product.isBestseller && (
                      <div className="absolute top-3 left-3 bg-stone-900/90 text-stone-100 text-[10px] font-semibold tracking-wider uppercase px-2.5 py-1 rounded">
                        Coup de Cœur
                      </div>
                    )}
                    {product.isNew && (
                      <div className="absolute top-3 left-3 bg-amber-900/90 text-amber-100 text-[10px] font-semibold tracking-wider uppercase px-2.5 py-1 rounded">
                        Nouveauté
                      </div>
                    )}

                    {/* Quick View Hover Button */}
                    <div className="absolute inset-0 bg-stone-950/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-3">
                      <button
                        onClick={() => onQuickView(product)}
                        className="px-4 py-2 bg-stone-900/90 text-stone-100 text-xs font-semibold rounded-md backdrop-blur-sm hover:bg-stone-950 transition-colors flex items-center gap-1.5 shadow-lg"
                      >
                        <Eye className="w-3.5 h-3.5" />
                        <span>Aperçu Rapide</span>
                      </button>
                    </div>
                  </div>
                )}

                {/* Product Card Content */}
                <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-2">
                    
                    {/* Clean Unboxed Metadata with separators */}
                    <div className="flex items-center gap-2 text-xs text-stone-500 dark:text-stone-400 font-medium">
                      <span>{product.fabric}</span>
                      <span aria-hidden="true">·</span>
                      <span>{product.strapType}</span>
                    </div>

                    {/* Product Name */}
                    <h3 
                      onClick={() => onQuickView(product)}
                      className="font-serif-display text-lg font-bold text-stone-950 dark:text-stone-100 hover:text-amber-900 dark:hover:text-amber-400 transition-colors cursor-pointer"
                    >
                      {product.name}
                    </h3>

                    {/* Tagline */}
                    <p className="text-xs text-stone-600 dark:text-stone-400 line-clamp-2 leading-relaxed">
                      {product.tagline}
                    </p>
                  </div>

                  {/* Rating & Color Swatches */}
                  <div className="space-y-2 pt-2 border-t border-stone-100 dark:border-stone-900 text-xs text-stone-500 dark:text-stone-400">
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-1 shrink-0">
                        <Star className="w-3.5 h-3.5 fill-amber-500 text-amber-500" />
                        <span className="font-semibold text-stone-900 dark:text-stone-200">{product.rating}</span>
                        <span>({product.reviewCount})</span>
                      </div>

                      <span className="text-[11px] font-medium text-amber-900 dark:text-amber-400 truncate">
                        {product.colors[getSlideIndex(product.id)]?.name || product.colors[0]?.name}
                      </span>
                    </div>

                    {/* Available Color Swatches */}
                    <div className="flex items-center flex-wrap gap-1.5">
                      {product.colors.map((col, idx) => (
                        isMultiDisplayProduct(product.id) ? (
                          <button
                            key={idx}
                            type="button"
                            onClick={() => setSlideIndex(product.id, idx)}
                            title={col.name}
                            aria-label={`Voir ${col.name}`}
                            className={`w-4 h-4 rounded-full border transition-transform ${
                              getSlideIndex(product.id) === idx
                                ? 'border-amber-800 dark:border-amber-400 scale-115 ring-1 ring-amber-800/50'
                                : 'border-stone-300 dark:border-stone-700 hover:scale-110'
                            }`}
                            style={{ backgroundColor: col.hex }}
                          />
                        ) : (
                          <span
                            key={idx}
                            title={col.name}
                            className="w-3.5 h-3.5 rounded-full border border-stone-300 dark:border-stone-700 shadow-xs"
                            style={{ backgroundColor: col.hex }}
                          />
                        )
                      ))}
                    </div>
                  </div>

                  {/* Price */}
                  <div className="flex items-center justify-between pt-1">
                    <div className="flex items-baseline gap-2">
                      <span className="font-mono tabular-nums text-lg font-bold text-stone-950 dark:text-stone-100">
                        {product.priceLabel || (product.currency === 'DA' ? `${product.price} DA` : `$${product.price}`)}
                      </span>
                      {product.originalPrice && (
                        <span className="font-mono tabular-nums text-xs text-stone-400 line-through">
                          {product.currency === 'DA' ? `${product.originalPrice} DA` : `$${product.originalPrice}`}
                        </span>
                      )}
                    </div>
                  </div>

                </div>

              </div>
            ))}
          </div>
        )}

      </div>
    </section>
  );
};
