import React, { useState, useMemo } from 'react';
import { Search, X } from 'lucide-react';
import { PRODUCTS } from '../data/products.ts';
import { Product, ProductCategory, Shade } from '../types/index.ts';
import { useLanguage } from '../i18n/LanguageContext.tsx';
import { localizeProduct } from '../i18n/productTranslations.ts';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectProduct: (product: Product, shade: Shade) => void;
}

export const SearchModal: React.FC<SearchModalProps> = ({
  isOpen,
  onClose,
  onSelectProduct,
}) => {
  const { lang, t } = useLanguage();
  const [query, setQuery] = useState('');

  const localizedProducts = useMemo(
    () => PRODUCTS.map((p) => localizeProduct(p, lang)),
    [lang]
  );

  const catSearchLabels: Record<ProductCategory, string> = {
    lipstick: `${t.catalog.catLipstick} ${t.card.catLipstick} ${t.catalog.groups.lipstick.title}`,
    gloss: `${t.catalog.catGloss} ${t.card.catGloss} ${t.catalog.groups.gloss.title}`,
    lipliner: `${t.catalog.catLipliner} ${t.card.catLipliner} ${t.catalog.groups.lipliner.title}`,
    pouch: `${t.catalog.catPouch} ${t.card.catPouch} ${t.catalog.groups.pouch.title}`,
    dual: `${t.catalog.catDual} ${t.card.catDual} ${t.catalog.groups.dual.title} 2-en-1 2-in-1`,
    set: `${t.catalog.catSet} ${t.card.catSet} ${t.catalog.groups.set.title}`,
  };

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return localizedProducts.slice(0, 8);
    return localizedProducts
      .filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.frenchSubname.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q) ||
          p.finish.toLowerCase().includes(q) ||
          (p.tag && p.tag.toLowerCase().includes(q)) ||
          catSearchLabels[p.category].toLowerCase().includes(q) ||
          p.shades.some((s) => s.name.toLowerCase().includes(q))
      )
      .slice(0, 16);
  }, [query, localizedProducts, t]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-[#1E1917]/65 backdrop-blur-xs flex items-start justify-center p-4 pt-12 sm:pt-20"
      role="dialog"
      aria-modal="true"
    >
      <div className="bg-[#FAF8F5] border border-[#1E1917]/15 rounded-2xl shadow-2xl max-w-2xl w-full max-h-[80vh] flex flex-col overflow-hidden">
        {/* Search Bar */}
        <div className="p-4 sm:p-5 bg-[#FAF8F5] border-b border-[#1E1917]/15 flex items-center gap-3">
          <Search className="w-5 h-5 text-[#1E1917] shrink-0" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t.search.placeholder}
            className="flex-1 bg-transparent text-sm text-[#1E1917] focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 rounded-full border border-[#1E1917]/15 flex items-center justify-center text-[#1E1917] cursor-pointer"
            aria-label={t.blog.close}
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Suggestion Chips */}
        <div className="px-5 py-3 bg-[#FAF8F5] border-b border-[#1E1917]/15 flex flex-wrap items-center gap-2">
          <span className="text-[11px] uppercase tracking-wider text-[#1E1917]/65">
            {t.search.suggestions}
          </span>
          {t.search.tags.map((tag) => (
            <button
              key={tag}
              type="button"
              onClick={() => setQuery(tag)}
              className="px-2.5 py-1 rounded-full bg-[#FAF8F5] border border-[#1E1917]/15 hover:border-[#1E1917] text-xs text-[#1E1917] cursor-pointer"
            >
              {tag}
            </button>
          ))}
        </div>

        {/* Search Results */}
        <div className="flex-1 overflow-y-auto p-4 space-y-2">
          {results.length === 0 ? (
            <p className="text-sm text-center text-[#1E1917]/65 py-10">
              {t.search.empty} “{query}”
            </p>
          ) : (
            results.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  onSelectProduct(item, item.shades[0]);
                  onClose();
                }}
                className="w-full text-left bg-[#FAF8F5] border border-[#1E1917]/15 hover:border-[#1E1917] rounded-xl p-3 flex items-center gap-3.5 transition-colors cursor-pointer"
              >
                <div className="w-14 h-14 rounded-lg overflow-hidden bg-[#1E1917]/[0.04] shrink-0">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="font-serif text-lg font-semibold text-[#1E1917] truncate">
                    {item.name}
                  </h4>
                  <p className="text-xs text-[#1E1917]/65 truncate">{item.finish}</p>
                </div>
                <span className="font-serif text-lg font-semibold text-[#1E1917] tabular-nums shrink-0">
                  {item.price}€
                </span>
              </button>
            ))
          )}
        </div>
      </div>
    </div>
  );
};
