import React, { useState } from 'react';
import { ApronProduct } from '../types/apron';
import { X, Check, Star } from 'lucide-react';
import { WhatsAppIcon, WHATSAPP_DISPLAY_NUMBER, buildWhatsAppHref } from './WhatsAppIcon';

interface QuickViewModalProps {
  product: ApronProduct | null;
  onClose: () => void;
}

export const QuickViewModal: React.FC<QuickViewModalProps> = ({
  product,
  onClose
}) => {
  if (!product) return null;

  const [selectedColor, setSelectedColor] = useState(product.colors[0]);
  const [selectedSize, setSelectedSize] = useState('S/M');

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-stone-950/70 backdrop-blur-xs flex items-center justify-center p-4">
      <div 
        className="relative bg-white dark:bg-stone-900 rounded-2xl max-w-3xl w-full overflow-hidden border border-stone-200 dark:border-stone-800 shadow-2xl transition-colors"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 p-2 text-stone-400 hover:text-stone-900 dark:hover:text-stone-100 bg-stone-100 dark:bg-stone-800 rounded-full transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-12">
          
          {/* Left Column: Image */}
          <div className="md:col-span-6 bg-stone-100 dark:bg-stone-950 p-6 flex items-center justify-center relative">
            {(() => {
              const colorIndex = product.colors.findIndex((c) => c.name === selectedColor.name);
              const activeImage =
                (colorIndex >= 0 && product.galleryImages?.[colorIndex]) || product.image;
              return (
                <img
                  src={activeImage}
                  alt={`${product.name} — ${selectedColor.name}`}
                  className="w-full h-72 md:h-full object-cover rounded-xl"
                  referrerPolicy="no-referrer"
                />
              );
            })()}
          </div>

          {/* Right Column: Product Specs & Options */}
          <div className="md:col-span-6 p-6 sm:p-8 space-y-6 flex flex-col justify-between">
            
            <div className="space-y-4">
              
              {/* Unboxed Metadata Header */}
              <div className="flex items-center gap-2 text-xs text-stone-500 dark:text-stone-400 font-medium">
                <span>{product.fabric}</span>
                <span aria-hidden="true">·</span>
                <span>{product.weight}</span>
              </div>

              {/* Product Title */}
              <h3 className="font-serif-display text-2xl font-bold text-stone-950 dark:text-stone-100">
                {product.name}
              </h3>

              {/* Price & Rating */}
              <div className="flex items-center justify-between pb-4 border-b border-stone-100 dark:border-stone-800">
                <div className="font-mono tabular-nums text-2xl font-bold text-stone-950 dark:text-stone-100">
                  {product.priceLabel || (product.currency === 'DA' ? `${product.price} DA` : `$${product.price}`)}
                </div>

                <div className="flex items-center gap-1 text-xs text-stone-600 dark:text-stone-300">
                  <Star className="w-4 h-4 fill-amber-500 text-amber-500" />
                  <span className="font-semibold text-stone-900 dark:text-stone-100">{product.rating}</span>
                  <span>({product.reviewCount} avis)</span>
                </div>
              </div>

              {/* Color Selector */}
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-wider text-stone-700 dark:text-stone-300">
                  Choisir la Couleur : <span className="font-normal text-amber-800 dark:text-amber-400">{selectedColor.name}</span>
                </label>
                <div className="flex items-center flex-wrap gap-2">
                  {product.colors.map((col, idx) => (
                    <button
                      key={idx}
                      onClick={() => setSelectedColor(col)}
                      className={`w-7 h-7 rounded-full border-2 transition-transform ${
                        selectedColor.name === col.name
                          ? 'border-amber-800 scale-110 shadow-sm'
                          : 'border-stone-300 dark:border-stone-700 hover:scale-105'
                      }`}
                      style={{ backgroundColor: col.hex }}
                      title={col.name}
                    />
                  ))}
                </div>
              </div>

              {/* Size Selector */}
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-wider text-stone-700 dark:text-stone-300">
                  Taille
                </label>
                <div className="flex items-center gap-2">
                  {(['S/M', 'L/XL', 'Sur-Mesure'] as const).map((sz) => (
                    <button
                      key={sz}
                      onClick={() => setSelectedSize(sz)}
                      className={`px-3 py-1.5 text-xs font-bold rounded-md border transition-all ${
                        selectedSize === sz
                          ? 'border-amber-800 bg-amber-900 text-stone-100'
                          : 'border-stone-300 dark:border-stone-700 text-stone-700 dark:text-stone-300'
                      }`}
                    >
                      {sz}
                    </button>
                  ))}
                </div>
              </div>

              {/* Product Key Features */}
              <div className="space-y-1 text-xs text-stone-600 dark:text-stone-400 pt-2">
                {product.features.slice(0, 3).map((feat, i) => (
                  <div key={i} className="flex items-center gap-2">
                    <Check className="w-3.5 h-3.5 text-amber-800 dark:text-amber-400 shrink-0" />
                    <span>{feat}</span>
                  </div>
                ))}
              </div>

            </div>

            {/* WhatsApp Order CTA */}
            <div className="pt-4 border-t border-stone-100 dark:border-stone-800">
              <a
                href={buildWhatsAppHref(
                  `Bonjour Tafat Création, je souhaite commander « ${product.name} » (${selectedColor.name}, taille ${selectedSize}).`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3 text-xs font-semibold rounded-xl border border-emerald-700/30 dark:border-emerald-600/40 bg-emerald-50/70 dark:bg-emerald-950/30 text-emerald-950 dark:text-emerald-300 hover:bg-emerald-100/80 dark:hover:bg-emerald-900/40 transition-colors flex items-center justify-center gap-2"
              >
                <WhatsAppIcon className="w-4 h-4 text-[#16A34A] dark:text-[#25D366] shrink-0" />
                <span>Commander via WhatsApp · {WHATSAPP_DISPLAY_NUMBER}</span>
              </a>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
};
