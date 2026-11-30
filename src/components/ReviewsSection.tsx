import React from 'react';
import { Star, ShieldCheck } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext.tsx';
import { getLocalizedCustomerReviews } from '../i18n/productTranslations.ts';

export const ReviewsSection: React.FC = () => {
  const { lang, t } = useLanguage();
  const reviews = getLocalizedCustomerReviews(lang);

  return (
    <section className="py-14 sm:py-20 bg-[#FAF8F5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="max-w-2xl space-y-2">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#1E1917]">
            {t.reviews.eyebrow}
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#1E1917]">
            {t.reviews.title}
          </h2>
          <p className="text-sm text-[#1E1917]/75">{t.reviews.subtitle}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {reviews.map((rev) => (
            <article
              key={rev.id}
              className="bg-[#FAF8F5] border border-[#1E1917]/15 rounded-2xl p-6 flex flex-col justify-between space-y-4 shadow-xs"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-1">
                    {Array.from({ length: rev.rating }).map((_, i) => (
                      <Star
                        key={i}
                        className="w-3.5 h-3.5 fill-[#1E1917] text-[#1E1917]"
                      />
                    ))}
                  </div>
                  <span className="inline-flex items-center gap-1 text-[11px] font-medium text-[#1E1917]">
                    <ShieldCheck className="w-3.5 h-3.5" />
                    {t.reviews.verified}
                  </span>
                </div>

                <h3 className="font-serif text-xl font-semibold text-[#1E1917]">
                  {rev.title}
                </h3>
                <p className="text-xs sm:text-sm text-[#1E1917]/75 leading-relaxed">
                  “{rev.comment}”
                </p>
              </div>

              <div className="pt-4 border-t border-[#1E1917]/10 text-xs space-y-1">
                <div className="flex items-center justify-between font-semibold text-[#1E1917]">
                  <span>{rev.author}</span>
                  <span className="text-[#1E1917]/65 font-normal">{rev.date}</span>
                </div>
                <p className="text-[#1E1917]/65">
                  {rev.skinTone} · {t.reviews.shadeLabel}{' '}
                  <strong className="text-[#1E1917]">{rev.shadeUsed}</strong>
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
