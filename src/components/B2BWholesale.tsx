import React, { useState } from 'react';
import { B2BInquiry } from '../types/apron';
import { Building2, CheckCircle2, Send, FileText, Sparkles } from 'lucide-react';

export const B2BWholesale: React.FC = () => {
  const [inquiry, setInquiry] = useState<B2BInquiry>({
    businessName: '',
    contactName: '',
    email: '',
    phone: '',
    industry: 'restaurant',
    estimatedUnits: 25,
    fabricPreference: 'Lin Belge 305 g/m²',
    message: ''
  });

  const [submitted, setSubmitted] = useState(false);

  // Calculate tier discount
  const getDiscountPercent = (units: number) => {
    if (units >= 50) return 35;
    if (units >= 25) return 25;
    if (units >= 10) return 15;
    return 0;
  };

  const discount = getDiscountPercent(inquiry.estimatedUnits);
  const basePricePerApron = 95;
  const discountedPricePerApron = Math.round(basePricePerApron * (1 - discount / 100));
  const estimatedTotal = discountedPricePerApron * inquiry.estimatedUnits;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="b2b" className="py-12 lg:py-16 bg-stone-100 dark:bg-stone-950 transition-colors border-t border-stone-200 dark:border-stone-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-2">
          <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest text-amber-900 dark:text-amber-400 bg-amber-100 dark:bg-amber-950/80 px-3 py-1 rounded-full">
            <Building2 className="w-3.5 h-3.5" />
            <span>Cafés, Restaurants & Hôtellerie</span>
          </div>
          <h2 className="font-serif-display text-3xl sm:text-4xl font-bold text-stone-950 dark:text-stone-100">
            Équiper Vos Équipes Professionnelles
          </h2>
          <p className="text-sm text-stone-600 dark:text-stone-400">
            Affirmez l'identité de votre maison avec des broderies personnalisées, des tarifs dégressifs et une confection sur commande.
          </p>
        </div>

        {/* 2-Column Grid: Tier Pricing Left + Interactive Quote Request Form Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Volume Tier Pricing & Perks */}
          <div className="lg:col-span-5 space-y-6 bg-white dark:bg-stone-900 p-6 sm:p-8 rounded-2xl border border-stone-200 dark:border-stone-800 shadow-sm">
            <h3 className="font-serif-display text-xl font-bold text-stone-950 dark:text-stone-100">
              Paliers de Remises Grossiste
            </h3>

            {/* Discount Tiers */}
            <div className="space-y-3">
              {[
                { tier: '10 – 24 Pièces', discount: '-15 % sur le total', perk: 'Frais de programmation broderie logo offerts' },
                { tier: '25 – 49 Pièces', discount: '-25 % sur le total', perk: 'Kit d’échantillons + numérisation du logo offerts' },
                { tier: '50+ Pièces', discount: '-35 % sur le total', perk: 'Conseiller dédié + teintures sur-mesure' }
              ].map((t, idx) => (
                <div key={idx} className="p-4 bg-stone-50 dark:bg-stone-850 rounded-xl border border-stone-200 dark:border-stone-800 space-y-1">
                  <div className="flex items-center justify-between font-bold text-sm text-stone-900 dark:text-stone-100">
                    <span>{t.tier}</span>
                    <span className="font-mono text-amber-900 dark:text-amber-400">{t.discount}</span>
                  </div>
                  <p className="text-xs text-stone-500 dark:text-stone-400">{t.perk}</p>
                </div>
              ))}
            </div>

            {/* Quick Live Estimator Widget */}
            <div className="pt-4 border-t border-stone-100 dark:border-stone-800 space-y-3">
              <div className="flex items-center justify-between text-xs font-bold uppercase tracking-wider text-stone-500">
                <span>Simulateur Instantané</span>
                <span className="text-amber-900 dark:text-amber-400">Remise -{discount} % appliquée</span>
              </div>

              <div className="p-4 bg-amber-50 dark:bg-amber-950/40 rounded-xl border border-amber-200 dark:border-amber-800/60 flex items-center justify-between">
                <div>
                  <div className="text-xs text-stone-600 dark:text-stone-400">Prix estimé / unité ({inquiry.estimatedUnits} unités)</div>
                  <div className="font-mono tabular-nums text-2xl font-bold text-stone-950 dark:text-stone-100">
                    ${discountedPricePerApron} <span className="text-xs text-stone-400 line-through">${basePricePerApron}</span>
                  </div>
                </div>

                <div className="text-right">
                  <div className="text-xs text-stone-600 dark:text-stone-400">Total Estimé</div>
                  <div className="font-mono tabular-nums text-xl font-bold text-amber-900 dark:text-amber-400">
                    ${estimatedTotal.toLocaleString('fr-FR')}
                  </div>
                </div>
              </div>
            </div>

          </div>

          {/* Right Column: Quote Request Form */}
          <div className="lg:col-span-7 bg-white dark:bg-stone-900 p-6 sm:p-8 rounded-2xl border border-stone-200 dark:border-stone-800 shadow-sm">
            
            {submitted ? (
              <div className="py-12 text-center space-y-4">
                <div className="w-14 h-14 bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-400 rounded-full flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="font-serif-display text-2xl font-bold text-stone-950 dark:text-stone-100">
                  Demande Professionnelle Reçue
                </h3>
                <p className="text-xs sm:text-sm text-stone-600 dark:text-stone-400 max-w-md mx-auto">
                  Merci, <strong className="text-stone-900 dark:text-stone-100">{inquiry.contactName}</strong> ! Notre responsable B2B vous transmettra votre devis personnalisé ainsi que les maquettes de broderie à <span className="font-mono text-amber-900 dark:text-amber-400">{inquiry.email}</span> sous 24 heures.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="px-5 py-2.5 bg-stone-900 text-stone-100 text-xs font-semibold rounded-lg hover:bg-stone-800"
                >
                  Envoyer une Autre Demande Pro
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="border-b border-stone-100 dark:border-stone-800 pb-3">
                  <h3 className="font-serif-display text-xl font-bold text-stone-950 dark:text-stone-100">
                    Demander un Devis Pro & Kit d'Échantillons
                  </h3>
                  <p className="text-xs text-stone-500">Précisez les besoins de votre équipe ci-dessous pour recevoir une maquette numérique.</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-bold text-stone-700 dark:text-stone-300">Nom de l'Établissement *</label>
                    <input
                      type="text"
                      required
                      placeholder="ex. Torréfaction Saint-Alix"
                      value={inquiry.businessName}
                      onChange={(e) => setInquiry({ ...inquiry, businessName: e.target.value })}
                      className="w-full mt-1 px-3 py-2 text-xs bg-stone-50 dark:bg-stone-800 border border-stone-300 dark:border-stone-700 rounded-lg text-stone-900 dark:text-stone-100 focus:outline-none focus:ring-1 focus:ring-amber-800"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-bold text-stone-700 dark:text-stone-300">Nom du Contact *</label>
                    <input
                      type="text"
                      required
                      placeholder="Votre nom complet"
                      value={inquiry.contactName}
                      onChange={(e) => setInquiry({ ...inquiry, contactName: e.target.value })}
                      className="w-full mt-1 px-3 py-2 text-xs bg-stone-50 dark:bg-stone-800 border border-stone-300 dark:border-stone-700 rounded-lg text-stone-900 dark:text-stone-100 focus:outline-none focus:ring-1 focus:ring-amber-800"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-bold text-stone-700 dark:text-stone-300">E-mail Professionnel *</label>
                    <input
                      type="email"
                      required
                      placeholder="commandes@votremaison.fr"
                      value={inquiry.email}
                      onChange={(e) => setInquiry({ ...inquiry, email: e.target.value })}
                      className="w-full mt-1 px-3 py-2 text-xs bg-stone-50 dark:bg-stone-800 border border-stone-300 dark:border-stone-700 rounded-lg text-stone-900 dark:text-stone-100 focus:outline-none focus:ring-1 focus:ring-amber-800"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-bold text-stone-700 dark:text-stone-300">Secteur d'Activité</label>
                    <select
                      value={inquiry.industry}
                      onChange={(e) => setInquiry({ ...inquiry, industry: e.target.value as any })}
                      className="w-full mt-1 px-3 py-2 text-xs bg-stone-50 dark:bg-stone-800 border border-stone-300 dark:border-stone-700 rounded-lg text-stone-900 dark:text-stone-100"
                    >
                      <option value="restaurant">Restaurant & Table Gastronomique</option>
                      <option value="coffee-roaster">Café de Spécialité & Torréfacteur</option>
                      <option value="pottery-studio">Atelier Céramique & Artisanat</option>
                      <option value="salon-barber">Barbier & Salon de Coiffure</option>
                      <option value="retail-craft">Boulangerie Artisanale & Boutique</option>
                    </select>
                  </div>
                </div>

                {/* Units Slider */}
                <div className="space-y-1">
                  <div className="flex justify-between text-xs font-bold text-stone-700 dark:text-stone-300">
                    <span>Quantité Estimée :</span>
                    <span className="font-mono text-amber-900 dark:text-amber-400">{inquiry.estimatedUnits} Pièces</span>
                  </div>
                  <input
                    type="range"
                    min="10"
                    max="100"
                    step="5"
                    value={inquiry.estimatedUnits}
                    onChange={(e) => setInquiry({ ...inquiry, estimatedUnits: parseInt(e.target.value) })}
                    className="w-full accent-amber-800 cursor-pointer"
                  />
                </div>

                <div>
                  <label className="text-xs font-bold text-stone-700 dark:text-stone-300">Précisions & Broderie Logo</label>
                  <textarea
                    rows={3}
                    placeholder="Décrivez vos coloris souhaités, dispositions de poches ou besoins de broderie de logo..."
                    value={inquiry.message}
                    onChange={(e) => setInquiry({ ...inquiry, message: e.target.value })}
                    className="w-full mt-1 px-3 py-2 text-xs bg-stone-50 dark:bg-stone-800 border border-stone-300 dark:border-stone-700 rounded-lg text-stone-900 dark:text-stone-100 focus:outline-none focus:ring-1 focus:ring-amber-800"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 bg-amber-900 dark:bg-amber-700 hover:bg-amber-800 dark:hover:bg-amber-600 text-stone-100 text-xs font-bold uppercase tracking-wider rounded-xl transition-colors flex items-center justify-center gap-2 shadow-md"
                >
                  <Send className="w-4 h-4" />
                  <span>Demander Mon Devis B2B Personnalisé</span>
                </button>
              </form>
            )}

          </div>

        </div>

      </div>
    </section>
  );
};
