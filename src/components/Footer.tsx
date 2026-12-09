import React from 'react';
import { ShieldCheck, ArrowUp } from 'lucide-react';
import { CatalogFilter } from '../types/apron';
import { WhatsAppIcon, WHATSAPP_DISPLAY_NUMBER, buildWhatsAppHref } from './WhatsAppIcon';

interface FooterProps {
  onNavigate: (tab: string, filter?: CatalogFilter, scrollTarget?: string | boolean) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  return (
    <footer className="bg-[#0F2619] dark:bg-stone-950 text-stone-200 border-t border-[#1D3E2B] dark:border-stone-800 pt-14 pb-10 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Top Footer 3-Column Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 items-start">
          
          {/* Column 1: Brand Identity & Craft Promise */}
          <div className="md:col-span-5 space-y-4">
            <button
              type="button"
              onClick={() => onNavigate('catalog', 'all', false)}
              className="text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E3C582] rounded-sm"
            >
              <span className="font-serif-display text-2xl font-bold text-[#FAF8F3] tracking-tight block">
                Tafat Création
              </span>
              <span className="text-xs text-[#E3C582] tracking-wide block mt-0.5">
                Couture des tabliers et des articles de cuisine
              </span>
            </button>

            <p className="text-xs text-stone-300/85 leading-relaxed max-w-sm">
              Confection artisanale en gabardine épaisse, tissage rayé Foudha et galons géométriques amazighs pour harmoniser la cuisine et les tables de 4 à 6 convives.
            </p>

            <div className="flex items-center gap-2 text-xs text-[#E3C582] font-medium pt-1">
              <ShieldCheck className="w-4 h-4 shrink-0" />
              <span>Coutures renforcées &amp; finitions cousues main</span>
            </div>

            <div className="pt-2">
              <a
                href={buildWhatsAppHref()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#25D366] hover:bg-[#20bd5a] text-stone-950 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shadow-xs focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E3C582]"
              >
                <WhatsAppIcon className="w-4 h-4 shrink-0" />
                <span>
                  Commander sur WhatsApp · <span className="font-mono tabular-nums font-bold">{WHATSAPP_DISPLAY_NUMBER}</span>
                </span>
              </a>
            </div>
          </div>

          {/* Column 2: Collections Links */}
          <div className="md:col-span-4 space-y-3">
            <h4 className="text-xs font-semibold uppercase tracking-widest text-[#E3C582]">
              Collections
            </h4>
            <ul className="space-y-2.5 text-xs text-stone-300">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('catalog', 'all', 'catalog')}
                  className="hover:text-[#FAF8F3] hover:underline underline-offset-4 decoration-[#A67C32] transition-colors"
                >
                  Tous les Modèles
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('catalog', 'cuisine', 'catalog')}
                  className="hover:text-[#FAF8F3] hover:underline underline-offset-4 decoration-[#A67C32] transition-colors"
                >
                  Tabliers &amp; Maniques de Cuisine
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('catalog', 'table', 'catalog')}
                  className="hover:text-[#FAF8F3] hover:underline underline-offset-4 decoration-[#A67C32] transition-colors"
                >
                  Nappes, Serviettes &amp; Sets de Table
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('catalog', 'foudha', 'catalog')}
                  className="hover:text-[#FAF8F3] hover:underline underline-offset-4 decoration-[#A67C32] transition-colors"
                >
                  Tissage Traditionnel Foudha
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('catalog', 'amazigh', 'catalog')}
                  className="hover:text-[#FAF8F3] hover:underline underline-offset-4 decoration-[#A67C32] transition-colors"
                >
                  Série Galon Amazigh
                </button>
              </li>
            </ul>
          </div>

          {/* Column 3: Atelier & Materials */}
          <div className="md:col-span-3 space-y-3">
            <h4 className="text-xs font-semibold uppercase tracking-widest text-[#E3C582]">
              L’Atelier
            </h4>
            <ul className="space-y-2.5 text-xs text-stone-300">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('catalog', undefined, 'about')}
                  className="hover:text-[#FAF8F3] hover:underline underline-offset-4 decoration-[#A67C32] transition-colors"
                >
                  À Propos de Tafat Création
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('catalog', 'table', 'catalog')}
                  className="hover:text-[#FAF8F3] hover:underline underline-offset-4 decoration-[#A67C32] transition-colors"
                >
                  Ensembles 4 &amp; 6 Places
                </button>
              </li>
              <li className="pt-1">
                <button
                  type="button"
                  onClick={() => onNavigate('catalog', 'all', false)}
                  className="inline-flex items-center gap-1.5 text-[#E3C582] hover:text-[#FAF8F3] transition-colors font-medium"
                >
                  <ArrowUp className="w-3.5 h-3.5" />
                  <span>Haut de page</span>
                </button>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Bar Copyright */}
        <div className="pt-7 border-t border-[#1D3E2B] dark:border-stone-800/80 flex flex-col sm:flex-row items-center justify-between text-xs text-stone-400 gap-4">
          <div>
            © {new Date().getFullYear()} Tafat Création. Tous droits réservés. Confection artisanale cousue main.
          </div>
          <div className="flex flex-wrap items-center gap-2 text-stone-400">
            <span>Gabardine Épaisse</span>
            <span aria-hidden="true">·</span>
            <span>Tissage Foudha</span>
            <span aria-hidden="true">·</span>
            <span>Galon Amazigh</span>
          </div>
        </div>

      </div>
    </footer>
  );
};
