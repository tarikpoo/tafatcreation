import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { ShopCatalog } from './components/ShopCatalog';
import { CustomApronStudio } from './components/CustomApronStudio';
import { QuickViewModal } from './components/QuickViewModal';
import { B2BWholesale } from './components/B2BWholesale';
import { StorySection } from './components/StorySection';
import { Footer } from './components/Footer';
import { GeminiApronAdvisorModal } from './components/GeminiApronAdvisorModal';
import { ApronProduct, CatalogFilter } from './types/apron';
import { PRODUCTS } from './data/products';
import { WhatsAppIcon, WHATSAPP_DISPLAY_NUMBER, buildWhatsAppHref } from './components/WhatsAppIcon';

export default function App() {
  const [activeTab, setActiveTab] = useState<string>('catalog');
  const [catalogFilter, setCatalogFilter] = useState<CatalogFilter>('all');
  const [isAiAdvisorOpen, setIsAiAdvisorOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState<ApronProduct | null>(null);
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const handleNavigate = (tab: string, filter?: CatalogFilter, scrollTarget?: string | boolean) => {
    setActiveTab(tab);
    if (filter !== undefined) {
      setCatalogFilter(filter);
    }
    const targetId = scrollTarget === true ? 'catalog' : typeof scrollTarget === 'string' ? scrollTarget : null;
    if (targetId) {
      requestAnimationFrame(() => {
        setTimeout(() => {
          const el = document.getElementById(targetId);
          if (el) el.scrollIntoView({ behavior: 'smooth' });
        }, 40);
      });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  // Handle dark mode toggle on html root
  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  return (
    <div className="min-h-screen bg-stone-50 dark:bg-stone-900 text-stone-900 dark:text-stone-100 font-sans transition-colors flex flex-col justify-between">
      <div>
        {/* Top Bar Header */}
        <Header
          activeTab={activeTab}
          catalogFilter={catalogFilter}
          onNavigate={handleNavigate}
          isDarkMode={isDarkMode}
          setIsDarkMode={setIsDarkMode}
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
        />

        {/* Hero Banner (Shown when on Catalog or default turn) */}
        {activeTab === 'catalog' && (
          <Hero
            onExploreCatalog={(filter = 'all') => handleNavigate('catalog', filter, true)}
            onQuickViewProductId={(productId) => {
              const found = PRODUCTS.find((p) => p.id === productId);
              if (found) setQuickViewProduct(found);
            }}
            onOpenCustomStudio={() => handleNavigate('custom-studio')}
            onOpenAiAdvisor={() => setIsAiAdvisorOpen(true)}
          />
        )}

        {/* Main View Router */}
        <main className="min-h-[60vh]">
          {activeTab === 'catalog' && (
            <>
              <ShopCatalog
                catalogFilter={catalogFilter}
                setCatalogFilter={setCatalogFilter}
                onQuickView={(p) => setQuickViewProduct(p)}
                onOpenCustomStudio={() => handleNavigate('custom-studio')}
                searchQuery={searchQuery}
              />
              <StorySection />
            </>
          )}

          {activeTab === 'custom-studio' && (
            <CustomApronStudio />
          )}

          {activeTab === 'b2b' && <B2BWholesale />}

          {activeTab === 'story' && <StorySection />}
        </main>
      </div>

      {/* Footer */}
      <Footer onNavigate={handleNavigate} />

      {/* Quick View Modal */}
      {quickViewProduct && (
        <QuickViewModal
          key={quickViewProduct.id}
          product={quickViewProduct}
          onClose={() => setQuickViewProduct(null)}
        />
      )}

      {/* Floating WhatsApp Call-to-Action */}
      <a
        href={buildWhatsAppHref()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Contacter Tafat Création sur WhatsApp au ${WHATSAPP_DISPLAY_NUMBER}`}
        className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-30 h-11 px-3.5 sm:px-4 rounded-full bg-[#143321] hover:bg-[#1c452d] dark:bg-stone-900 dark:hover:bg-stone-800 text-[#FAF8F3] border border-[#A67C32]/60 shadow-lg flex items-center gap-2 text-xs font-semibold whitespace-nowrap transition-transform duration-150 hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#25D366]"
      >
        <WhatsAppIcon className="w-4 h-4 text-[#25D366] shrink-0" />
        <span className="hidden sm:inline">
          WhatsApp · <span className="font-mono tabular-nums text-[#E3C582]">{WHATSAPP_DISPLAY_NUMBER}</span>
        </span>
      </a>

      {/* Gemini AI Smart Advisor Modal */}
      <GeminiApronAdvisorModal
        isOpen={isAiAdvisorOpen}
        onClose={() => setIsAiAdvisorOpen(false)}
        onApplyRecommendation={(fabric, style, strap) => {
          setActiveTab('custom-studio');
        }}
      />
    </div>
  );
}
