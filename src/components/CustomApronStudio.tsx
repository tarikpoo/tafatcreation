import React, { useState } from 'react';
import { CustomApronConfig } from '../types/apron';
import { Scissors, RotateCcw, Sparkles } from 'lucide-react';
import { WhatsAppIcon, WHATSAPP_DISPLAY_NUMBER, buildWhatsAppHref } from './WhatsAppIcon';

export const CustomApronStudio: React.FC = () => {
  const [config, setConfig] = useState<CustomApronConfig>({
    style: 'crossback',
    fabric: 'linen-9oz',
    color: { name: 'Vert Olivier', hex: '#2D3B2D', bgClass: 'bg-[#2D3B2D]' },
    strapStyle: 'leather-tanned',
    hardware: 'antique-brass',
    pockets: ['chest-pen', 'split-lap', 'towel-loop'],
    embroidery: {
      enabled: true,
      text: 'A. M.',
      font: 'classic',
      threadColor: 'gold',
      position: 'chest-center'
    },
    size: 'S/M',
    quantity: 1
  });

  // Color options
  const colorOptions = [
    { name: 'Vert Olivier', hex: '#2D3B2D', bgClass: 'bg-[#2D3B2D]' },
    { name: 'Terre Cuite', hex: '#9E4731', bgClass: 'bg-[#9E4731]' },
    { name: 'Indigo Brut', hex: '#1E293B', bgClass: 'bg-[#1E293B]' },
    { name: 'Noir Charbon', hex: '#18181B', bgClass: 'bg-[#18181B]' },
    { name: 'Avoine Naturel', hex: '#D6CEBE', bgClass: 'bg-[#D6CEBE]' },
    { name: 'Argile Rouille', hex: '#B85235', bgClass: 'bg-[#B85235]' }
  ];

  // Base prices
  const fabricPrices: Record<string, number> = {
    'linen-9oz': 88,
    'canvas-14oz': 110,
    'denim-12oz': 95,
    'waterproof-10oz': 105
  };

  const strapPrices: Record<string, number> = {
    'leather-tanned': 20,
    'cotton-webbing': 0,
    'denim-cross': 10
  };

  const calculateTotalPrice = () => {
    let total = fabricPrices[config.fabric] || 90;
    total += strapPrices[config.strapStyle] || 0;
    if (config.style === 'split-leg') total += 12;
    if (config.embroidery.enabled && config.embroidery.text.trim()) total += 15;
    return total * config.quantity;
  };

  const handleTogglePocket = (pocketId: 'chest-pen' | 'split-lap' | 'towel-loop' | 'scissor-holder') => {
    setConfig(prev => {
      const exists = prev.pockets.includes(pocketId);
      const newPockets = exists
        ? prev.pockets.filter(p => p !== pocketId)
        : [...prev.pockets, pocketId];
      return { ...prev, pockets: newPockets };
    });
  };

  const customSummaryMessage = `Bonjour Tafat Création, je souhaite commander un tablier sur-mesure (${config.style}, tissu ${config.fabric}, couleur ${config.color.name}, taille ${config.size}, quantité ${config.quantity}${config.embroidery.enabled && config.embroidery.text.trim() ? `, broderie "${config.embroidery.text.trim()}"` : ''}).`;

  return (
    <section id="custom-studio" className="py-12 lg:py-16 bg-stone-100 dark:bg-stone-950 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 space-y-2">
          <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest text-amber-900 dark:text-amber-400 bg-amber-100 dark:bg-amber-950/80 px-3 py-1 rounded-full">
            <Scissors className="w-3.5 h-3.5" />
            <span>Atelier de Personnalisation Interactif</span>
          </div>
          <h2 className="font-serif-display text-3xl sm:text-4xl font-bold text-stone-950 dark:text-stone-100">
            Concevez Votre Tablier Sur Mesure
          </h2>
          <p className="text-sm text-stone-600 dark:text-stone-400">
            Ajustez chaque détail : coupe, grammage du tissu, bouclerie, poches utilitaires et monogramme brodé.
          </p>
        </div>

        {/* 2-Column Studio Workbench Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Sticky Preview Window (Interactive SVG Apron Visualizer) */}
          <div className="lg:col-span-5 sticky top-24 bg-white dark:bg-stone-900 p-6 rounded-2xl border border-stone-200 dark:border-stone-800 shadow-md space-y-6">
            <div className="flex items-center justify-between text-xs font-semibold text-stone-500 dark:text-stone-400 pb-2 border-b border-stone-100 dark:border-stone-800">
              <span>Aperçu Visuel en Direct</span>
              <button 
                onClick={() => setConfig({
                  style: 'crossback',
                  fabric: 'linen-9oz',
                  color: colorOptions[0],
                  strapStyle: 'leather-tanned',
                  hardware: 'antique-brass',
                  pockets: ['chest-pen', 'split-lap', 'towel-loop'],
                  embroidery: { enabled: true, text: 'A. M.', font: 'classic', threadColor: 'gold', position: 'chest-center' },
                  size: 'S/M',
                  quantity: 1
                })}
                className="hover:text-amber-800 dark:hover:text-amber-400 flex items-center gap-1"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Réinitialiser</span>
              </button>
            </div>

            {/* SVG Visualizer Container */}
            <div className="relative aspect-[3/4] bg-stone-100 dark:bg-stone-950 rounded-xl overflow-hidden flex items-center justify-center p-4 border border-stone-200/60 dark:border-stone-800">
              
              <svg 
                viewBox="0 0 300 400" 
                className="w-full h-full max-h-[360px] drop-shadow-xl transition-all duration-300"
              >
                {/* Straps (Harness) */}
                {config.strapStyle === 'leather-tanned' ? (
                  <g id="straps-leather">
                    {/* Crossback or Neck */}
                    {config.style === 'waist' ? null : config.style === 'crossback' ? (
                      <>
                        <path d="M 110 30 L 190 120" stroke="#78350F" strokeWidth="8" strokeLinecap="round" />
                        <path d="M 190 30 L 110 120" stroke="#78350F" strokeWidth="8" strokeLinecap="round" />
                      </>
                    ) : (
                      <path d="M 110 80 Q 150 10 190 80" fill="none" stroke="#78350F" strokeWidth="8" strokeLinecap="round" />
                    )}
                  </g>
                ) : (
                  <g id="straps-webbing">
                    {config.style !== 'waist' && (
                      <path d="M 115 80 Q 150 20 185 80" fill="none" stroke="#334155" strokeWidth="7" />
                    )}
                  </g>
                )}

                {/* Main Apron Body */}
                {config.style === 'waist' ? (
                  <path
                    d="M 80 180 L 220 180 L 210 350 L 90 350 Z"
                    fill={config.color.hex}
                    stroke="#1C1917"
                    strokeWidth="2"
                    className="transition-colors duration-300"
                  />
                ) : config.style === 'split-leg' ? (
                  <g>
                    <path
                      d="M 100 80 L 200 80 L 215 160 L 220 350 L 155 350 L 150 220 L 145 350 L 80 350 L 85 160 Z"
                      fill={config.color.hex}
                      stroke="#1C1917"
                      strokeWidth="2"
                      className="transition-colors duration-300"
                    />
                    {/* Split line */}
                    <line x1="150" y1="220" x2="150" y2="350" stroke="#000" strokeWidth="1.5" opacity="0.3" />
                  </g>
                ) : (
                  <path
                    d="M 100 80 L 200 80 L 215 160 L 220 350 L 80 350 L 85 160 Z"
                    fill={config.color.hex}
                    stroke="#1C1917"
                    strokeWidth="2"
                    className="transition-colors duration-300"
                  />
                )}

                {/* Hardware Brass/Steel Rivets & Buckles */}
                {config.style !== 'waist' && (
                  <g id="hardware">
                    <circle cx="100" cy="82" r="4" fill={config.hardware === 'antique-brass' ? '#D97706' : config.hardware === 'matte-black' ? '#18181B' : '#94A3B8'} />
                    <circle cx="200" cy="82" r="4" fill={config.hardware === 'antique-brass' ? '#D97706' : config.hardware === 'matte-black' ? '#18181B' : '#94A3B8'} />
                  </g>
                )}

                {/* Pockets */}
                {config.pockets.includes('chest-pen') && config.style !== 'waist' && (
                  <g id="chest-pocket">
                    <rect x="125" y="95" width="50" height="40" fill="none" stroke="rgba(255,255,255,0.4)" strokeWidth="1.5" strokeDasharray="2,2" />
                    <line x1="140" y1="95" x2="140" y2="135" stroke="rgba(255,255,255,0.4)" strokeWidth="1.5" />
                    {/* Pen outline */}
                    <line x1="132" y1="90" x2="132" y2="115" stroke="#D97706" strokeWidth="2" />
                  </g>
                )}

                {config.pockets.includes('split-lap') && (
                  <g id="lap-pockets">
                    <rect x="95" y="190" width="110" height="75" fill="none" stroke="rgba(255,255,255,0.4)" strokeWidth="1.5" strokeDasharray="3,2" />
                    <line x1="150" y1="190" x2="150" y2="265" stroke="rgba(255,255,255,0.4)" strokeWidth="1.5" />
                  </g>
                )}

                {config.pockets.includes('towel-loop') && (
                  <rect x="212" y="210" width="12" height="25" fill="#78350F" rx="2" />
                )}

                {/* Monogram Live Preview */}
                {config.embroidery.enabled && config.embroidery.text && (
                  <text
                    x={config.embroidery.position === 'chest-center' ? 150 : config.embroidery.position === 'chest-left' ? 115 : 180}
                    y={config.style === 'waist' ? 205 : 125}
                    textAnchor="middle"
                    fill={
                      config.embroidery.threadColor === 'gold' ? '#F59E0B' :
                      config.embroidery.threadColor === 'white' ? '#FFFFFF' :
                      config.embroidery.threadColor === 'cream' ? '#FEF3C7' :
                      config.embroidery.threadColor === 'red' ? '#EF4444' : '#000000'
                    }
                    fontSize="11"
                    fontWeight="bold"
                    fontFamily={config.embroidery.font === 'handwritten' ? 'cursive' : config.embroidery.font === 'modern' ? 'sans-serif' : 'serif'}
                  >
                    {config.embroidery.text}
                  </text>
                )}

                {/* Brand label tag */}
                <rect x="90" y="335" width="22" height="10" fill="#78350F" rx="1" />
                <text x="101" y="342" textAnchor="middle" fill="#FFF" fontSize="5" fontWeight="bold">TAFAT</text>
              </svg>

              {/* Watermark badge */}
              <div className="absolute bottom-3 right-3 text-[10px] font-mono text-stone-500 dark:text-stone-400 bg-white/80 dark:bg-stone-900/80 px-2 py-0.5 rounded backdrop-blur-xs border border-stone-200 dark:border-stone-800">
                Aperçu 100 % Sur-Mesure
              </div>
            </div>

            {/* Price & Primary Action Summary */}
            <div className="pt-4 border-t border-stone-200 dark:border-stone-800 space-y-3">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-xs text-stone-500 dark:text-stone-400">Prix Total Sur Mesure</div>
                  <div className="font-mono tabular-nums text-2xl font-bold text-stone-950 dark:text-stone-100">
                    ${calculateTotalPrice()}
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <span className="text-xs text-stone-500">Qté :</span>
                  <div className="flex items-center border border-stone-300 dark:border-stone-700 rounded-lg overflow-hidden">
                    <button
                      onClick={() => setConfig(prev => ({ ...prev, quantity: Math.max(1, prev.quantity - 1) }))}
                      className="px-2.5 py-1 text-xs bg-stone-100 dark:bg-stone-800 hover:bg-stone-200"
                    >
                      -
                    </button>
                    <span className="px-3 text-xs font-mono font-bold text-stone-900 dark:text-stone-100">
                      {config.quantity}
                    </span>
                    <button
                      onClick={() => setConfig(prev => ({ ...prev, quantity: prev.quantity + 1 }))}
                      className="px-2.5 py-1 text-xs bg-stone-100 dark:bg-stone-800 hover:bg-stone-200"
                    >
                      +
                    </button>
                  </div>
                </div>
              </div>

              <a
                href={buildWhatsAppHref(customSummaryMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3.5 text-xs font-bold uppercase tracking-wider rounded-xl transition-all flex items-center justify-center gap-2 shadow-md bg-[#143321] hover:bg-[#1c452d] dark:bg-emerald-700 dark:hover:bg-emerald-600 text-stone-100"
              >
                <WhatsAppIcon className="w-4 h-4 text-[#25D366] dark:text-white shrink-0" />
                <span>Commander via WhatsApp · {WHATSAPP_DISPLAY_NUMBER}</span>
              </a>
            </div>

          </div>

          {/* Right Customization Controls Panel */}
          <div className="lg:col-span-7 space-y-8 bg-white dark:bg-stone-900 p-6 sm:p-8 rounded-2xl border border-stone-200 dark:border-stone-800 shadow-sm">
            
            {/* Step 1: Silhouette Style */}
            <div className="space-y-3">
              <label className="text-xs font-bold uppercase tracking-wider text-amber-900 dark:text-amber-400 flex items-center gap-2">
                <span>1. Choisir la Coupe du Tablier</span>
              </label>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {[
                  { id: 'crossback', label: 'Dos Croisé', desc: 'Zéro tension nuque' },
                  { id: 'bib', label: 'Bavette Classique', desc: 'Style chef traditionnel' },
                  { id: 'split-leg', label: 'Fendu Jambes', desc: 'Tour de potier & sculpture' },
                  { id: 'waist', label: 'Taille Bistrot', desc: 'Style sommelier & service' }
                ].map((st) => (
                  <button
                    key={st.id}
                    onClick={() => setConfig(prev => ({ ...prev, style: st.id as any }))}
                    className={`p-3 text-left rounded-xl border text-xs transition-all ${
                      config.style === st.id
                        ? 'border-amber-800 bg-amber-50/60 dark:bg-amber-950/40 text-amber-950 dark:text-amber-200 font-semibold ring-1 ring-amber-800'
                        : 'border-stone-200 dark:border-stone-800 hover:border-stone-300 text-stone-700 dark:text-stone-300'
                    }`}
                  >
                    <div className="font-bold">{st.label}</div>
                    <div className="text-[10px] text-stone-500 dark:text-stone-400 mt-0.5">{st.desc}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* Step 2: Fabric & Density */}
            <div className="space-y-3">
              <label className="text-xs font-bold uppercase tracking-wider text-amber-900 dark:text-amber-400">
                2. Choisir le Tissu & Grammage
              </label>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {[
                  { id: 'linen-9oz', name: 'Lin Belge Lavé 305 g/m²', price: '$88', tag: 'Respirant · Favori en Cuisine' },
                  { id: 'canvas-14oz', name: 'Toile Cirée Épaisse 475 g/m²', price: '$110', tag: 'Imperméable · Robuste Atelier' },
                  { id: 'denim-12oz', name: 'Denim Brut Selvedge 405 g/m²', price: '$95', tag: 'Patine Indigo · Barista Café' },
                  { id: 'waterproof-10oz', name: 'Gabardine Enduite Étanche 340 g/m²', price: '$105', tag: 'Anti-Taches · Fleuriste & Plonge' }
                ].map((fb) => (
                  <button
                    key={fb.id}
                    onClick={() => setConfig(prev => ({ ...prev, fabric: fb.id as any }))}
                    className={`p-3.5 text-left rounded-xl border text-xs transition-all flex justify-between items-center ${
                      config.fabric === fb.id
                        ? 'border-amber-800 bg-amber-50/60 dark:bg-amber-950/40 text-amber-950 dark:text-amber-200 font-semibold ring-1 ring-amber-800'
                        : 'border-stone-200 dark:border-stone-800 hover:border-stone-300 text-stone-700 dark:text-stone-300'
                    }`}
                  >
                    <div>
                      <div className="font-bold">{fb.name}</div>
                      <div className="text-[10px] text-stone-500 dark:text-stone-400">{fb.tag}</div>
                    </div>
                    <span className="font-mono font-bold text-amber-900 dark:text-amber-400">{fb.price}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Step 3: Fabric Color */}
            <div className="space-y-3">
              <label className="text-xs font-bold uppercase tracking-wider text-amber-900 dark:text-amber-400">
                3. Couleur du Tissu ({config.color.name})
              </label>

              <div className="flex flex-wrap items-center gap-3">
                {colorOptions.map((col) => (
                  <button
                    key={col.name}
                    onClick={() => setConfig(prev => ({ ...prev, color: col }))}
                    className={`flex items-center gap-2 px-3 py-2 rounded-lg border text-xs transition-all ${
                      config.color.name === col.name
                        ? 'border-amber-800 bg-stone-100 dark:bg-stone-800 font-bold text-stone-900 dark:text-stone-100 ring-2 ring-amber-700'
                        : 'border-stone-200 dark:border-stone-800 text-stone-600 dark:text-stone-400 hover:border-stone-400'
                    }`}
                  >
                    <span 
                      className="w-4 h-4 rounded-full border border-stone-400/50"
                      style={{ backgroundColor: col.hex }} 
                    />
                    <span>{col.name}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Step 4: Straps & Hardware */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-wider text-amber-900 dark:text-amber-400">
                  4. Matière du Harnais
                </label>
                <div className="space-y-2">
                  {[
                    { id: 'leather-tanned', label: 'Cuir Tannage Végétal (+20$)' },
                    { id: 'cotton-webbing', label: 'Sangle Gabardine Épaisse (Inclus)' },
                    { id: 'denim-cross', label: 'Bretelles Denim Assorties (+10$)' }
                  ].map((st) => (
                    <button
                      key={st.id}
                      onClick={() => setConfig(prev => ({ ...prev, strapStyle: st.id as any }))}
                      className={`w-full p-2.5 text-left rounded-lg border text-xs transition-all ${
                        config.strapStyle === st.id
                          ? 'border-amber-800 bg-amber-50/60 dark:bg-amber-950/40 text-stone-900 dark:text-stone-100 font-bold'
                          : 'border-stone-200 dark:border-stone-800 text-stone-600 dark:text-stone-400'
                      }`}
                    >
                      {st.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-wider text-amber-900 dark:text-amber-400">
                  Finition Bouclerie
                </label>
                <div className="space-y-2">
                  {[
                    { id: 'antique-brass', label: 'Laiton Vieilli' },
                    { id: 'matte-black', label: 'Acier Noir Mat' },
                    { id: 'brushed-silver', label: 'Nickel Brossé' }
                  ].map((hw) => (
                    <button
                      key={hw.id}
                      onClick={() => setConfig(prev => ({ ...prev, hardware: hw.id as any }))}
                      className={`w-full p-2.5 text-left rounded-lg border text-xs transition-all ${
                        config.hardware === hw.id
                          ? 'border-amber-800 bg-amber-50/60 dark:bg-amber-950/40 text-stone-900 dark:text-stone-100 font-bold'
                          : 'border-stone-200 dark:border-stone-800 text-stone-600 dark:text-stone-400'
                      }`}
                    >
                      {hw.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Step 5: Utility Pocket Options */}
            <div className="space-y-3">
              <label className="text-xs font-bold uppercase tracking-wider text-amber-900 dark:text-amber-400">
                5. Poches Utilitaires & Passants
              </label>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {[
                  { id: 'chest-pen', label: 'Poche Poitrine Stylo' },
                  { id: 'split-lap', label: 'Double Poche Hanches' },
                  { id: 'towel-loop', label: 'Anneau Torchon' },
                  { id: 'scissor-holder', label: 'Étui Ciseaux Cuir' }
                ].map((pk) => {
                  const isSelected = config.pockets.includes(pk.id as any);
                  return (
                    <button
                      key={pk.id}
                      onClick={() => handleTogglePocket(pk.id as any)}
                      className={`p-2.5 rounded-lg border text-xs font-medium transition-all ${
                        isSelected
                          ? 'border-amber-800 bg-amber-900 text-stone-100'
                          : 'border-stone-200 dark:border-stone-800 text-stone-600 dark:text-stone-400 hover:border-stone-300'
                      }`}
                    >
                      {isSelected ? '✓ ' : '+ '}{pk.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 6: Monogram / Embroidery */}
            <div className="space-y-4 pt-4 border-t border-stone-200 dark:border-stone-800">
              <div className="flex items-center justify-between">
                <label className="text-xs font-bold uppercase tracking-wider text-amber-900 dark:text-amber-400 flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>6. Monogramme Brodé Sur-Mesure (+15$)</span>
                </label>

                <button
                  onClick={() => setConfig(prev => ({
                    ...prev,
                    embroidery: { ...prev.embroidery, enabled: !prev.embroidery.enabled }
                  }))}
                  className="text-xs font-medium text-amber-800 dark:text-amber-400 underline"
                >
                  {config.embroidery.enabled ? 'Retirer la broderie' : 'Ajouter un monogramme'}
                </button>
              </div>

              {config.embroidery.enabled && (
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 bg-stone-50 dark:bg-stone-950 p-4 rounded-xl border border-stone-200 dark:border-stone-800">
                  <div>
                    <label className="text-[11px] text-stone-500 font-semibold">Texte du Monogramme</label>
                    <input
                      type="text"
                      maxLength={12}
                      value={config.embroidery.text}
                      onChange={(e) => setConfig(prev => ({
                        ...prev,
                        embroidery: { ...prev.embroidery, text: e.target.value }
                      }))}
                      placeholder="ex. A. MOREAU"
                      className="w-full mt-1 px-3 py-1.5 text-xs bg-white dark:bg-stone-900 border border-stone-300 dark:border-stone-700 rounded-md text-stone-900 dark:text-stone-100 focus:outline-none focus:ring-1 focus:ring-amber-800 font-mono"
                    />
                  </div>

                  <div>
                    <label className="text-[11px] text-stone-500 font-semibold">Typographie</label>
                    <select
                      value={config.embroidery.font}
                      onChange={(e) => setConfig(prev => ({
                        ...prev,
                        embroidery: { ...prev.embroidery, font: e.target.value as any }
                      }))}
                      className="w-full mt-1 px-2.5 py-1.5 text-xs bg-white dark:bg-stone-900 border border-stone-300 dark:border-stone-700 rounded-md text-stone-900 dark:text-stone-100"
                    >
                      <option value="classic">Serif Classique</option>
                      <option value="modern">Sans-Serif Moderne</option>
                      <option value="handwritten">Manuscrite Cursive</option>
                    </select>
                  </div>

                  <div>
                    <label className="text-[11px] text-stone-500 font-semibold">Couleur du Fil</label>
                    <select
                      value={config.embroidery.threadColor}
                      onChange={(e) => setConfig(prev => ({
                        ...prev,
                        embroidery: { ...prev.embroidery, threadColor: e.target.value as any }
                      }))}
                      className="w-full mt-1 px-2.5 py-1.5 text-xs bg-white dark:bg-stone-900 border border-stone-300 dark:border-stone-700 rounded-md text-stone-900 dark:text-stone-100"
                    >
                      <option value="gold">Fil Or Chaud</option>
                      <option value="cream">Écru Naturel</option>
                      <option value="white">Blanc Pur</option>
                      <option value="black">Noir Charbon</option>
                      <option value="red">Rouge Carmin</option>
                    </select>
                  </div>
                </div>
              )}
            </div>

            {/* Sizing Fit */}
            <div className="space-y-2 pt-2">
              <label className="text-xs font-bold uppercase tracking-wider text-amber-900 dark:text-amber-400">
                Coupe & Taille
              </label>
              <div className="flex items-center gap-3">
                {(['S/M', 'L/XL', 'Custom Fit'] as const).map((sz) => (
                  <button
                    key={sz}
                    onClick={() => setConfig(prev => ({ ...prev, size: sz }))}
                    className={`px-4 py-2 rounded-lg border text-xs font-bold transition-all ${
                      config.size === sz
                        ? 'border-amber-800 bg-amber-900 text-stone-100'
                        : 'border-stone-200 dark:border-stone-800 text-stone-600 dark:text-stone-400'
                    }`}
                  >
                    {sz === 'Custom Fit' ? 'Sur-Mesure' : sz}
                  </button>
                ))}
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
