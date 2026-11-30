import React, { useState, useRef, useEffect } from 'react';
import { Search, ShoppingBag, Menu, X, Globe, ChevronDown, Check } from 'lucide-react';
import { PageId } from '../types/index.ts';
import { IleveLogo } from './IleveLogo.tsx';
import { useLanguage } from '../i18n/LanguageContext.tsx';
import { LANGUAGES } from '../i18n/translations.ts';

interface NavbarProps {
  activePage: PageId;
  onNavigate: (page: PageId) => void;
  cartCount: number;
  onOpenCart: () => void;
  onOpenSearch: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activePage,
  onNavigate,
  cartCount,
  onOpenCart,
  onOpenSearch,
}) => {
  const { lang, setLang, t } = useLanguage();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [langDropdownOpen, setLangDropdownOpen] = useState(false);
  const langDropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (
        langDropdownRef.current &&
        !langDropdownRef.current.contains(e.target as Node)
      ) {
        setLangDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const navItems: { id: PageId; label: string }[] = [
    { id: 'inici', label: t.nav.home },
    { id: 'cataleg', label: t.nav.catalog },
    { id: 'quisom', label: t.nav.about },
    { id: 'blog', label: t.nav.blog },
    { id: 'tracking', label: t.nav.tracking },
    { id: 'contacte', label: t.nav.contact },
  ];

  const handleSelectPage = (page: PageId) => {
    onNavigate(page);
    setMobileOpen(false);
  };

  const currentLang = LANGUAGES.find((l) => l.code === lang) || LANGUAGES[0];

  return (
    <header className="sticky top-0 z-40 w-full bg-[#FAF8F5]/95 backdrop-blur-md border-b border-[#1E1917]/15">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 h-16 sm:h-18 flex items-center justify-between gap-2 sm:gap-4 lg:gap-8">
        {/* Top-left: Single-line ILEVÉ Brand Wordmark */}
        <button
          type="button"
          onClick={() => handleSelectPage('inici')}
          className="flex items-center text-left whitespace-nowrap shrink-0 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1E1917] rounded-sm py-1"
          aria-label={t.nav.homeAria}
        >
          <IleveLogo variant="dark" size="responsive" />
        </button>

        {/* Center: Clean Single-Line Navigation Menu (Desktop lg+) */}
        <nav
          className="hidden lg:flex items-center gap-6 xl:gap-8 text-sm font-medium text-[#1E1917]/65"
          aria-label={t.nav.mainNavAria}
        >
          {navItems.map((item) => {
            const isActive = activePage === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelectPage(item.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`relative py-2 whitespace-nowrap shrink-0 transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1E1917] rounded-sm ${
                  isActive
                    ? 'text-[#1E1917] font-semibold'
                    : 'text-[#1E1917]/65 hover:text-[#1E1917]'
                }`}
              >
                <span>{item.label}</span>
                {isActive && (
                  <span
                    className="absolute left-0 right-0 -bottom-0.5 h-0.5 bg-[#1E1917]"
                    aria-hidden="true"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Right Utility Cluster: Search + Language Dropdown beside Search + Bag + Mobile/Tablet Menu */}
        <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
          {/* Search Trigger */}
          <button
            type="button"
            onClick={onOpenSearch}
            className="w-9 h-9 sm:w-10 sm:h-10 flex items-center justify-center rounded-full border border-[#1E1917]/15 bg-[#FAF8F5] hover:border-[#1E1917] text-[#1E1917] transition-colors cursor-pointer shrink-0"
            aria-label={t.nav.searchTitle}
            title={t.nav.searchTitle}
          >
            <Search className="w-4 h-4 stroke-[1.75]" />
          </button>

          {/* Language Dropdown next to Search Icon */}
          <div className="relative" ref={langDropdownRef}>
            <button
              type="button"
              onClick={() => setLangDropdownOpen((prev) => !prev)}
              aria-expanded={langDropdownOpen}
              aria-haspopup="listbox"
              aria-label={t.nav.languageLabel}
              className="h-9 sm:h-10 px-2 sm:px-3 flex items-center gap-1 sm:gap-1.5 rounded-full border border-[#1E1917]/15 bg-[#FAF8F5] hover:border-[#1E1917] text-[#1E1917] text-xs font-semibold tracking-wider uppercase transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <Globe className="hidden sm:inline w-3.5 h-3.5 text-[#1E1917]" />
              <span>{currentLang.label}</span>
              <ChevronDown
                className={`w-3.5 h-3.5 text-[#1E1917]/65 transition-transform duration-200 ${
                  langDropdownOpen ? 'rotate-180' : ''
                }`}
              />
            </button>

            {langDropdownOpen && (
              <div
                role="listbox"
                aria-label={t.nav.languageLabel}
                className="absolute right-0 mt-2 w-40 bg-[#FAF8F5] border border-[#1E1917]/15 rounded-xl shadow-xl py-1.5 z-50"
              >
                {LANGUAGES.map((item) => {
                  const selected = item.code === lang;
                  return (
                    <button
                      key={item.code}
                      type="button"
                      role="option"
                      aria-selected={selected}
                      onClick={() => {
                        setLang(item.code);
                        setLangDropdownOpen(false);
                      }}
                      className={`w-full px-3.5 py-2.5 text-left text-xs flex items-center justify-between transition-colors cursor-pointer ${
                        selected
                          ? 'bg-[#FAF8F5] text-[#1E1917] font-semibold'
                          : 'text-[#1E1917] hover:bg-[#FAF8F5]'
                      }`}
                    >
                      <span className="flex items-center gap-2">
                        <span className="font-semibold uppercase w-6">{item.label}</span>
                        <span className="text-[#1E1917]/65 font-normal">{item.nativeName}</span>
                      </span>
                      {selected && <Check className="w-3.5 h-3.5 text-[#1E1917]" />}
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* Shopping Bag */}
          <button
            type="button"
            onClick={onOpenCart}
            className="h-9 sm:h-10 px-2.5 sm:px-3.5 flex items-center gap-1.5 sm:gap-2 rounded-full bg-[#1E1917] hover:bg-[#1E1917] text-[#FAF8F5] text-xs font-medium tracking-wider uppercase transition-colors cursor-pointer whitespace-nowrap shrink-0"
            aria-label={t.nav.bag}
          >
            <ShoppingBag className="w-4 h-4 stroke-[1.75]" />
            <span className="hidden sm:inline">{t.nav.bag}</span>
            <span className="inline-flex items-center justify-center min-w-[20px] h-5 px-1.5 rounded-full bg-[#FAF8F5] text-[#1E1917] text-[11px] font-bold tabular-nums">
              {cartCount}
            </span>
          </button>

          {/* Mobile & Tablet Menu Toggle (shown below lg so 768px tablets never clip!) */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden w-10 h-10 flex items-center justify-center rounded-lg border border-[#1E1917]/15 text-[#1E1917] hover:bg-[#1E1917]/[0.04] transition-colors cursor-pointer shrink-0"
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? t.nav.closeMenuAria : t.nav.openMenuAria}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Responsive Mobile & Tablet Navigation Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-[#FAF8F5] border-t border-[#1E1917]/15 px-4 py-4 space-y-3 shadow-xl max-h-[calc(100dvh-4rem)] overflow-y-auto">
          <nav className="flex flex-col space-y-1" aria-label={t.nav.mobileNavAria}>
            {navItems.map((item) => {
              const isActive = activePage === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleSelectPage(item.id)}
                  className={`w-full text-left px-4 py-3 rounded-lg text-sm font-medium transition-colors min-h-[44px] flex items-center justify-between cursor-pointer ${
                    isActive
                      ? 'bg-[#1E1917] text-[#FAF8F5]'
                      : 'text-[#1E1917] hover:bg-[#1E1917]/[0.04]'
                  }`}
                >
                  <span>{item.label}</span>
                  {isActive && (
                    <span className="text-[11px] uppercase tracking-wider text-[#FAF8F5]">
                      ●
                    </span>
                  )}
                </button>
              );
            })}
          </nav>

          {/* Mobile Language Selector Strip */}
          <div className="pt-2 border-t border-[#1E1917]/15 flex items-center justify-between gap-2">
            <span className="text-xs font-medium text-[#1E1917]/65">{t.nav.languageLabel}:</span>
            <div className="flex items-center gap-1.5">
              {LANGUAGES.map((item) => {
                const selected = item.code === lang;
                return (
                  <button
                    key={item.code}
                    type="button"
                    onClick={() => setLang(item.code)}
                    className={`px-3 py-1.5 rounded-full text-xs font-semibold uppercase transition-colors cursor-pointer ${
                      selected
                        ? 'bg-[#1E1917] text-[#FAF8F5]'
                        : 'bg-[#FAF8F5] border border-[#1E1917]/15 text-[#1E1917]'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="pt-2 border-t border-[#1E1917]/15">
            <button
              type="button"
              onClick={() => handleSelectPage('contacte')}
              className="w-full py-3 px-4 bg-[#1E1917] hover:bg-[#1E1917]/85 text-[#FAF8F5] text-xs font-semibold tracking-wider uppercase rounded-lg transition-colors min-h-[44px] cursor-pointer"
            >
              {t.nav.ctaQuote}
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
