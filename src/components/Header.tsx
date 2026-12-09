import React from 'react';
import { Search, Sun, Moon, Menu, X } from 'lucide-react';
import { CatalogFilter } from '../types/apron';

interface HeaderProps {
  activeTab: string;
  catalogFilter: CatalogFilter;
  onNavigate: (tab: string, filter?: CatalogFilter, scrollTarget?: string | boolean) => void;
  isDarkMode: boolean;
  setIsDarkMode: (dark: boolean) => void;
  searchQuery: string;
  setSearchQuery: (q: string) => void;
}

interface NavItem {
  key: string;
  label: string;
  tab: string;
  filter?: CatalogFilter;
  scrollTarget?: string;
}

export const Header: React.FC<HeaderProps> = ({
  activeTab,
  catalogFilter,
  onNavigate,
  isDarkMode,
  setIsDarkMode,
  searchQuery,
  setSearchQuery
}) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false);
  const [isSearchVisible, setIsSearchVisible] = React.useState(false);
  const [focusedSection, setFocusedSection] = React.useState<string | null>(null);

  const navItems: NavItem[] = [
    { key: 'all', label: 'Collections', tab: 'catalog', filter: 'all' },
    { key: 'cuisine', label: 'Tabliers & Cuisine', tab: 'catalog', filter: 'cuisine', scrollTarget: 'catalog' },
    { key: 'table', label: 'Linge de Table', tab: 'catalog', filter: 'table', scrollTarget: 'catalog' },
    { key: 'about', label: 'À Propos', tab: 'catalog', scrollTarget: 'about' }
  ];

  const isItemActive = (item: NavItem) => {
    if (item.key === 'about') {
      return activeTab === 'story' || (activeTab === 'catalog' && focusedSection === 'about');
    }
    if (item.tab === 'catalog') {
      return (
        activeTab === 'catalog' &&
        focusedSection !== 'about' &&
        catalogFilter === (item.filter || 'all')
      );
    }
    return activeTab === item.tab;
  };

  const handleNavClick = (item: NavItem) => {
    setFocusedSection(item.key === 'about' ? 'about' : null);
    onNavigate(item.tab, item.filter, item.scrollTarget);
    setIsMobileMenuOpen(false);
  };

  const handleSearchChange = (value: string) => {
    setSearchQuery(value);
    if (value.trim() && activeTab !== 'catalog') {
      setFocusedSection(null);
      onNavigate('catalog', 'all', 'catalog');
    }
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-[#FAF8F3]/95 dark:bg-stone-950/95 backdrop-blur-md border-b border-stone-200/90 dark:border-stone-800 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Bar 3-Zone Contract */}
        <div className="flex items-center justify-between h-16 sm:h-20 gap-6 lg:gap-8">
          
          {/* Zone 1: Brand Logo */}
          <button
            type="button"
            onClick={() => {
              setFocusedSection(null);
              onNavigate('catalog', 'all', false);
            }}
            aria-label="Accueil Tafat Création"
            className="flex items-center shrink-0 min-h-[44px] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#143321] dark:focus-visible:ring-amber-400 rounded-md"
          >
            <img
              src="/src/assets/images/tafat_creation_logo_bold_1796491264937.jpg"
              alt="Tafat Création – Linge de table et couture"
              referrerPolicy="no-referrer"
              className="h-12 sm:h-16 w-auto object-contain rounded-md"
            />
          </button>

          {/* Zone 2: 5 concise single-line text navigation links */}
          <nav
            aria-label="Navigation principale"
            className="hidden lg:flex items-center gap-6 xl:gap-8 font-medium text-sm text-stone-700 dark:text-stone-300"
          >
            {navItems.map((item) => {
              const active = isItemActive(item);
              return (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => handleNavClick(item)}
                  aria-current={active ? 'page' : undefined}
                  className={`group relative py-2 transition-colors duration-150 whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#143321] dark:focus-visible:ring-amber-400 rounded-sm ${
                    active
                      ? 'text-[#143321] dark:text-amber-300 font-semibold'
                      : 'hover:text-[#143321] dark:hover:text-stone-100'
                  }`}
                >
                  <span>{item.label}</span>
                  <span
                    aria-hidden="true"
                    className={`absolute bottom-0 left-0 right-0 h-[2px] rounded-full transition-transform duration-200 origin-left ${
                      active
                        ? 'bg-[#A67C32] dark:bg-amber-400 scale-x-100'
                        : 'bg-stone-400/70 dark:bg-stone-500 scale-x-0 group-hover:scale-x-100'
                    }`}
                  />
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Search, Theme & Primary Cart Action */}
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            {/* Search Toggle */}
            <div className="relative">
              {isSearchVisible ? (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    setFocusedSection(null);
                    onNavigate('catalog', 'all', 'catalog');
                  }}
                  className="flex items-center bg-white dark:bg-stone-900 border border-stone-300 dark:border-stone-700 rounded-lg px-3 h-10 transition-colors shadow-2xs"
                >
                  <Search className="w-4 h-4 text-stone-500 mr-2 shrink-0" />
                  <input
                    type="text"
                    placeholder="Tablier, nappe, Foudha..."
                    value={searchQuery}
                    onChange={(e) => handleSearchChange(e.target.value)}
                    className="bg-transparent border-none text-xs text-stone-900 dark:text-stone-100 placeholder:text-stone-400 focus:outline-none w-32 sm:w-44"
                    autoFocus
                  />
                  <button
                    type="button"
                    aria-label="Fermer la recherche"
                    onClick={() => {
                      setIsSearchVisible(false);
                      setSearchQuery('');
                    }}
                    className="text-stone-400 hover:text-stone-700 dark:hover:text-stone-200 ml-1 p-1"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </form>
              ) : (
                <button
                  type="button"
                  onClick={() => setIsSearchVisible(true)}
                  aria-label="Rechercher dans le catalogue"
                  className="w-10 h-10 flex items-center justify-center text-stone-700 dark:text-stone-300 hover:text-[#143321] dark:hover:text-stone-100 rounded-lg hover:bg-stone-200/60 dark:hover:bg-stone-800 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#143321]"
                >
                  <Search className="w-4 h-4" />
                </button>
              )}
            </div>

            {/* Light/Dark Mode Toggle */}
            <button
              type="button"
              onClick={() => setIsDarkMode(!isDarkMode)}
              aria-label={isDarkMode ? 'Passer au thème clair' : 'Passer au thème sombre'}
              className="w-10 h-10 flex items-center justify-center text-stone-700 dark:text-stone-300 hover:text-[#143321] dark:hover:text-stone-100 rounded-lg hover:bg-stone-200/60 dark:hover:bg-stone-800 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#143321]"
            >
              {isDarkMode ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4" />}
            </button>

            {/* Mobile / Tablet Menu Toggle */}
            <button
              type="button"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-label={isMobileMenuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
              aria-expanded={isMobileMenuOpen}
              className="lg:hidden w-11 h-11 flex items-center justify-center text-stone-800 dark:text-stone-200 hover:bg-stone-200/60 dark:hover:bg-stone-800 rounded-lg transition-colors"
            >
              {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>

        </div>

        {/* Mobile / Tablet Dropdown Navigation */}
        {isMobileMenuOpen && (
          <nav
            aria-label="Navigation mobile"
            className="lg:hidden border-t border-stone-200 dark:border-stone-800 py-3 space-y-1 bg-[#FAF8F3] dark:bg-stone-950"
          >
            {navItems.map((item) => {
              const active = isItemActive(item);
              return (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => handleNavClick(item)}
                  className={`w-full text-left px-3 py-2.5 min-h-[44px] text-sm rounded-lg transition-colors flex items-center justify-between ${
                    active
                      ? 'bg-[#143321]/10 dark:bg-amber-950/50 text-[#143321] dark:text-amber-300 font-semibold'
                      : 'text-stone-700 dark:text-stone-300 hover:bg-stone-200/50 dark:hover:bg-stone-800 font-medium'
                  }`}
                >
                  <span>{item.label}</span>
                  {active && (
                    <span className="w-1.5 h-1.5 rounded-full bg-[#A67C32] dark:bg-amber-400" aria-hidden="true" />
                  )}
                </button>
              );
            })}
          </nav>
        )}
      </div>
    </header>
  );
};
