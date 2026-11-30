import React from 'react';
import { Leaf, ShieldCheck, Award, ArrowRight } from 'lucide-react';
import { IMG } from '../data/products.ts';
import { useLanguage } from '../i18n/LanguageContext.tsx';

interface BrandStoryProps {
  onRequestQuote: () => void;
}

export const BrandStory: React.FC<BrandStoryProps> = ({ onRequestQuote }) => {
  const { t } = useLanguage();

  return (
    <section className="py-14 sm:py-20 bg-[#FAF8F5] border-b border-[#1E1917]/15">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left Editorial Lab Photography */}
          <div className="lg:col-span-6">
            <div className="relative rounded-2xl overflow-hidden border border-[#1E1917]/15 bg-[#1E1917]/[0.04] aspect-[4/3] shadow-lg">
              <img
                src={IMG.EDITORIAL}
                alt={t.story.labTitle}
                className="w-full h-full object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1E1917]/50 via-transparent to-transparent" />
              <div className="absolute bottom-5 left-5 right-5 text-[#FAF8F5]">
                <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#FAF8F5]">
                  {t.story.labTag}
                </p>
                <p className="font-serif text-2xl font-medium mt-0.5">{t.story.labTitle}</p>
              </div>
            </div>
          </div>

          {/* Right Brand Manifesto */}
          <div className="lg:col-span-6 space-y-6">
            <div className="space-y-2">
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#1E1917]">
                {t.story.eyebrow}
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-medium text-[#1E1917]">
                {t.story.title}
              </h2>
              <p className="text-sm sm:text-base text-[#1E1917]/75 leading-relaxed">
                {t.story.intro}
              </p>
            </div>

            <div className="space-y-4">
              <div className="p-4 bg-[#FAF8F5] border border-[#1E1917]/15 rounded-xl">
                <h3 className="font-serif text-xl font-semibold text-[#1E1917]">
                  01 · {t.story.p1Title}
                </h3>
                <p className="text-xs sm:text-sm text-[#1E1917]/75 mt-1 leading-relaxed">
                  {t.story.p1Body}
                </p>
              </div>
              <div className="p-4 bg-[#FAF8F5] border border-[#1E1917]/15 rounded-xl">
                <h3 className="font-serif text-xl font-semibold text-[#1E1917]">
                  02 · {t.story.p2Title}
                </h3>
                <p className="text-xs sm:text-sm text-[#1E1917]/75 mt-1 leading-relaxed">
                  {t.story.p2Body}
                </p>
              </div>
              <div className="p-4 bg-[#FAF8F5] border border-[#1E1917]/15 rounded-xl">
                <h3 className="font-serif text-xl font-semibold text-[#1E1917]">
                  03 · {t.story.p3Title}
                </h3>
                <p className="text-xs sm:text-sm text-[#1E1917]/75 mt-1 leading-relaxed">
                  {t.story.p3Body}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-3 pt-1">
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#1E1917]/[0.04] text-[#1E1917] text-xs font-medium">
                <Leaf className="w-3.5 h-3.5 text-[#1E1917]" />
                {t.story.badgeVegan}
              </span>
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#1E1917]/[0.04] text-[#1E1917] text-xs font-medium">
                <ShieldCheck className="w-3.5 h-3.5 text-[#1E1917]" />
                {t.story.badgeDerm}
              </span>
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#1E1917]/[0.04] text-[#1E1917] text-xs font-medium">
                <Award className="w-3.5 h-3.5 text-[#1E1917]" />
                {t.story.badgeCraft}
              </span>
            </div>

            <div className="pt-2">
              <button
                type="button"
                onClick={onRequestQuote}
                className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#1E1917] hover:bg-[#1E1917]/85 text-[#FAF8F5] text-xs font-semibold uppercase tracking-wider rounded-full transition-colors cursor-pointer"
              >
                <span>{t.story.needAdviceBtn}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
