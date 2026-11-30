import React, { useState } from 'react';
import { PRODUCTS, SIGNATURE_SHADES } from '../data/products.ts';
import { Product, Shade, FinishType } from '../types/index.ts';
import { useLanguage } from '../i18n/LanguageContext.tsx';
import {
  localizeProduct,
  localizeUndertone,
  localizeFinish,
  getLocalizedModelShowcases,
} from '../i18n/productTranslations.ts';

interface ShadeFinderProps {
  onSelectProduct: (product: Product, shade: Shade) => void;
  onAddToCart: (product: Product, shade: Shade) => void;
}

export const ShadeFinder: React.FC<ShadeFinderProps> = ({
  onSelectProduct,
  onAddToCart,
}) => {
  const { lang, t } = useLanguage();
  const [mode, setMode] = useState<'models' | 'simulator'>('models');
  const [selectedModelIdx, setSelectedModelIdx] = useState(0);
  const [simShadeIdx, setSimShadeIdx] = useState(0);
  const [simFinish, setSimFinish] = useState<FinishType>('Velours Mat');

  const localizedShowcases = getLocalizedModelShowcases(lang);
  const activeModel = localizedShowcases[selectedModelIdx];
  const simShade = SIGNATURE_SHADES[simShadeIdx];
  const flagshipLipstick = localizeProduct(
    PRODUCTS.find((p) => p.id === 'ileve-barra-vellutada') || PRODUCTS[0],
    lang
  );

  const handleAddShadeProduct = (shadeName: string) => {
    const matchedShade =
      flagshipLipstick.shades.find((s) => s.name === shadeName) || flagshipLipstick.shades[0];
    onAddToCart(flagshipLipstick, matchedShade);
  };

  return (
    <section className="py-14 sm:py-20 bg-[#1E1917]/[0.04] border-y border-[#1E1917]/15">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Studio Header & Mode Toggle */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#1E1917]">
              {t.shadeFinder.eyebrow}
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#1E1917]">
              {t.shadeFinder.title}
            </h2>
            <p className="text-sm text-[#1E1917]/75 leading-relaxed">
              {t.shadeFinder.subtitle}
            </p>
          </div>

          <div className="inline-flex bg-[#FAF8F5] border border-[#1E1917]/15 rounded-full p-1 self-start">
            <button
              type="button"
              onClick={() => setMode('models')}
              className={`px-5 py-2 rounded-full text-xs font-semibold uppercase tracking-wider transition-colors cursor-pointer ${
                mode === 'models' ? 'bg-[#1E1917] text-[#FAF8F5]' : 'text-[#1E1917]/65'
              }`}
            >
              {t.shadeFinder.modeModels}
            </button>
            <button
              type="button"
              onClick={() => setMode('simulator')}
              className={`px-5 py-2 rounded-full text-xs font-semibold uppercase tracking-wider transition-colors cursor-pointer ${
                mode === 'simulator' ? 'bg-[#1E1917] text-[#FAF8F5]' : 'text-[#1E1917]/65'
              }`}
            >
              {t.shadeFinder.modeSimulator}
            </button>
          </div>
        </div>

        {mode === 'models' ? (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Active Model Portrait Card */}
            <div className="lg:col-span-6 bg-[#FAF8F5] border border-[#1E1917]/15 rounded-2xl overflow-hidden grid grid-cols-1 sm:grid-cols-2 shadow-sm">
              <div className="aspect-[3/4] sm:aspect-auto bg-[#1E1917]/[0.04]">
                <img
                  src={activeModel.image}
                  alt={activeModel.modelName}
                  className="w-full h-full object-cover object-center"
                />
              </div>

              <div className="p-6 flex flex-col justify-between space-y-4">
                <div className="space-y-2">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#1E1917]">
                    {activeModel.skinToneLabel}
                  </p>
                  <h3 className="font-serif text-2xl font-semibold text-[#1E1917]">
                    {activeModel.modelName}
                  </h3>
                  <p className="text-xs font-medium text-[#1E1917]/65">
                    {t.shadeFinder.wears}{' '}
                    <strong className="text-[#1E1917]">{activeModel.productUsed}</strong>
                  </p>
                  <div className="flex items-center gap-2 pt-1">
                    <span
                      className="w-5 h-5 rounded-full border border-[#1E1917]/15"
                      style={{ backgroundColor: activeModel.shadeHex }}
                    />
                    <span className="text-xs font-semibold text-[#1E1917]">
                      {activeModel.shadeName} ({activeModel.shadeCode})
                    </span>
                  </div>
                  <p className="text-xs text-[#1E1917]/65">
                    {t.shadeFinder.finishLabel} {activeModel.finishDescription}
                  </p>
                </div>

                <blockquote className="text-xs font-serif italic text-[#1E1917]/75 border-l-2 border-[#1E1917] pl-3">
                  “{activeModel.quote}”
                </blockquote>

                <button
                  type="button"
                  onClick={() => handleAddShadeProduct(activeModel.shadeName)}
                  className="w-full py-2.5 px-4 bg-[#1E1917] hover:bg-[#1E1917]/85 text-[#FAF8F5] text-xs font-semibold uppercase tracking-wider rounded-full transition-colors cursor-pointer"
                >
                  {t.shadeFinder.buyNow} · {flagshipLipstick.price}€
                </button>
              </div>
            </div>

            {/* 4 Diverse Models Selector Grid */}
            <div className="lg:col-span-6 space-y-4">
              <div className="space-y-1">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#1E1917]">
                  {t.shadeFinder.galleryEyebrow}
                </p>
                <h3 className="font-serif text-2xl font-semibold text-[#1E1917]">
                  {t.shadeFinder.galleryTitle}
                </h3>
                <p className="text-xs text-[#1E1917]/65">{t.shadeFinder.galleryHint}</p>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {localizedShowcases.map((m, idx) => {
                  const selected = idx === selectedModelIdx;
                  return (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => setSelectedModelIdx(idx)}
                      className={`text-left rounded-xl overflow-hidden border transition-all cursor-pointer bg-[#FAF8F5] ${
                        selected
                          ? 'border-[#1E1917] ring-2 ring-[#1E1917]/25'
                          : 'border-[#1E1917]/15 hover:border-[#1E1917]'
                      }`}
                    >
                      <div className="aspect-[3/4] overflow-hidden bg-[#1E1917]/[0.04]">
                        <img
                          src={m.image}
                          alt={m.modelName}
                          className="w-full h-full object-cover object-center"
                        />
                      </div>
                      <div className="p-2.5 space-y-0.5">
                        <div className="flex items-center justify-between gap-1">
                          <span className="text-xs font-semibold text-[#1E1917]">{m.modelName}</span>
                          <span
                            className="w-3 h-3 rounded-full shrink-0"
                            style={{ backgroundColor: m.shadeHex }}
                          />
                        </div>
                        <span className="block text-[10px] text-[#1E1917]/65 truncate">
                          {m.shadeName}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        ) : (
          /* Colorimetry Finish Simulator */
          <div className="bg-[#FAF8F5] border border-[#1E1917]/15 rounded-2xl p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5 flex flex-col items-center justify-center p-8 rounded-xl bg-[#FAF8F5] border border-[#1E1917]/15 space-y-5">
              <div
                className="w-40 h-40 rounded-full shadow-inner border-4 border-[#FAF8F5] transition-all duration-300"
                style={{
                  background:
                    simFinish === 'Glaze Miroir'
                      ? `radial-gradient(circle at 32% 28%, rgba(250,248,245,0.65), ${simShade.hex} 58%, #1E1917)`
                      : simFinish === 'Satiné Lumineux'
                      ? `linear-gradient(135deg, ${simShade.hex}, rgba(250,248,245,0.2) 50%, ${simShade.hex})`
                      : simShade.hex,
                }}
              />
              <div className="text-center space-y-1">
                <p className="font-serif text-2xl font-semibold text-[#1E1917]">
                  {simShade.name} · {simShade.code}
                </p>
                <p className="text-xs text-[#1E1917]/65">
                  {localizeFinish(simFinish, lang)} · {t.shadeFinder.undertonePrefix}{' '}
                  {localizeUndertone(simShade.undertone, lang)}
                </p>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-6">
              <div className="space-y-2.5">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#1E1917]">
                  {t.shadeFinder.step1}
                </p>
                <div className="flex flex-wrap gap-2.5">
                  {SIGNATURE_SHADES.map((sh, idx) => (
                    <button
                      key={sh.id}
                      type="button"
                      onClick={() => setSimShadeIdx(idx)}
                      className={`px-3.5 py-2 rounded-full border text-xs font-medium flex items-center gap-2 transition-colors cursor-pointer ${
                        idx === simShadeIdx
                          ? 'bg-[#1E1917] text-[#FAF8F5] border-[#1E1917]'
                          : 'bg-[#FAF8F5] text-[#1E1917] border-[#1E1917]/15 hover:border-[#1E1917]'
                      }`}
                    >
                      <span
                        className="w-4 h-4 rounded-full border border-[#FAF8F5]/60"
                        style={{ backgroundColor: sh.hex }}
                      />
                      <span>{sh.name}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-2.5">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#1E1917]">
                  {t.shadeFinder.step2}
                </p>
                <div className="flex flex-wrap gap-2">
                  {(['Velours Mat', 'Satiné Lumineux', 'Glaze Miroir', 'Crème Contour'] as FinishType[]).map(
                    (f) => (
                      <button
                        key={f}
                        type="button"
                        onClick={() => setSimFinish(f)}
                        className={`px-4 py-2 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                          simFinish === f
                            ? 'bg-[#1E1917] text-[#FAF8F5]'
                            : 'bg-[#1E1917]/[0.04] text-[#1E1917] hover:bg-[#1E1917]/10'
                        }`}
                      >
                        {localizeFinish(f, lang)}
                      </button>
                    )
                  )}
                </div>
              </div>

              <p className="text-xs text-[#1E1917]/75">{t.shadeFinder.compatibleNote}</p>

              <div className="flex flex-wrap gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => handleAddShadeProduct(simShade.name)}
                  className="px-6 py-3 bg-[#1E1917] hover:bg-[#1E1917]/85 text-[#FAF8F5] text-xs font-semibold uppercase tracking-wider rounded-full transition-colors cursor-pointer"
                >
                  {t.shadeFinder.addToBag} — {flagshipLipstick.price}€
                </button>
                <button
                  type="button"
                  onClick={() => onSelectProduct(flagshipLipstick, flagshipLipstick.shades[0])}
                  className="px-5 py-3 border border-[#1E1917] text-[#1E1917] hover:bg-[#1E1917] hover:text-[#FAF8F5] text-xs font-semibold uppercase tracking-wider rounded-full transition-colors cursor-pointer"
                >
                  {t.shadeFinder.techSheet}
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
