import React, { useState, useEffect } from 'react';
import { Check, ArrowRight } from 'lucide-react';
import {
  Product,
  ProductCategory,
  Shade,
  CartItem,
  PageId,
  LegalDocId,
} from './types/index.ts';
import { IMG } from './data/products.ts';
import { Navbar } from './components/Navbar.tsx';
import { Hero } from './components/Hero.tsx';
import { ShadeFinder } from './components/ShadeFinder.tsx';
import { ProductGrid } from './components/ProductGrid.tsx';
import { ProductDetailModal } from './components/ProductDetailModal.tsx';
import { LipDuoCustomizer } from './components/LipDuoCustomizer.tsx';
import { BrandStory } from './components/BrandStory.tsx';
import { BlogSection } from './components/BlogSection.tsx';
import { ContactSection } from './components/ContactSection.tsx';
import TrackingPage from './app/tracking/page.tsx';
import { ReviewsSection } from './components/ReviewsSection.tsx';
import { CartDrawer } from './components/CartDrawer.tsx';
import { CheckoutModal } from './components/CheckoutModal.tsx';
import { SearchModal } from './components/SearchModal.tsx';
import { Footer } from './components/Footer.tsx';
import { LegalModal } from './components/LegalModal.tsx';
import { useLanguage } from './i18n/LanguageContext.tsx';
import { localizeProduct } from './i18n/productTranslations.ts';

