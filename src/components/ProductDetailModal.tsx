import React, { useState, useEffect } from 'react';
import { X, Check, Star, ShieldCheck, RefreshCw, Plus } from 'lucide-react';
import { Product, Shade } from '../types/index.ts';
import { useLanguage } from '../i18n/LanguageContext.tsx';
import { localizeProduct, localizeUndertone } from '../i18n/productTranslations.ts';

interface ProductDetailModalProps {
  product: Product | null;
  initialShade: Shade | null;
  onClose: () => void;
  onAddToCart: (product: Product, shade: Shade) => void;
}

export const ProductDetailModal: React.FC<ProductDetailModalProps> = ({
  product,
  initialShade,
  onClose,
  onAddToCart,
}) => {
  const { lang, t } = useLanguage();
  const [selectedShadeId, setSelectedShadeId] = useState<string>('');
  const [activeTab, setActiveTab] = useState<'benefits' | 'actives' | 'ritual'>('benefits');

  useEffect(() => {
    if (product) {
      setSelectedShadeId(initialShade?.id || product.shades[0].id);
      setActiveTab('benefits');
    }
  }, [product, initialShade]);

  if (!product) return null;

  const localized = localizeProduct(product, lang);
  const currentShade =
    localized.shades.find((s) => s.id === selectedShadeId) || localized.shades[0];

  const handleAdd = () => {
    onAddToCart(localized, currentShade);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-[#1E1917]/65 backdrop-blur-xs flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-product-title"
    >
      <div className="bg-[#FAF8F5] border border-[#1E1917]/15 rounded-2xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto relative">
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-[#FAF8F5] border border-[#1E1917]/15 text-[#1E1917] hover:bg-[#1E1917] hover:text-[#FAF8F5] flex items-center justify-center transition-colors cursor-pointer"
          aria-label={t.blog.close}
        >
          <X className="w-5 h-5" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-12">
          {/* Left Visual Column */}
          <div className="md:col-span-5 bg-[#1E1917]/[0.04] p-6 flex flex-col justify-between gap-4">
            <div className="aspect-square rounded-xl overflow-hidden border border-[#1E1917]/15 bg-[#FAF8F5]">
              <img
                src={localized.image}
                alt={localized.name}
                className="w-full h-full object-cover object-center"
              />
            </div>

            {localized.secondaryImage && (
              <div className="grid grid-cols-2 gap-3">
                <div className="aspect-square rounded-lg overflow-hidden border border-[#1E1917]/15">
                  <img
                    src={localized.image}
                    alt={`${localized.name} detail`}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="aspect-square rounded-lg overflow-hidden border border-[#1E1917]/15">
                  <img
                    src={localized.secondaryImage}
                    alt={`${localized.name} look`}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            )}
          </div>

          {/* Right Specifications & Add-to-Bag Column */}
          <div className="md:col-span-7 p-6 sm:p-8 space-y-6">
            <div className="space-y-2 pr-8">
              <div className="flex flex-wrap items-center gap-2 text-xs text-[#1E1917] font-semibold uppercase tracking-wider">
                <span>{localized.tag || localized.finish}</span>
                <span>·</span>
                <span className="text-[#1E1917]/65 font-medium">{t.modal.inStock}</span>
              </div>

              <h2
                id="modal-product-title"
                className="font-serif text-2xl sm:text-3xl font-semibold text-[#1E1917]"
              >
                {localized.name}
              </h2>

              <p className="text-xs font-medium text-[#1E1917]/65">{localized.frenchSubname}</p>

              <div className="flex items-center justify-between pt-1">
                <div className="flex items-baseline gap-2 tabular-nums">
                  <span className="font-serif text-3xl font-semibold text-[#1E1917]">
                    {localized.price}€
                  </span>
                  {localized.originalPrice && (
                    <span className="text-sm text-[#1E1917]/45 line-through">
                      {localized.originalPrice}€
                    </span>
                  )}
                </div>

                <div className="flex items-center gap-1.5 text-xs text-[#1E1917]/65 tabular-nums">
                  <Star className="w-4 h-4 fill-[#1E1917] text-[#1E1917]" />
                  <strong className="text-[#1E1917]">{localized.rating.toFixed(1)}</strong>
                  <span>
                    ({localized.reviewsCount} {t.modal.opinions})
                  </span>
                </div>
              </div>
            </div>

            <p className="text-sm text-[#1E1917]/80 leading-relaxed">{localized.description}</p>

            {/* Shade Selector */}
            <div className="p-4 bg-[#FAF8F5] border border-[#1E1917]/15 rounded-xl space-y-3">
              <div className="flex items-center justify-between gap-2 text-xs">
                <span className="text-[#1E1917]/65">{t.modal.selectedShade}</span>
                <span className="font-semibold text-[#1E1917]">
                  {currentShade.name} ({currentShade.code})
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                {localized.shades.map((sh) => {
                  const active = sh.id === currentShade.id;
                  return (
                    <button
                      key={sh.id}
                      type="button"
                      onClick={() => setSelectedShadeId(sh.id)}
                      className={`w-7 h-7 rounded-full border transition-transform cursor-pointer ${
                        active
                          ? 'ring-2 ring-offset-2 ring-[#1E1917] scale-110 border-[#FAF8F5]'
                          : 'border-[#1E1917]/15'
                      }`}
                      style={{ backgroundColor: sh.hex }}
                      aria-label={`${sh.name} ${sh.code}`}
                    />
                  );
                })}
              </div>

              <p className="text-xs text-[#1E1917]/65">
                {currentShade.description} ·{' '}
                <strong className="text-[#1E1917]">
                  {t.modal.undertonePrefix} {localizeUndertone(currentShade.undertone, lang)}
                </strong>
              </p>
            </div>

            {/* Info Tabs */}
            <div className="space-y-3">
              <div className="flex border-b border-[#1E1917]/15 gap-4 text-xs font-semibold uppercase tracking-wider">
                <button
                  type="button"
                  onClick={() => setActiveTab('benefits')}
                  className={`pb-2.5 border-b-2 transition-colors cursor-pointer ${
                    activeTab === 'benefits'
                      ? 'border-[#1E1917] text-[#1E1917]'
                      : 'border-transparent text-[#1E1917]/65'
                  }`}
                >
                  {t.modal.tabBenefits}
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab('actives')}
                  className={`pb-2.5 border-b-2 transition-colors cursor-pointer ${
                    activeTab === 'actives'
                      ? 'border-[#1E1917] text-[#1E1917]'
                      : 'border-transparent text-[#1E1917]/65'
                  }`}
                >
                  {t.modal.tabActives}
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab('ritual')}
                  className={`pb-2.5 border-b-2 transition-colors cursor-pointer ${
                    activeTab === 'ritual'
                      ? 'border-[#1E1917] text-[#1E1917]'
                      : 'border-transparent text-[#1E1917]/65'
                  }`}
                >
                  {t.modal.tabRitual}
                </button>
              </div>

              {activeTab === 'benefits' && (
                <ul className="space-y-2 text-xs sm:text-sm text-[#1E1917]/80">
                  {localized.benefits.map((b) => (
                    <li key={b} className="flex items-start gap-2">
                      <Check className="w-4 h-4 text-[#1E1917] shrink-0 mt-0.5" />
                      <span>{b}</span>
                    </li>
                  ))}
                  <li className="text-xs text-[#1E1917]/65 pt-1">
                    {localized.detailedDescription} ({localized.volume})
                  </li>
                </ul>
              )}

              {activeTab === 'actives' && (
                <div className="space-y-2.5 text-xs sm:text-sm text-[#1E1917]/80">
                  {localized.keyActives.map((act) => (
                    <div key={act.name} className="p-3 bg-[#FAF8F5] rounded-lg border border-[#1E1917]/15">
                      <strong className="text-[#1E1917]">{act.name}:</strong> {act.description}
                    </div>
                  ))}
                </div>
              )}

              {activeTab === 'ritual' && (
                <p className="text-xs sm:text-sm text-[#1E1917]/80 leading-relaxed">
                  {localized.category === 'pouch' ? t.modal.ritualPouch : t.modal.ritualText}
                </p>
              )}
            </div>

            {/* CTA & Assurances */}
            <div className="pt-2 space-y-3">
              <button
                type="button"
                onClick={handleAdd}
                className="w-full py-3.5 px-6 bg-[#1E1917] hover:bg-[#1E1917]/85 text-[#FAF8F5] text-xs font-semibold uppercase tracking-[0.16em] rounded-full flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                <span>
                  {t.modal.addToBag} — {localized.price}€
                </span>
              </button>

              <div className="flex flex-wrap items-center justify-center gap-4 text-[11px] text-[#1E1917]/65">
                <span className="inline-flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#1E1917]" />
                  {t.modal.hypoallergenic}
                </span>
                <span className="inline-flex items-center gap-1">
                  <RefreshCw className="w-3.5 h-3.5 text-[#1E1917]" />
                  {t.modal.returns}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
