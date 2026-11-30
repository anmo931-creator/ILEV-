import React, { useState } from 'react';
import { ArrowRight, X, Clock, User } from 'lucide-react';
import { BLOG_ARTICLES } from '../data/editorialData.ts';
import { BlogArticle } from '../types/index.ts';
import { useLanguage } from '../i18n/LanguageContext.tsx';

interface BlogSectionProps {
  onRequestQuote: () => void;
}

export const BlogSection: React.FC<BlogSectionProps> = ({ onRequestQuote }) => {
  const { lang, t } = useLanguage();
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');
  const [activeArticle, setActiveArticle] = useState<BlogArticle | null>(null);

  const uniqueCategories = Array.from(
    new Set(BLOG_ARTICLES.map((art) => art.category[lang]))
  );

  const filteredArticles =
    selectedCategory === 'ALL'
      ? BLOG_ARTICLES
      : BLOG_ARTICLES.filter((a) => a.category[lang] === selectedCategory);

  return (
    <section className="py-12 sm:py-16 bg-[#FAF8F5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Blog Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-[#1E1917]/15 pb-8">
          <div className="max-w-2xl space-y-2">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#1E1917]">
              {t.blog.eyebrow}
            </p>
            <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-medium text-[#1E1917]">
              {t.blog.title}
            </h1>
            <p className="text-sm sm:text-base text-[#1E1917]/75 leading-relaxed">
              {t.blog.subtitle}
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setSelectedCategory('ALL')}
              className={`px-4 py-2 rounded-full text-xs font-semibold uppercase tracking-wider transition-colors cursor-pointer ${
                selectedCategory === 'ALL'
                  ? 'bg-[#1E1917] text-[#FAF8F5]'
                  : 'bg-[#FAF8F5] border border-[#1E1917]/15 text-[#1E1917]'
              }`}
            >
              {t.blog.allCategories}
            </button>
            {uniqueCategories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-full text-xs font-semibold uppercase tracking-wider transition-colors cursor-pointer ${
                  selectedCategory === cat
                    ? 'bg-[#1E1917] text-[#FAF8F5]'
                    : 'bg-[#FAF8F5] border border-[#1E1917]/15 text-[#1E1917]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Articles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filteredArticles.map((article) => (
            <article
              key={article.id}
              onClick={() => setActiveArticle(article)}
              className="group bg-[#FAF8F5] border border-[#1E1917]/15 hover:border-[#1E1917] rounded-2xl overflow-hidden flex flex-col sm:flex-row transition-all shadow-sm hover:shadow-lg cursor-pointer"
            >
              <div className="sm:w-2/5 aspect-[4/3] sm:aspect-auto bg-[#1E1917]/[0.04] overflow-hidden shrink-0">
                <img
                  src={article.image}
                  alt={article.title[lang]}
                  className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                />
              </div>

              <div className="p-6 flex flex-col justify-between space-y-4">
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#1E1917]">
                    <span>{article.category[lang]}</span>
                    <span className="text-[#1E1917]/65 font-normal">{article.readTime[lang]}</span>
                  </div>

                  <h2 className="font-serif text-xl sm:text-2xl font-semibold text-[#1E1917] leading-snug group-hover:text-[#1E1917] transition-colors">
                    {article.title[lang]}
                  </h2>

                  <p className="text-xs sm:text-sm text-[#1E1917]/75 leading-relaxed line-clamp-3">
                    {article.excerpt[lang]}
                  </p>
                </div>

                <div className="flex items-center justify-between pt-3 border-t border-[#1E1917]/10 text-xs">
                  <span className="text-[#1E1917]/65">
                    {article.author} · {article.date[lang]}
                  </span>
                  <span className="inline-flex items-center gap-1 font-semibold uppercase tracking-wider text-[#1E1917]">
                    {t.blog.readMore}
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Bottom Editorial Advice Banner */}
        <div className="bg-[#1E1917] text-[#FAF8F5] rounded-2xl p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <p className="font-serif text-xl sm:text-2xl font-medium">{t.blog.ctaText}</p>
          <button
            type="button"
            onClick={onRequestQuote}
            className="px-6 py-3 bg-[#FAF8F5] hover:bg-[#FAF8F5]/90 text-[#1E1917] text-xs font-bold uppercase tracking-wider rounded-full transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {t.blog.ctaBtn}
          </button>
        </div>
      </div>

      {/* Article Reader Modal */}
      {activeArticle && (
        <div
          className="fixed inset-0 z-50 bg-[#1E1917]/65 backdrop-blur-xs flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
        >
          <div className="bg-[#FAF8F5] border border-[#1E1917]/15 rounded-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-2xl">
            <div className="aspect-[16/8] w-full bg-[#1E1917]/[0.04] relative">
              <img
                src={activeArticle.image}
                alt={activeArticle.title[lang]}
                className="w-full h-full object-cover object-center"
              />
              <button
                type="button"
                onClick={() => setActiveArticle(null)}
                className="absolute top-4 right-4 w-10 h-10 rounded-full bg-[#FAF8F5] text-[#1E1917] hover:bg-[#1E1917] hover:text-[#FAF8F5] flex items-center justify-center shadow-md cursor-pointer"
                aria-label={t.blog.close}
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 sm:p-10 space-y-6">
              <div className="space-y-3 border-b border-[#1E1917]/15 pb-5">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#1E1917]">
                  {activeArticle.category[lang]} · {activeArticle.date[lang]}
                </p>
                <h2 className="font-serif text-2xl sm:text-4xl font-semibold text-[#1E1917] leading-tight">
                  {activeArticle.title[lang]}
                </h2>
                <div className="flex flex-wrap items-center gap-4 text-xs text-[#1E1917]/65">
                  <span className="inline-flex items-center gap-1.5">
                    <User className="w-3.5 h-3.5 text-[#1E1917]" />
                    <strong className="text-[#1E1917]">{activeArticle.author}</strong> —{' '}
                    {activeArticle.authorRole[lang]}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-[#1E1917]" />
                    {activeArticle.readTime[lang]}
                  </span>
                </div>
              </div>

              <div className="space-y-4 text-sm sm:text-base text-[#1E1917]/85 leading-relaxed">
                {activeArticle.content[lang].map((paragraph, i) => (
                  <p key={i}>{paragraph}</p>
                ))}
              </div>

              <div className="pt-4 border-t border-[#1E1917]/15 flex flex-wrap items-center justify-between gap-4">
                <button
                  type="button"
                  onClick={() => {
                    setActiveArticle(null);
                    onRequestQuote();
                  }}
                  className="px-5 py-2.5 bg-[#1E1917] hover:bg-[#1E1917]/85 text-[#FAF8F5] text-xs font-semibold uppercase tracking-wider rounded-full transition-colors cursor-pointer"
                >
                  {t.blog.ctaBtn}
                </button>
                <button
                  type="button"
                  onClick={() => setActiveArticle(null)}
                  className="px-5 py-2.5 bg-[#1E1917] text-[#FAF8F5] text-xs font-semibold uppercase tracking-wider rounded-full cursor-pointer"
                >
                  {t.blog.close}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
