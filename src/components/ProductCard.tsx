import React, { useState } from 'react';
import { Eye, Plus, Star, Check } from 'lucide-react';
import { Product, Shade, ProductCategory } from '../types/index.ts';
import { useLanguage } from '../i18n/LanguageContext.tsx';
import { localizeProduct } from '../i18n/productTranslations.ts';

interface ProductCardProps {
  product: Product;
  onSelectProduct: (product: Product, shade: Shade) => void;
  onAddToCart: (product: Product, shade: Shade) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  onSelectProduct,
  onAddToCart,
}) => {
  const { lang, t } = useLanguage();
  const localized = localizeProduct(product, lang);
  const [selectedShade, setSelectedShade] = useState<Shade>(localized.shades[0]);
  const [hovered, setHovered] = useState(false);
  const [justAdded, setJustAdded] = useState(false);

  const categoryLabelMap: Record<ProductCategory, string> = {
    dual: t.card.catDual,
    lipstick: t.card.catLipstick,
    lipliner: t.card.catLipliner,
    gloss: t.card.catGloss,
    pouch: t.card.catPouch,
    set: t.card.catSet,
  };

  // Sync active shade description if language changes while preserving exact shade.name
  const currentShade =
    localized.shades.find((s) => s.id === selectedShade.id) || localized.shades[0];

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.stopPropagation();
    onAddToCart(localized, currentShade);
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1200);
  };

  const displayImg =
    hovered && localized.secondaryImage ? localized.secondaryImage : localized.image;

  return (
    <article
      onClick={() => onSelectProduct(localized, currentShade)}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="group bg-[#FAF8F5] border border-[#1E1917]/15 hover:border-[#1E1917] rounded-xl overflow-hidden flex flex-col transition-all duration-300 hover:shadow-lg cursor-pointer"
    >
      {/* Image Box */}
      <div className="relative aspect-[4/4.3] w-full bg-[#1E1917]/[0.04] overflow-hidden">
        <img
          src={displayImg}
          alt={localized.name}
          loading="lazy"
          className="w-full h-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-105"
        />

        {/* Quick View Button */}
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onSelectProduct(localized, currentShade);
          }}
          className="absolute top-3 right-3 w-9 h-9 rounded-full bg-[#FAF8F5]/90 hover:bg-[#1E1917] text-[#1E1917] hover:text-[#FAF8F5] flex items-center justify-center shadow-sm transition-colors opacity-90 sm:opacity-0 sm:group-hover:opacity-100 cursor-pointer"
          aria-label={t.card.quickView}
          title={t.card.quickView}
        >
          <Eye className="w-4 h-4" />
        </button>

        {localized.refillable && (
          <span className="absolute bottom-3 left-3 px-2.5 py-1 rounded-full bg-[#1E1917]/85 text-[#FAF8F5] text-[10px] font-medium tracking-wider uppercase backdrop-blur-xs">
            {t.card.refillable}
          </span>
        )}
      </div>

      {/* Product Body */}
      <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between space-y-3">
        <div className="space-y-1.5">
          <div className="flex items-center justify-between gap-2 text-[11px] uppercase tracking-[0.14em] text-[#1E1917] font-semibold">
            <span className="truncate">{categoryLabelMap[localized.category]}</span>
            <span className="inline-flex items-center gap-1 text-[#1E1917]/65 font-medium tabular-nums shrink-0">
              <Star className="w-3 h-3 fill-[#1E1917] text-[#1E1917]" />
              {localized.rating.toFixed(1)}
            </span>
          </div>

          <h3 className="font-serif text-lg sm:text-xl font-semibold text-[#1E1917] leading-snug group-hover:text-[#1E1917] transition-colors">
            {localized.name}
          </h3>

          <p className="text-xs text-[#1E1917]/65 line-clamp-2 leading-relaxed">
            {localized.description}
          </p>
        </div>

        <div className="pt-2 space-y-3 border-t border-[#1E1917]/10">
          {/* Shades / Finishes */}
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-1.5 flex-wrap">
              {localized.shades.map((shade) => {
                const isSelected = shade.id === currentShade.id;
                return (
                  <button
                    key={shade.id}
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedShade(shade);
                    }}
                    title={`${shade.name} (${shade.code})`}
                    aria-label={`${shade.name} ${shade.code}`}
                    className={`w-5 h-5 rounded-full border transition-transform cursor-pointer ${
                      isSelected
                        ? 'ring-2 ring-offset-2 ring-[#1E1917] scale-110 border-[#FAF8F5]'
                        : 'border-[#1E1917]/15 hover:scale-105'
                    }`}
                    style={{ backgroundColor: shade.hex }}
                  />
                );
              })}
            </div>
            <span className="text-[11px] text-[#1E1917]/65 truncate max-w-[125px]">
              {currentShade.name}
            </span>
          </div>

          {/* Price + Quick Add Button */}
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-baseline gap-1.5 tabular-nums">
              <span className="font-serif text-xl font-semibold text-[#1E1917]">
                {localized.price}€
              </span>
              {localized.originalPrice && (
                <span className="text-xs text-[#1E1917]/45 line-through">
                  {localized.originalPrice}€
                </span>
              )}
            </div>

            <button
              type="button"
              onClick={handleQuickAdd}
              className={`px-3.5 py-2 rounded-full text-xs font-semibold tracking-wider uppercase flex items-center gap-1.5 transition-colors cursor-pointer ${
                justAdded
                  ? 'bg-[#1E1917] text-[#FAF8F5]'
                  : 'bg-[#1E1917] hover:bg-[#1E1917] text-[#FAF8F5]'
              }`}
            >
              {justAdded ? <Check className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
              <span>{t.card.add}</span>
            </button>
          </div>
        </div>
      </div>
    </article>
  );
};
