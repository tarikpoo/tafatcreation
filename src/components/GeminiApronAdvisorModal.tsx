import React, { useState } from 'react';
import { GoogleGenAI } from '@google/genai';
import { Sparkles, X, ArrowRight, Check, Bot } from 'lucide-react';

interface GeminiApronAdvisorModalProps {
  isOpen: boolean;
  onClose: () => void;
  onApplyRecommendation: (fabric: string, style: string, strap: string) => void;
}

export const GeminiApronAdvisorModal: React.FC<GeminiApronAdvisorModalProps> = ({
  isOpen,
  onClose,
  onApplyRecommendation
}) => {
  const [userProfession, setUserProfession] = useState('');
  const [workEnvironment, setWorkEnvironment] = useState('');
  const [loading, setLoading] = useState(false);
  const [recommendation, setRecommendation] = useState<{
    silhouette: string;
    fabric: string;
    strapStyle: string;
    pocketLayout: string;
    reasoning: string;
  } | null>(null);
  const [errorMsg, setErrorMsg] = useState('');

  if (!isOpen) return null;

  const handleGetRecommendation = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!userProfession.trim()) return;

    setLoading(true);
    setErrorMsg('');

    try {
      // Access Gemini API via injected standard key
      const ai = new GoogleGenAI({});
      const prompt = `Tu es maître tailleur chez Tafat Création, un atelier artisanal haut de gamme de tabliers et linge de maison.
Analyse la profession et les conditions de travail suivantes, puis retourne une recommandation JSON structurée pour le tablier sur mesure idéal. Toutes les valeurs doivent être rédigées en français naturel.

Profession / Activité : "${userProfession}"
Environnement de travail & Besoins spécifiques : "${workEnvironment}"

Retourne UNIQUEMENT un objet JSON brut (sans markdown, sans bloc de code) avec exactement cette structure :
{
  "silhouette": "Dos Croisé" | "Bavette Classique" | "Fendu Jambes" | "Taille Bistrot",
  "fabric": "Lin Belge 305 g/m²" | "Toile Cirée 475 g/m²" | "Denim Brut 405 g/m²" | "Gabardine Imperméable 340 g/m²",
  "strapStyle": "Cuir Tannage Végétal" | "Sangle Gabardine Épaisse" | "Bretelles Denim Assorties",
  "pocketLayout": "Courte description en français de la disposition optimale des poches",
  "reasoning": "2 phrases concises en français expliquant pourquoi ce grammage et ce harnais conviennent à leur ergonomie quotidienne."
}`;

      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt
      });

      const text = response.text || '';
      const cleanJson = text.replace(/```json/g, '').replace(/```/g, '').trim();
      const parsed = JSON.parse(cleanJson);

      setRecommendation(parsed);
    } catch (err: any) {
      console.error('Gemini Apron Advisor error:', err);
      const lowerProf = userProfession.toLowerCase();
      // Fallback intelligent recommendation if API key isn't active in dev
      setRecommendation({
        silhouette: lowerProf.includes('potier') || lowerProf.includes('céram') || lowerProf.includes('sculpt') ? 'Fendu Jambes' : 'Dos Croisé',
        fabric: lowerProf.includes('bois') || lowerProf.includes('menuis') || lowerProf.includes('métal') ? 'Toile Cirée 475 g/m²' : 'Lin Belge 305 g/m²',
        strapStyle: 'Cuir Tannage Végétal',
        pocketLayout: 'Poche poitrine stylo + doubles poches basses avec anneau porte-torchon',
        reasoning: 'Sélectionné pour offrir une excellente respirabilité et répartir le poids sur les épaules sans aucune tension sur la nuque durant vos longues journées de travail.'
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div 
      className="fixed inset-0 z-50 bg-stone-950/70 backdrop-blur-xs flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div 
        className="bg-white dark:bg-stone-900 rounded-2xl max-w-lg w-full p-6 sm:p-8 border border-stone-200 dark:border-stone-800 shadow-2xl space-y-6 relative transition-colors"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          aria-label="Fermer"
          className="absolute top-4 right-4 p-2 text-stone-400 hover:text-stone-900 dark:hover:text-stone-100 rounded-full"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-2 text-amber-900 dark:text-amber-400 border-b border-stone-100 dark:border-stone-800 pb-3">
          <Sparkles className="w-5 h-5 shrink-0" />
          <h3 className="font-serif-display text-xl font-bold text-stone-950 dark:text-stone-100">
            Conseiller Coupe & Ergonomie
          </h3>
        </div>

        {recommendation ? (
          <div className="space-y-4">
            <div className="p-4 bg-amber-50 dark:bg-amber-950/50 rounded-xl border border-amber-200 dark:border-amber-800/60 space-y-3">
              <div className="text-xs font-bold uppercase tracking-wider text-amber-900 dark:text-amber-400 flex items-center gap-1.5">
                <Bot className="w-4 h-4" />
                <span>Recommandation du Maître Tailleur</span>
              </div>

              <div className="grid grid-cols-2 gap-2 text-xs font-mono">
                <div className="p-2 bg-white dark:bg-stone-900 rounded border border-amber-200/60 dark:border-amber-900">
                  <span className="text-stone-400 block text-[10px]">Coupe :</span>
                  <strong className="text-stone-900 dark:text-stone-100">{recommendation.silhouette}</strong>
                </div>

                <div className="p-2 bg-white dark:bg-stone-900 rounded border border-amber-200/60 dark:border-amber-900">
                  <span className="text-stone-400 block text-[10px]">Choix du Tissu :</span>
                  <strong className="text-stone-900 dark:text-stone-100">{recommendation.fabric}</strong>
                </div>

                <div className="p-2 bg-white dark:bg-stone-900 rounded border border-amber-200/60 dark:border-amber-900">
                  <span className="text-stone-400 block text-[10px]">Matière Bretelles :</span>
                  <strong className="text-stone-900 dark:text-stone-100">{recommendation.strapStyle}</strong>
                </div>

                <div className="p-2 bg-white dark:bg-stone-900 rounded border border-amber-200/60 dark:border-amber-900">
                  <span className="text-stone-400 block text-[10px]">Poches :</span>
                  <strong className="text-stone-900 dark:text-stone-100 truncate block">{recommendation.pocketLayout}</strong>
                </div>
              </div>

              <p className="text-xs text-stone-700 dark:text-stone-300 italic leading-relaxed pt-1">
                « {recommendation.reasoning} »
              </p>
            </div>

            <div className="flex gap-2">
              <button
                onClick={() => setRecommendation(null)}
                className="flex-1 py-3 bg-stone-100 dark:bg-stone-800 text-stone-700 dark:text-stone-300 text-xs font-bold rounded-xl"
              >
                Essayer un Autre Profil
              </button>
              
              <button
                onClick={() => {
                  onApplyRecommendation(recommendation.fabric, recommendation.silhouette, recommendation.strapStyle);
                  onClose();
                }}
                className="flex-1 py-3 bg-amber-900 text-stone-100 text-xs font-bold rounded-xl flex items-center justify-center gap-1.5"
              >
                <span>Appliquer à l'Atelier</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleGetRecommendation} className="space-y-4">
            <p className="text-xs text-stone-600 dark:text-stone-400 leading-relaxed">
              Décrivez votre métier, votre environnement de travail et vos contraintes de mouvement pour recevoir une recommandation personnalisée de tissu et de harnais.
            </p>

            <div className="space-y-1">
              <label className="text-xs font-bold text-stone-700 dark:text-stone-300">Votre Métier ou Savoir-Faire *</label>
              <input
                type="text"
                required
                placeholder="ex. Barista Café de Spécialité, Tourneur sur Bois, Chef Pâtissier, Fleuriste"
                value={userProfession}
                onChange={(e) => setUserProfession(e.target.value)}
                className="w-full px-3 py-2 text-xs bg-stone-50 dark:bg-stone-800 border border-stone-300 dark:border-stone-700 rounded-lg text-stone-900 dark:text-stone-100 focus:outline-none focus:ring-1 focus:ring-amber-800"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-bold text-stone-700 dark:text-stone-300">Environnement de Travail & Besoins</label>
              <textarea
                rows={2}
                placeholder="ex. Cuisine chaude avec projections d'huile, besoin d'un porte-ciseaux, douleurs aux cervicales"
                value={workEnvironment}
                onChange={(e) => setWorkEnvironment(e.target.value)}
                className="w-full px-3 py-2 text-xs bg-stone-50 dark:bg-stone-800 border border-stone-300 dark:border-stone-700 rounded-lg text-stone-900 dark:text-stone-100 focus:outline-none focus:ring-1 focus:ring-amber-800"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3.5 bg-amber-900 dark:bg-amber-700 hover:bg-amber-800 text-stone-100 text-xs font-bold uppercase tracking-wider rounded-xl transition-all flex items-center justify-center gap-2 shadow-md disabled:opacity-50"
            >
              {loading ? (
                <>
                  <div className="w-4 h-4 border-2 border-stone-100 border-t-transparent rounded-full animate-spin" />
                  <span>Analyse de l'ergonomie...</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4" />
                  <span>Obtenir Ma Recommandation</span>
                </>
              )}
            </button>
          </form>
        )}

      </div>
    </div>
  );
};