export default function App() {
  const { lang, t } = useLanguage();
  const [activePage, setActivePage] = useState<PageId>(() =>
    window.location.pathname === '/tracking' ? 'tracking' : 'inici'
  );
  const [selectedCategory, setSelectedCategory] = useState<'all' | ProductCategory>('all');
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [modalProduct, setModalProduct] = useState<Product | null>(null);
  const [modalInitialShade, setModalInitialShade] = useState<Shade | null>(null);
  const [activeLegalDoc, setActiveLegalDoc] = useState<LegalDocId | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [activePage]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    window.setTimeout(() => {
      setToastMessage((curr) => (curr === msg ? null : curr));
    }, 3000);
  };

  const handleAddToCart = (product: Product, shade: Shade) => {
    const localized = localizeProduct(product, lang);
    const key = `${localized.id}-${shade.id}`;

    setCart((prev) => {
      const existing = prev.find((i) => i.id === key);
      if (existing) {
        return prev.map((i) =>
          i.id === key ? { ...i, quantity: i.quantity + 1 } : i
        );
      }
      return [...prev, { id: key, product: localized, selectedShade: shade, quantity: 1 }];
    });

    showToast(`${localized.name} (${shade.name}) ${t.toast.addedToBag}`);
  };

  const handleAddBundle = (items: { product: Product; shade: Shade }[]) => {
    items.forEach(({ product, shade }) => {
      const localized = localizeProduct(product, lang);
      const key = `${localized.id}-${shade.id}`;
      setCart((prev) => {
        const existing = prev.find((i) => i.id === key);
        if (existing) {
          return prev.map((i) =>
            i.id === key ? { ...i, quantity: i.quantity + 1 } : i
          );
        }
        return [...prev, { id: key, product: localized, selectedShade: shade, quantity: 1 }];
      });
    });

    const bundleLabel =
      items.length === 3 ? t.customizer.trilogyName : t.customizer.duoName;
    showToast(`${bundleLabel} ${t.toast.bundleAdded}`);
    setIsCartOpen(true);
  };

  const handleUpdateQty = (id: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((i) => (i.id === id ? { ...i, quantity: i.quantity + delta } : i))
        .filter((i) => i.quantity > 0)
    );
  };

  const handleRemoveItem = (id: string) => {
    setCart((prev) => prev.filter((i) => i.id !== id));
  };

  const handleNavigate = (page: PageId) => {
    setActivePage(page);
  };

  const handleSelectCatalogGroup = (cat: 'all' | ProductCategory) => {
    setSelectedCategory(cat);
    setActivePage('cataleg');
  };

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const homeGroupHighlights: {
    id: ProductCategory;
    title: string;
    img: string;
    countLabel: string;
  }[] = [
    { id: 'lipstick', title: t.catalog.catLipstick, img: IMG.LIPSTICK_CLEAN, countLabel: '20' },
    { id: 'gloss', title: t.catalog.catGloss, img: IMG.GLOSS_CLEAN, countLabel: '20' },
    { id: 'lipliner', title: t.catalog.catLipliner, img: IMG.LINER_CLEAN, countLabel: '20' },
    { id: 'pouch', title: t.catalog.catPouch, img: IMG.POUCH_LINEN, countLabel: '20' },
    { id: 'dual', title: t.catalog.catDual, img: IMG.DUAL_CLEAN, countLabel: '20' },
    { id: 'set', title: t.catalog.catSet, img: IMG.COFFRET_LUX, countLabel: '20' },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF8F5] text-[#1E1917] overflow-x-clip">
      {/* Shared Top Navbar across all pages */}
      <Navbar
        activePage={activePage}
        onNavigate={handleNavigate}
        cartCount={cartCount}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenSearch={() => setIsSearchOpen(true)}
      />

      <main className="flex-1">
        {activePage === 'inici' && (
          <>
            <Hero
              onExploreCatalog={() => handleSelectCatalogGroup('all')}
              onRequestQuote={() => handleNavigate('contacte')}
              onOpenCustomizer={() => handleNavigate('quisom')}
            />

            {/* 6 Separated Category Entry Cards on Home */}
            <section className="py-14 sm:py-20 bg-[#FAF8F5] border-b border-[#1E1917]/15">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#1E1917]">
                      {t.catalog.eyebrow}
                    </p>
                    <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#1E1917] mt-1">
                      {t.catalog.title}
                    </h2>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleSelectCatalogGroup('all')}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#1E1917] hover:text-[#1E1917] cursor-pointer"
                  >
                    <span>{t.hero.ctaExplore}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
                  {homeGroupHighlights.map((grp) => (
                    <button
                      key={grp.id}
                      type="button"
                      onClick={() => handleSelectCatalogGroup(grp.id)}
                      className="group text-left bg-[#FAF8F5] border border-[#1E1917]/15 hover:border-[#1E1917] rounded-xl overflow-hidden transition-all hover:shadow-md cursor-pointer"
                    >
                      <div className="aspect-square overflow-hidden bg-[#1E1917]/[0.04]">
                        <img
                          src={grp.img}
                          alt={grp.title}
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                      </div>
                      <div className="p-3.5 space-y-0.5">
                        <span className="block font-serif text-lg font-semibold text-[#1E1917] group-hover:text-[#1E1917]">
                          {grp.title}
                        </span>
                        <span className="block text-[11px] font-medium text-[#1E1917]/65 tabular-nums">
                          {grp.countLabel} {t.catalog.groupItemsWord}
                        </span>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </section>

            <ShadeFinder
              onSelectProduct={(prod, sh) => {
                setModalProduct(prod);
                setModalInitialShade(sh);
              }}
              onAddToCart={handleAddToCart}
            />

            <ReviewsSection />

            {/* Commercial Call-to-Action Banner */}
            <section className="py-12 sm:py-16 bg-[#1E1917]/[0.04] border-t border-[#1E1917]/15">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
                <div className="space-y-1.5 max-w-xl">
                  <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#1E1917]">
                    {t.contact.eyebrow}
                  </p>
                  <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#1E1917]">
                    {t.story.needAdviceBtn}
                  </h2>
                </div>
                <div className="flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => handleNavigate('contacte')}
                    className="px-7 py-3.5 bg-[#1E1917] hover:bg-[#1E1917]/85 text-[#FAF8F5] text-xs font-semibold uppercase tracking-wider rounded-full transition-colors cursor-pointer"
                  >
                    {t.hero.ctaContact}
                  </button>
                  <button
                    type="button"
                    onClick={() => handleSelectCatalogGroup('all')}
                    className="px-6 py-3.5 bg-[#FAF8F5] border border-[#1E1917] hover:bg-[#1E1917] hover:text-[#FAF8F5] text-[#1E1917] text-xs font-semibold uppercase tracking-wider rounded-full transition-colors cursor-pointer"
                  >
                    {t.hero.ctaExplore}
                  </button>
                </div>
              </div>
            </section>
          </>
        )}

        {activePage === 'cataleg' && (
          <ProductGrid
            selectedCategory={selectedCategory}
            onSelectCategory={setSelectedCategory}
            onSelectProduct={(prod, sh) => {
              setModalProduct(prod);
              setModalInitialShade(sh);
            }}
            onAddToCart={handleAddToCart}
          />
        )}

        {activePage === 'quisom' && (
          <>
            <BrandStory onRequestQuote={() => handleNavigate('contacte')} />
            <LipDuoCustomizer onAddBundle={handleAddBundle} />
            <ReviewsSection />
          </>
        )}

        {activePage === 'blog' && (
          <BlogSection onRequestQuote={() => handleNavigate('contacte')} />
        )}

        {activePage === 'tracking' && <TrackingPage />}

        {activePage === 'contacte' && <ContactSection />}
      </main>

      {/* Shared Dark Corporate Footer repeated across ALL pages */}
      <Footer
        onNavigate={handleNavigate}
        onSelectCategory={handleSelectCatalogGroup}
        onOpenLegal={(doc) => setActiveLegalDoc(doc)}
      />

      {/* Global Interactive Overlays */}
      <ProductDetailModal
        product={modalProduct}
        initialShade={modalInitialShade}
        onClose={() => setModalProduct(null)}
        onAddToCart={handleAddToCart}
      />

      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={cart}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onCheckout={() => {
          setIsCartOpen(false);
          setIsCheckoutOpen(true);
        }}
        onExplore={() => handleSelectCatalogGroup('all')}
      />

      <CheckoutModal
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
        items={cart}
        onOrderComplete={() => setCart([])}
      />

      <SearchModal
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        onSelectProduct={(prod, sh) => {
          setModalProduct(prod);
          setModalInitialShade(sh);
        }}
      />

      <LegalModal
        docId={activeLegalDoc}
        onClose={() => setActiveLegalDoc(null)}
      />

      {/* Subtle Toast Confirmation */}
      {toastMessage && (
        <div
          role="status"
          className="fixed bottom-5 right-5 z-50 bg-[#1E1917] text-[#FAF8F5] border border-[#FAF8F5]/35 px-5 py-3 rounded-full shadow-2xl flex items-center gap-2.5 text-xs font-medium"
        >
          <Check className="w-4 h-4 text-[#FAF8F5]" />
          <span>{toastMessage}</span>
        </div>
      )}
    </div>
  );
}
