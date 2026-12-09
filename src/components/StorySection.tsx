import React from 'react';
import { CUSTOMER_REVIEWS } from '../data/products';
import { Star } from 'lucide-react';
import { WhatsAppIcon, WHATSAPP_DISPLAY_NUMBER, buildWhatsAppHref } from './WhatsAppIcon';

export const StorySection: React.FC = () => {
  const craftPillars = [
    {
      num: '01.',
      title: 'Gabardine & Tissage Foudha',
      text: 'Des étoffes épaisses de 320 à 480 g/m², sélectionnées pour leur tombé net, leur absorption et leur protection thermique en cuisine.'
    },
    {
      num: '02.',
      title: 'Galon Amazigh Continu',
      text: 'Chaque nappe, tablier, serviette, chemin et set de table reçoit un fin galon géométrique multicolore cousu sur tout le pourtour avec coins onglets.'
    },
    {
      num: '03.',
      title: 'Palette Étendue 4 & 6 Convives',
      text: 'Jusqu’à huit coloris coordonnés — Noir, Vert, Rouge, Blanc Cassé, Bleu Marine, Orange Terracotta, Beige Sable et Marron Chocolat — en gardant intact le galon amazigh et le tissage Foudha.'
    }
  ];

  const atelierMetrics = [
    { value: '8', label: 'Créations coordonnées' },
    { value: '320–480 g/m²', label: 'Grammage gabardine & Foudha' },
    { value: '8 coloris', label: 'Dont Orange, Beige & Marron' },
    { value: '4 & 6 places', label: 'Formats table familiale' }
  ];

  return (
    <section
      id="about"
      className="py-14 lg:py-20 bg-[#F7F4EC] dark:bg-stone-950 transition-colors border-t border-stone-200 dark:border-stone-800 scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        
        {/* About Split Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          
          {/* Left Column: Tafat Création Story */}
          <div className="lg:col-span-6 space-y-6">
            <div className="flex items-center gap-2 text-xs font-semibold text-[#143321] dark:text-amber-400 uppercase tracking-widest">
              <span>À Propos de Tafat Création</span>
              <span aria-hidden="true" className="text-[#A67C32]">·</span>
              <span>Couture &amp; Linge de Table</span>
            </div>

            <h2 className="font-serif-display text-3xl sm:text-4xl font-bold text-stone-950 dark:text-stone-100 leading-tight text-balance">
              Un Savoir-Faire Textile{' '}
              <span className="italic font-normal text-[#143321] dark:text-amber-400">
                Entre Tradition et Art de Recevoir.
              </span>
            </h2>

            <p className="text-stone-700 dark:text-stone-300 text-sm sm:text-base leading-relaxed">
              <strong className="font-semibold text-stone-950 dark:text-stone-100">Tafat Création</strong> est né d’une envie simple : redonner aux tabliers de cuisine et au linge de table leur noblesse d’origine, loin des textiles synthétiques jetables qui s’usent dès les premiers lavages.
            </p>

            <p className="text-stone-700 dark:text-stone-300 text-sm sm:text-base leading-relaxed">
              Dans notre atelier, chaque pièce est coupée dans une gabardine épaisse ou un tissage rayé Foudha authentique, puis soulignée de galons géométriques amazighs. Du tablier brodé et ses maniques matelassées jusqu’aux nappes, serviettes et ensembles pour tables de 4 ou 6 personnes, chaque création marie robustesse quotidienne et élégance de réception.
            </p>

            {/* Craftsmanship Pillars */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-6 border-t border-stone-200 dark:border-stone-800">
              {craftPillars.map((pillar) => (
                <div key={pillar.num} className="space-y-1.5">
                  <div className="font-mono tabular-nums text-xs font-semibold text-[#A67C32] dark:text-amber-400">
                    {pillar.num}
                  </div>
                  <h3 className="font-serif-display text-sm font-bold text-stone-950 dark:text-stone-100">
                    {pillar.title}
                  </h3>
                  <p className="text-xs text-stone-600 dark:text-stone-400 leading-relaxed">
                    {pillar.text}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Authentic Tafat Création Imagery */}
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4 items-stretch">
            <div className="rounded-xl overflow-hidden border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 shadow-sm flex flex-col">
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src="/src/assets/images/black_tablecloth_amazigh_exact_1796377728543.jpg"
                  alt="Nappe en gabardine noir obsidienne bordée d’un fin galon amazigh"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-4 text-xs space-y-0.5">
                <div className="font-semibold text-stone-950 dark:text-stone-100">
                  Finitions Galon Amazigh
                </div>
                <div className="text-stone-500 dark:text-stone-400">
                  Coins onglets et bordure continue sur les 4 côtés
                </div>
              </div>
            </div>

            <div className="rounded-xl overflow-hidden border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 shadow-sm flex flex-col sm:translate-y-6">
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src="/src/assets/images/foudha_6seats_exact_red_1796396837659.jpg"
                  alt="Ensemble chemin de table et 6 sets tissage Foudha à bordure rouge carmin"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-4 text-xs space-y-0.5">
                <div className="font-semibold text-stone-950 dark:text-stone-100">
                  Tissage Rayé Foudha
                </div>
                <div className="text-stone-500 dark:text-stone-400">
                  Tables familiales 4 et 6 places coordonnées
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* Quantitative Craftsmanship Strip */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 py-8 border-y border-stone-200 dark:border-stone-800">
          {atelierMetrics.map((metric) => (
            <div key={metric.label} className="space-y-1">
              <div className="font-serif-display tabular-nums text-2xl sm:text-3xl font-bold text-[#143321] dark:text-amber-400">
                {metric.value}
              </div>
              <div className="text-xs text-stone-600 dark:text-stone-400 font-medium">
                {metric.label}
              </div>
            </div>
          ))}
        </div>

        {/* Customer Testimonials & Reviews */}
        <div className="space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
            <div className="space-y-1">
              <div className="text-xs font-semibold text-[#143321] dark:text-amber-400 uppercase tracking-widest">
                Retours Clients
              </div>
              <h3 className="font-serif-display text-2xl sm:text-3xl font-bold text-stone-950 dark:text-stone-100 text-balance">
                Adopté en Cuisine Comme à Table
              </h3>
            </div>
            <p className="text-xs text-stone-500 dark:text-stone-400">
              Avis vérifiés sur nos créations d’atelier
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {CUSTOMER_REVIEWS.map((rev) => (
              <article
                key={rev.id}
                className="bg-white dark:bg-stone-900 p-6 rounded-xl border border-stone-200 dark:border-stone-800 flex flex-col justify-between space-y-5"
              >
                <div className="space-y-3">
                  <div className="flex items-center gap-1" aria-label={`${rev.rating} sur 5`}>
                    {[...Array(rev.rating)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-[#A67C32] text-[#A67C32]" />
                    ))}
                  </div>

                  <p className="text-sm text-stone-700 dark:text-stone-300 leading-relaxed">
                    « {rev.comment} »
                  </p>
                </div>

                <div className="pt-4 border-t border-stone-100 dark:border-stone-800 space-y-1 text-xs">
                  <div className="font-bold text-stone-950 dark:text-stone-100">{rev.author}</div>
                  <div className="text-stone-500 dark:text-stone-400">
                    {rev.role} <span aria-hidden="true">·</span> {rev.location}
                  </div>
                  <div className="text-[#143321] dark:text-amber-400 font-medium pt-0.5">
                    {rev.apronPurchased}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* Direct WhatsApp Order & Consultation CTA */}
        <div className="bg-[#143321] dark:bg-stone-900 rounded-xl p-6 sm:p-8 border border-[#1D3E2B] dark:border-stone-800 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-1.5 max-w-xl">
            <div className="text-xs font-semibold uppercase tracking-widest text-[#E3C582]">
              Commande Directe Atelier
            </div>
            <h3 className="font-serif-display text-2xl font-bold text-[#FAF8F3] text-balance">
              Commandez ou Demandez Conseil sur WhatsApp
            </h3>
            <p className="text-sm text-stone-200/85 leading-relaxed">
              Écrivez directement à notre atelier pour vérifier la disponibilité d’un coloris, personnaliser une dimension de nappe ou finaliser votre commande rapidement.
            </p>
          </div>

          <a
            href={buildWhatsAppHref()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 bg-[#25D366] hover:bg-[#20bd5a] text-stone-950 font-semibold text-sm rounded-lg transition-colors whitespace-nowrap shrink-0 shadow-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E3C582]"
          >
            <WhatsAppIcon className="w-5 h-5 shrink-0" />
            <span>
              WhatsApp · <span className="font-mono tabular-nums font-bold">{WHATSAPP_DISPLAY_NUMBER}</span>
            </span>
          </a>
        </div>

      </div>
    </section>
  );
};
