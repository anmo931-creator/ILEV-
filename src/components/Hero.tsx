import React from 'react';
import { ArrowRight, Sparkles } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext.tsx';
import { IMG } from '../data/products.ts';

interface HeroProps {
  onExploreCatalog: () => void;
  onRequestQuote: () => void;
  onOpenCustomizer: () => void;
}

export const Hero: React.FC<HeroProps> = ({
  onExploreCatalog,
  onRequestQuote,
  onOpenCustomizer,
}) => {
  const { t } = useLanguage();

  return (
    <section className="relative overflow-hidden bg-[#FAF8F5] border-b border-[#1E1917]/15">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Editorial Typography & Commercial CTAs */}
          <div className="lg:col-span-6 space-y-6">
            <p className="text-xs font-semibold tracking-[0.26em] uppercase text-[#1E1917]">
              {t.hero.eyebrow}
            </p>

            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-medium text-[#1E1917] leading-[1.06]">
              {t.hero.titlePre}
              <span className="italic text-[#1E1917]">{t.hero.titleHighlight}</span>
            </h1>

            <p className="text-base sm:text-lg text-[#1E1917]/75 leading-relaxed max-w-xl">
              {t.hero.subtitle}
            </p>

            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              <button
                type="button"
                onClick={onExploreCatalog}
                className="inline-flex items-center gap-2.5 px-7 py-3.5 bg-[#1E1917] hover:bg-[#1E1917]/85 text-[#FAF8F5] text-xs sm:text-sm font-semibold tracking-[0.14em] uppercase rounded-full transition-colors cursor-pointer"
              >
                <span>{t.hero.ctaExplore}</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={onRequestQuote}
                className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#FAF8F5] border border-[#1E1917] hover:bg-[#1E1917] hover:text-[#FAF8F5] text-[#1E1917] text-xs sm:text-sm font-semibold tracking-[0.12em] uppercase rounded-full transition-colors cursor-pointer"
              >
                <span>{t.hero.ctaContact}</span>
              </button>

              <button
                type="button"
                onClick={onOpenCustomizer}
                className="inline-flex items-center gap-1.5 px-4 py-3 text-xs font-semibold tracking-[0.14em] uppercase text-[#1E1917] hover:text-[#1E1917] transition-colors cursor-pointer"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>{t.hero.ctaCustom}</span>
              </button>
            </div>

            {/* Subtle Manifesto Pull-Quote */}
            <blockquote className="pt-4 border-t border-[#1E1917]/15 text-sm font-serif italic text-[#1E1917]/65 max-w-lg">
              {t.hero.quote}
            </blockquote>
          </div>

          {/* Right Editorial Cosmetics Campaign Photography */}
          <div className="lg:col-span-6">
            <div className="relative rounded-2xl overflow-hidden border border-[#1E1917]/15 bg-[#1E1917]/[0.04] shadow-xl aspect-[4/3] sm:aspect-[16/11] lg:aspect-[5/4]">
              <img
                src={IMG.HERO}
                alt={t.hero.heroAlt}
                className="w-full h-full object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1E1917]/45 via-transparent to-transparent pointer-events-none" />
              <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between gap-4 text-[#FAF8F5]">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#FAF8F5]">
                    {t.catalog.starLabel}
                  </p>
                  <p className="font-serif text-xl sm:text-2xl font-medium">
                    Estilet Dual 2-en-1 · ILEVÉ Signatura
                  </p>
                </div>
                <span className="px-3 py-1 rounded-full bg-[#1E1917]/85 border border-[#FAF8F5]/40 text-xs font-semibold tabular-nums whitespace-nowrap">
                  18€
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* 4-Column Proof / Commercial Metrics Bar */}
        <div className="mt-12 pt-8 border-t border-[#1E1917]/15 grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          <div className="space-y-1">
            <p className="font-serif text-3xl sm:text-4xl font-semibold text-[#1E1917] tabular-nums">
              {t.hero.kpi1Num}
            </p>
            <p className="text-xs sm:text-sm text-[#1E1917]/65">{t.hero.kpi1Label}</p>
          </div>
          <div className="space-y-1">
            <p className="font-serif text-3xl sm:text-4xl font-semibold text-[#1E1917] tabular-nums">
              {t.hero.kpi2Num}
            </p>
            <p className="text-xs sm:text-sm text-[#1E1917]/65">{t.hero.kpi2Label}</p>
          </div>
          <div className="space-y-1">
            <p className="font-serif text-3xl sm:text-4xl font-semibold text-[#1E1917] tabular-nums">
              {t.hero.kpi3Num}
            </p>
            <p className="text-xs sm:text-sm text-[#1E1917]/65">{t.hero.kpi3Label}</p>
          </div>
          <div className="space-y-1">
            <p className="font-serif text-3xl sm:text-4xl font-semibold text-[#1E1917] tabular-nums">
              {t.hero.kpi4Num}
            </p>
            <p className="text-xs sm:text-sm text-[#1E1917]/65">{t.hero.kpi4Label}</p>
          </div>
        </div>
      </div>
    </section>
  );
};
