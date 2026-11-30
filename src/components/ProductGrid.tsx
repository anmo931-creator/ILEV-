import React, { useState, useMemo } from 'react';
import { Check, Sparkles, ArrowUpRight, RotateCcw } from 'lucide-react';
import { Product, ProductCategory, Shade } from '../types/index.ts';
import { PRODUCTS } from '../data/products.ts';
import { ProductCard } from './ProductCard.tsx';
import { useLanguage } from '../i18n/LanguageContext.tsx';
import { localizeProduct } from '../i18n/productTranslations.ts';

interface ProductGridProps {
  selectedCategory: 'all' | ProductCategory;
  onSelectCategory: (cat: 'all' | ProductCategory) => void;
  onSelectProduct: (product: Product, shade: Shade) => void;
  onAddToCart: (product: Product, shade: Shade) => void;
}

type SortKey = 'featured' | 'price-asc' | 'price-desc' | 'rating';

const ORDERED_GROUPS: ProductCategory[] = [
  'lipstick',
  'gloss',
  'lipliner',
  'pouch',
  'dual',
  'set',
];

export const ProductGrid: React.FC<ProductGridProps> = ({
  selectedCategory,
  onSelectCategory,
  onSelectProduct,
  onAddToCart,
}) => {
  const { lang, t } = useLanguage();
  const [sortBy, setSortBy] = useState<SortKey>('featured');

  const dualStarRaw = PRODUCTS.find((p) => p.id === 'ileve-dual-stylo') || PRODUCTS[0];
  const dualStar = localizeProduct(dualStarRaw, lang);
  const [starShadeIdx, setStarShadeIdx] = useState(0);
  const activeStarShade = dualStar.shades[starShadeIdx] || dualStar.shades[0];

  const sortProducts = (items: Product[]): Product[] => {
    const cloned = [...items];
    if (sortBy === 'price-asc') {
      return cloned.sort((a, b) => a.price - b.price);
    }
    if (sortBy === 'price-desc') {
      return cloned.sort((a, b) => b.price - a.price);
    }
    if (sortBy === 'rating') {
      return cloned.sort((a, b) => b.rating - a.rating || b.reviewsCount - a.reviewsCount);
    }
    return cloned;
  };

  const categoryTabs: { id: 'all' | ProductCategory; label: string; count: number }[] = [
    { id: 'all', label: t.catalog.catAll, count: PRODUCTS.length },
    { id: 'lipstick', label: t.catalog.catLipstick, count: PRODUCTS.filter((p) => p.category === 'lipstick').length },
    { id: 'gloss', label: t.catalog.catGloss, count: PRODUCTS.filter((p) => p.category === 'gloss').length },
    { id: 'lipliner', label: t.catalog.catLipliner, count: PRODUCTS.filter((p) => p.category === 'lipliner').length },
    { id: 'pouch', label: t.catalog.catPouch, count: PRODUCTS.filter((p) => p.category === 'pouch').length },
    { id: 'dual', label: t.catalog.catDual, count: PRODUCTS.filter((p) => p.category === 'dual').length },
    { id: 'set', label: t.catalog.catSet, count: PRODUCTS.filter((p) => p.category === 'set').length },
  ];

  const visibleGroups = useMemo(() => {
    const groupsToShow =
      selectedCategory === 'all' ? ORDERED_GROUPS : [selectedCategory];
    return groupsToShow.map((catKey) => ({
      key: catKey,
      meta: t.catalog.groups[catKey],
      items: sortProducts(PRODUCTS.filter((p) => p.category === catKey)),
    }));
  }, [selectedCategory, sortBy, t]);

  return (
    <section id="cataleg" className="py-12 sm:py-16 bg-[#FAF8F5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Catalog Title & Filter Header */}
        <div className="space-y-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#1E1917]/15 pb-6">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#1E1917]">
                {t.catalog.eyebrow}
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-medium text-[#1E1917] mt-1">
                {t.catalog.title}
              </h2>
            </div>

            {/* Sort Control */}
            <div className="flex items-center gap-2.5 self-start md:self-auto">
              <label
                htmlFor="ileve-sort-select"
                className="text-xs font-medium text-[#1E1917]/65 uppercase tracking-wider"
              >
                {t.catalog.sortLabel}
              </label>
              <select
                id="ileve-sort-select"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortKey)}
                className="h-10 px-3.5 bg-[#FAF8F5] border border-[#1E1917]/15 rounded-full text-xs font-medium text-[#1E1917] focus:outline-none focus:border-[#1E1917] cursor-pointer"
              >
                <option value="featured">{t.catalog.sortFeatured}</option>
                <option value="price-asc">{t.catalog.sortAsc}</option>
                <option value="price-desc">{t.catalog.sortDesc}</option>
                <option value="rating">{t.catalog.sortRating}</option>
              </select>
            </div>
          </div>

          {/* 6 Group Selector Bar */}
          <div className="flex flex-wrap items-center gap-2">
            {categoryTabs.map((tab) => {
              const active = selectedCategory === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => onSelectCategory(tab.id)}
                  className={`px-4 py-2 rounded-full text-xs font-semibold tracking-wider uppercase transition-colors cursor-pointer flex items-center gap-2 ${
                    active
                      ? 'bg-[#1E1917] text-[#FAF8F5]'
                      : 'bg-[#FAF8F5] border border-[#1E1917]/15 text-[#1E1917] hover:border-[#1E1917]'
                  }`}
                >
                  <span>{tab.label}</span>
                  <span
                    className={`text-[10px] tabular-nums px-1.5 py-0.5 rounded-full ${
                      active ? 'bg-[#FAF8F5]/20 text-[#FAF8F5]' : 'bg-[#1E1917]/[0.04] text-[#1E1917]/65'
                    }`}
                  >
                    {tab.count}
                  </span>
                </button>
              );
            })}

            {selectedCategory !== 'all' && (
              <button
                type="button"
                onClick={() => onSelectCategory('all')}
                className="px-3.5 py-2 text-xs font-medium text-[#1E1917] hover:text-[#1E1917] inline-flex items-center gap-1.5 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>{t.catalog.backToAllGroups}</span>
              </button>
            )}
          </div>
        </div>

        {/* Featured 2-in-1 Star Product Spotlight (shown in All or Dual view) */}
        {(selectedCategory === 'all' || selectedCategory === 'dual') && (
          <div className="bg-[#FAF8F5] border border-[#1E1917]/15 rounded-2xl p-6 sm:p-8 lg:p-10 shadow-sm grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5 relative aspect-[4/3] rounded-xl overflow-hidden bg-[#1E1917]/[0.04]">
              <img
                src={dualStar.image}
                alt={dualStar.name}
                className="w-full h-full object-cover object-center"
              />
              <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-[#1E1917] text-[#FAF8F5] text-[10px] font-semibold tracking-[0.18em] uppercase">
                {t.catalog.badgeExclusive}
              </span>
            </div>

            <div className="lg:col-span-7 space-y-5">
              <div className="space-y-2">
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#1E1917] flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>{t.catalog.starLabel}</span>
                </p>
                <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#1E1917]">
                  {dualStar.name}
                </h3>
                <p className="text-sm text-[#1E1917]/75 leading-relaxed">
                  {t.catalog.starBody}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-[#1E1917]/80">
                <div className="p-3 bg-[#FAF8F5] rounded-lg border border-[#1E1917]/15">
                  <strong className="text-[#1E1917]">{t.catalog.benefit1Title}</strong>{' '}
                  {t.catalog.benefit1Text}
                </div>
                <div className="p-3 bg-[#FAF8F5] rounded-lg border border-[#1E1917]/15">
                  <strong className="text-[#1E1917]">{t.catalog.benefit2Title}</strong>{' '}
                  {t.catalog.benefit2Text}
                </div>
                <div className="flex items-center gap-2">
                  <Check className="w-3.5 h-3.5 text-[#1E1917] shrink-0" />
                  <span>{t.catalog.benefit3Text}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="w-3.5 h-3.5 text-[#1E1917] shrink-0" />
                  <span>{t.catalog.benefit4Text}</span>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-3 border-t border-[#1E1917]/15">
                <div className="space-y-1.5">
                  <p className="text-xs text-[#1E1917]/65">
                    {t.catalog.selectedShade}{' '}
                    <strong className="text-[#1E1917]">{activeStarShade.name}</strong>
                  </p>
                  <div className="flex items-center gap-2">
                    {dualStar.shades.map((sh, idx) => (
                      <button
                        key={sh.id}
                        type="button"
                        onClick={() => setStarShadeIdx(idx)}
                        aria-label={sh.name}
                        className={`w-6 h-6 rounded-full border transition-transform cursor-pointer ${
                          idx === starShadeIdx
                            ? 'ring-2 ring-offset-2 ring-[#1E1917] scale-110 border-[#FAF8F5]'
                            : 'border-[#1E1917]/15'
                        }`}
                        style={{ backgroundColor: sh.hex }}
                      />
                    ))}
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <div className="text-right tabular-nums mr-1">
                    <span className="block text-[10px] uppercase tracking-wider text-[#1E1917] font-semibold">
                      {t.catalog.specialPrice}
                    </span>
                    <span className="font-serif text-2xl font-semibold text-[#1E1917]">
                      {dualStar.price}€
                    </span>{' '}
                    {dualStar.originalPrice && (
                      <span className="text-xs text-[#1E1917]/45 line-through">
                        {dualStar.originalPrice}€
                      </span>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={() => onAddToCart(dualStar, activeStarShade)}
                    className="px-5 py-3 bg-[#1E1917] hover:bg-[#1E1917]/85 text-[#FAF8F5] text-xs font-semibold uppercase tracking-wider rounded-full transition-colors cursor-pointer"
                  >
                    {t.catalog.addStarBtn}
                  </button>

                  <button
                    type="button"
                    onClick={() => onSelectProduct(dualStar, activeStarShade)}
                    className="px-4 py-3 border border-[#1E1917] hover:bg-[#1E1917] hover:text-[#FAF8F5] text-[#1E1917] text-xs font-semibold uppercase tracking-wider rounded-full transition-colors inline-flex items-center gap-1 cursor-pointer"
                  >
                    <span>{t.catalog.viewTechBtn}</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Separated Groups 01..06 */}
        <div className="space-y-16">
          {visibleGroups.map((group) => (
            <section
              key={group.key}
              id={`group-${group.key}`}
              className="space-y-6 pt-6 border-t border-[#1E1917]/15 first:border-t-0 first:pt-0"
            >
              {/* Distinct Group Header */}
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 bg-[#FAF8F5] border border-[#1E1917]/15 rounded-xl p-5 sm:p-6">
                <div className="space-y-1.5 max-w-2xl">
                  <div className="flex items-center gap-3">
                    <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-[#1E1917] text-[#FAF8F5] font-serif text-sm font-semibold tabular-nums">
                      {group.meta.num}
                    </span>
                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#1E1917]">
                      {group.meta.eyebrow}
                    </p>
                  </div>
                  <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#1E1917]">
                    {group.meta.title}
                  </h3>
                  <p className="text-sm text-[#1E1917]/75 leading-relaxed">{group.meta.desc}</p>
                </div>

                <div className="flex items-center gap-3 shrink-0">
                  <span className="px-3.5 py-1.5 rounded-full bg-[#1E1917]/[0.04] text-[#1E1917] text-xs font-semibold tabular-nums">
                    {group.items.length} {t.catalog.groupItemsWord}
                  </span>
                  {selectedCategory === 'all' && (
                    <button
                      type="button"
                      onClick={() => onSelectCategory(group.key)}
                      className="text-xs font-semibold uppercase tracking-wider text-[#1E1917] hover:text-[#1E1917] transition-colors cursor-pointer"
                    >
                      {t.catalog.viewOnlyGroup} →
                    </button>
                  )}
                </div>
              </div>

              {/* Group Grid (20 items) */}
              {group.items.length === 0 ? (
                <div className="p-8 text-center bg-[#FAF8F5] border border-[#1E1917]/15 rounded-xl">
                  <p className="text-sm text-[#1E1917]/65">{t.catalog.emptyMsg}</p>
                  <button
                    type="button"
                    onClick={() => onSelectCategory('all')}
                    className="mt-3 px-4 py-2 bg-[#1E1917] text-[#FAF8F5] text-xs rounded-full cursor-pointer"
                  >
                    {t.catalog.viewAllBtn}
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
                  {group.items.map((product) => (
                    <ProductCard
                      key={product.id}
                      product={product}
                      onSelectProduct={onSelectProduct}
                      onAddToCart={onAddToCart}
                    />
                  ))}
                </div>
              )}
            </section>
          ))}
        </div>
      </div>
    </section>
  );
};
