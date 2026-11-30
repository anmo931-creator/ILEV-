import React, { useState } from 'react';
import { Check, Sparkles } from 'lucide-react';
import { PRODUCTS, SIGNATURE_SHADES } from '../data/products.ts';
import { Product, Shade } from '../types/index.ts';
import { useLanguage } from '../i18n/LanguageContext.tsx';
import { localizeProduct } from '../i18n/productTranslations.ts';

interface LipDuoCustomizerProps {
  onAddBundle: (items: { product: Product; shade: Shade }[]) => void;
}

export const LipDuoCustomizer: React.FC<LipDuoCustomizerProps> = ({ onAddBundle }) => {
  const { lang, t } = useLanguage();
  const [linerIdx, setLinerIdx] = useState(0);
  const [lipIdx, setLipIdx] = useState(1);
  const [includeGloss, setIncludeGloss] = useState(true);
  const [glossIdx, setGlossIdx] = useState(0);

  const linerProd = localizeProduct(
    PRODUCTS.find((p) => p.id === 'ileve-perfilador-precisio') || PRODUCTS[0],
    lang
  );
  const lipProd = localizeProduct(
    PRODUCTS.find((p) => p.id === 'ileve-barra-vellutada') || PRODUCTS[0],
    lang
  );
  const glossProd = localizeProduct(
    PRODUCTS.find((p) => p.id === 'ileve-gloss-volum') || PRODUCTS[0],
    lang
  );

  const linerShade = linerProd.shades[linerIdx] || SIGNATURE_SHADES[0];
  const lipShade = lipProd.shades[lipIdx] || SIGNATURE_SHADES[1];
  const glossShade = glossProd.shades[glossIdx] || SIGNATURE_SHADES[5];

  const bundlePrice = includeGloss ? 25 : 17;
  const originalSum =
    linerProd.price + lipProd.price + (includeGloss ? glossProd.price : 0);
  const savings = Math.max(0, originalSum - bundlePrice);

  const handleAddBundle = () => {
    const list = [
      { product: linerProd, shade: linerShade },
      { product: lipProd, shade: lipShade },
    ];
    if (includeGloss) {
      list.push({ product: glossProd, shade: glossShade });
    }
    onAddBundle(list);
  };

  return (
    <section
      id="atelier"
      className="py-14 sm:py-20 bg-[#FAF8F5] border-b border-[#1E1917]/15"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="max-w-2xl space-y-2">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#1E1917]">
            {t.customizer.eyebrow}
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#1E1917]">
            {t.customizer.title}
          </h2>
          <p className="text-sm text-[#1E1917]/75 leading-relaxed">{t.customizer.subtitle}</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Selectors Column */}
          <div className="lg:col-span-7 space-y-6 bg-[#FAF8F5] border border-[#1E1917]/15 rounded-2xl p-6 sm:p-8">
            {/* Step 1: Liner */}
            <div className="space-y-3">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#1E1917]">
                {t.customizer.pickStep1}
              </p>
              <div className="flex flex-wrap gap-2">
                {linerProd.shades.map((sh, idx) => (
                  <button
                    key={sh.id}
                    type="button"
                    onClick={() => setLinerIdx(idx)}
                    className={`px-3.5 py-2 rounded-full border text-xs font-medium flex items-center gap-2 transition-colors cursor-pointer ${
                      idx === linerIdx
                        ? 'bg-[#1E1917] text-[#FAF8F5] border-[#1E1917]'
                        : 'bg-[#FAF8F5] text-[#1E1917] border-[#1E1917]/15 hover:border-[#1E1917]'
                    }`}
                  >
                    <span
                      className="w-3.5 h-3.5 rounded-full border border-[#FAF8F5]/60"
                      style={{ backgroundColor: sh.hex }}
                    />
                    <span>{sh.name}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Step 2: Lipstick */}
            <div className="space-y-3 pt-4 border-t border-[#1E1917]/15">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#1E1917]">
                {t.customizer.pickStep2}
              </p>
              <div className="flex flex-wrap gap-2">
                {lipProd.shades.map((sh, idx) => (
                  <button
                    key={sh.id}
                    type="button"
                    onClick={() => setLipIdx(idx)}
                    className={`px-3.5 py-2 rounded-full border text-xs font-medium flex items-center gap-2 transition-colors cursor-pointer ${
                      idx === lipIdx
                        ? 'bg-[#1E1917] text-[#FAF8F5] border-[#1E1917]'
                        : 'bg-[#FAF8F5] text-[#1E1917] border-[#1E1917]/15 hover:border-[#1E1917]'
                    }`}
                  >
                    <span
                      className="w-3.5 h-3.5 rounded-full border border-[#FAF8F5]/60"
                      style={{ backgroundColor: sh.hex }}
                    />
                    <span>{sh.name}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Step 3: Optional Peptide Gloss */}
            <div className="space-y-3 pt-4 border-t border-[#1E1917]/15">
              <label className="flex items-start gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={includeGloss}
                  onChange={(e) => setIncludeGloss(e.target.checked)}
                  className="mt-0.5 w-4 h-4 accent-[#1E1917] cursor-pointer"
                />
                <span className="text-xs font-semibold uppercase tracking-wider text-[#1E1917]">
                  {t.customizer.pickStep3}
                </span>
              </label>

              {includeGloss && (
                <div className="flex flex-wrap gap-2 pl-7">
                  {glossProd.shades.map((sh, idx) => (
                    <button
                      key={sh.id}
                      type="button"
                      onClick={() => setGlossIdx(idx)}
                      className={`px-3 py-1.5 rounded-full border text-xs font-medium flex items-center gap-2 transition-colors cursor-pointer ${
                        idx === glossIdx
                          ? 'bg-[#1E1917] text-[#FAF8F5] border-[#1E1917]'
                          : 'bg-[#FAF8F5] text-[#1E1917] border-[#1E1917]/15'
                      }`}
                    >
                      <span
                        className="w-3.5 h-3.5 rounded-full border border-[#FAF8F5]/60"
                        style={{ backgroundColor: sh.hex }}
                      />
                      <span>{sh.name}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Summary Card */}
          <div className="lg:col-span-5 bg-[#1E1917] text-[#FAF8F5] rounded-2xl p-6 sm:p-8 space-y-6 shadow-xl">
            <div className="flex items-center justify-between border-b border-[#FAF8F5]/15 pb-4">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#FAF8F5]">
                  {t.customizer.selectedComposition}
                </p>
                <h3 className="font-serif text-2xl font-medium mt-1">
                  {includeGloss ? t.customizer.trilogyName : t.customizer.duoName}
                </h3>
              </div>
              <Sparkles className="w-5 h-5 text-[#FAF8F5]" />
            </div>

            <div className="space-y-3 text-xs sm:text-sm">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[#FAF8F5]/80">{t.customizer.step1}</span>
                <span className="font-semibold flex items-center gap-2">
                  <span
                    className="w-3 h-3 rounded-full"
                    style={{ backgroundColor: linerShade.hex }}
                  />
                  {linerShade.name}
                </span>
              </div>
              <div className="flex items-center justify-between gap-2">
                <span className="text-[#FAF8F5]/80">{t.customizer.step2}</span>
                <span className="font-semibold flex items-center gap-2">
                  <span
                    className="w-3 h-3 rounded-full"
                    style={{ backgroundColor: lipShade.hex }}
                  />
                  {lipShade.name}
                </span>
              </div>
              {includeGloss && (
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[#FAF8F5]/80">{t.customizer.step3}</span>
                  <span className="font-semibold flex items-center gap-2">
                    <span
                      className="w-3 h-3 rounded-full"
                      style={{ backgroundColor: glossShade.hex }}
                    />
                    {glossShade.name}
                  </span>
                </div>
              )}
            </div>

            {/* Gradient Blend Preview */}
            <div className="space-y-2">
              <p className="text-[11px] uppercase tracking-wider text-[#FAF8F5]/65">
                {t.customizer.gradientLabel}
              </p>
              <div
                className="h-7 rounded-full border border-[#FAF8F5]/15"
                style={{
                  background: includeGloss
                    ? `linear-gradient(90deg, ${linerShade.hex} 0%, ${lipShade.hex} 55%, ${glossShade.hex} 100%)`
                    : `linear-gradient(90deg, ${linerShade.hex} 0%, ${lipShade.hex} 100%)`,
                }}
              />
            </div>

            <div className="pt-4 border-t border-[#FAF8F5]/15 flex items-end justify-between gap-4">
              <div>
                <span className="block text-[11px] uppercase tracking-wider text-[#FAF8F5]/65">
                  {t.customizer.priceTitle}
                </span>
                <div className="flex items-baseline gap-2 tabular-nums">
                  <span className="font-serif text-3xl font-semibold text-[#FAF8F5]">
                    {bundlePrice}€
                  </span>
                  <span className="text-xs text-[#FAF8F5]/55 line-through">
                    {originalSum}€
                  </span>
                </div>
              </div>
              {savings > 0 && (
                <span className="px-3 py-1 rounded-full bg-[#FAF8F5]/15 border border-[#FAF8F5]/25 text-[#FAF8F5] text-[11px] font-semibold tabular-nums">
                  {t.customizer.savingsPrefix} {savings}€ {t.customizer.savingsSuffix}
                </span>
              )}
            </div>

            <button
              type="button"
              onClick={handleAddBundle}
              className="w-full py-3.5 px-6 bg-[#FAF8F5] hover:bg-[#FAF8F5]/90 text-[#1E1917] text-xs font-bold uppercase tracking-[0.16em] rounded-full flex items-center justify-center gap-2 transition-colors cursor-pointer"
            >
              <Check className="w-4 h-4" />
              <span>{t.customizer.addBundleBtn}</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
