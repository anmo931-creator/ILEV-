import React, { useState } from 'react';
import { X, Plus, Minus, Trash2, Lock, ShoppingBag } from 'lucide-react';
import { CartItem } from '../types/index.ts';
import { useLanguage } from '../i18n/LanguageContext.tsx';
import { localizeProduct } from '../i18n/productTranslations.ts';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onUpdateQty: (id: string, delta: number) => void;
  onRemoveItem: (id: string) => void;
  onCheckout: () => void;
  onExplore: () => void;
}

const FREE_SHIPPING_THRESHOLD = 30;

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  items,
  onUpdateQty,
  onRemoveItem,
  onCheckout,
  onExplore,
}) => {
  const { lang, t } = useLanguage();
  const [promoCode, setPromoCode] = useState('');
  const [discountRate, setDiscountRate] = useState(0);
  const [promoFeedback, setPromoFeedback] = useState<{
    type: 'ok' | 'err';
    text: string;
  } | null>(null);

  if (!isOpen) return null;

  const subtotal = items.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );
  const discountAmount = Math.round(subtotal * discountRate * 100) / 100;
  const afterDiscount = Math.max(0, subtotal - discountAmount);
  const shippingFee = afterDiscount >= FREE_SHIPPING_THRESHOLD || afterDiscount === 0 ? 0 : 4.5;
  const total = afterDiscount + shippingFee;
  const progress = Math.min(100, (afterDiscount / FREE_SHIPPING_THRESHOLD) * 100);
  const remaining = Math.max(0, FREE_SHIPPING_THRESHOLD - afterDiscount).toFixed(2);

  const handleApplyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = promoCode.trim().toUpperCase();
    if (cleaned === 'ILEVE10') {
      setDiscountRate(0.1);
      setPromoFeedback({ type: 'ok', text: t.cart.promo10 });
    } else if (cleaned === 'ILEVE15') {
      setDiscountRate(0.15);
      setPromoFeedback({ type: 'ok', text: t.cart.promo15 });
    } else {
      setDiscountRate(0);
      setPromoFeedback({ type: 'err', text: t.cart.promoInvalid });
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end" role="dialog" aria-modal="true">
      <div
        className="fixed inset-0 bg-[#1E1917]/55 backdrop-blur-xs"
        onClick={onClose}
      />

      <aside className="relative z-10 w-full max-w-md bg-[#FAF8F5] h-full flex flex-col border-l border-[#1E1917]/15 shadow-2xl">
        {/* Header */}
        <div className="px-6 py-5 bg-[#FAF8F5] border-b border-[#1E1917]/15 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="w-5 h-5 text-[#1E1917]" />
            <h2 className="font-serif text-2xl font-semibold text-[#1E1917]">
              {t.cart.title}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-9 h-9 rounded-full border border-[#1E1917]/15 flex items-center justify-center text-[#1E1917] hover:bg-[#1E1917]/[0.04] cursor-pointer"
            aria-label={t.blog.close}
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Free Shipping Bar */}
        <div className="px-6 py-3 bg-[#1E1917]/[0.04] border-b border-[#1E1917]/15 space-y-1.5">
          <div className="flex items-center justify-between text-xs">
            <span className="font-medium text-[#1E1917]">{t.cart.freeShippingLabel}</span>
            <span className="text-[#1E1917] font-semibold tabular-nums">
              {afterDiscount >= FREE_SHIPPING_THRESHOLD
                ? t.cart.unlocked
                : `${t.cart.missingAmount} ${remaining}€`}
            </span>
          </div>
          <div className="h-1.5 w-full bg-[#FAF8F5] rounded-full overflow-hidden">
            <div
              className="h-full bg-[#1E1917] transition-all duration-300"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        {/* Items List */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12 space-y-4">
              <div className="w-14 h-14 rounded-full bg-[#1E1917]/[0.04] flex items-center justify-center text-[#1E1917]">
                <ShoppingBag className="w-6 h-6" />
              </div>
              <div className="space-y-1 max-w-xs">
                <h3 className="font-serif text-2xl font-medium text-[#1E1917]">
                  {t.cart.emptyTitle}
                </h3>
                <p className="text-xs text-[#1E1917]/65">{t.cart.emptyDesc}</p>
              </div>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onExplore();
                }}
                className="px-6 py-3 bg-[#1E1917] text-[#FAF8F5] text-xs font-semibold uppercase tracking-wider rounded-full cursor-pointer"
              >
                {t.cart.exploreBtn}
              </button>
            </div>
          ) : (
            items.map((item) => {
              const localized = localizeProduct(item.product, lang);
              return (
                <div
                  key={item.id}
                  className="bg-[#FAF8F5] border border-[#1E1917]/15 rounded-xl p-3.5 flex gap-3.5"
                >
                  <div className="w-20 h-20 rounded-lg overflow-hidden bg-[#1E1917]/[0.04] shrink-0">
                    <img
                      src={localized.image}
                      alt={localized.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex-1 min-w-0 flex flex-col justify-between">
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <h4 className="font-serif text-base font-semibold text-[#1E1917] truncate">
                          {localized.name}
                        </h4>
                        <p className="text-[11px] text-[#1E1917]/65 flex items-center gap-1.5 mt-0.5">
                          <span
                            className="w-3 h-3 rounded-full border border-[#1E1917]/15 inline-block shrink-0"
                            style={{ backgroundColor: item.selectedShade.hex }}
                          />
                          <span className="truncate">{item.selectedShade.name}</span>
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => onRemoveItem(item.id)}
                        className="text-[#1E1917]/45 hover:text-[#1E1917] p-1 cursor-pointer"
                        aria-label={t.cart.removeItemAria}
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>

                    <div className="flex items-center justify-between pt-2">
                      <div className="inline-flex items-center border border-[#1E1917]/15 rounded-full">
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.id, -1)}
                          className="w-7 h-7 flex items-center justify-center text-[#1E1917] hover:bg-[#1E1917]/[0.04] rounded-l-full cursor-pointer"
                          aria-label={t.cart.decreaseQtyAria}
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="px-2.5 text-xs font-semibold tabular-nums">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.id, 1)}
                          className="w-7 h-7 flex items-center justify-center text-[#1E1917] hover:bg-[#1E1917]/[0.04] rounded-r-full cursor-pointer"
                          aria-label={t.cart.increaseQtyAria}
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>
                      <span className="font-serif text-lg font-semibold text-[#1E1917] tabular-nums">
                        {(localized.price * item.quantity).toFixed(2).replace(/\.00$/, '')}€
                      </span>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Footer Totals */}
        {items.length > 0 && (
          <div className="p-6 bg-[#FAF8F5] border-t border-[#1E1917]/15 space-y-4">
            <form onSubmit={handleApplyPromo} className="flex gap-2">
              <input
                type="text"
                value={promoCode}
                onChange={(e) => setPromoCode(e.target.value)}
                placeholder={t.cart.promoPlaceholder}
                className="flex-1 h-10 px-3.5 bg-[#FAF8F5] border border-[#1E1917]/15 rounded-full text-xs focus:outline-none focus:border-[#1E1917]"
              />
              <button
                type="submit"
                className="px-4 h-10 bg-[#1E1917] hover:bg-[#1E1917] text-[#FAF8F5] text-xs font-semibold uppercase tracking-wider rounded-full transition-colors cursor-pointer"
              >
                {t.cart.applyBtn}
              </button>
            </form>

            {promoFeedback && (
              <p
                className={`text-xs ${
                  promoFeedback.type === 'ok' ? 'text-[#1E1917]' : 'text-[#1E1917]'
                }`}
              >
                {promoFeedback.text}
              </p>
            )}

            <div className="space-y-1.5 text-xs text-[#1E1917]/75 tabular-nums">
              <div className="flex justify-between">
                <span>{t.cart.subtotal}</span>
                <span>{subtotal.toFixed(2)}€</span>
              </div>
              {discountAmount > 0 && (
                <div className="flex justify-between text-[#1E1917]">
                  <span>{t.cart.discount}</span>
                  <span>-{discountAmount.toFixed(2)}€</span>
                </div>
              )}
              <div className="flex justify-between">
                <span>{t.cart.shipping}</span>
                <span>{shippingFee === 0 ? t.cart.free : `${shippingFee.toFixed(2)}€`}</span>
              </div>
              <div className="flex justify-between text-base font-semibold text-[#1E1917] pt-2 border-t border-[#1E1917]/15">
                <span>{t.cart.total}</span>
                <span>{total.toFixed(2)}€</span>
              </div>
            </div>

            <button
              type="button"
              onClick={onCheckout}
              className="w-full py-3.5 px-6 bg-[#1E1917] hover:bg-[#1E1917]/85 text-[#FAF8F5] text-xs font-semibold uppercase tracking-[0.16em] rounded-full flex items-center justify-center gap-2 transition-colors cursor-pointer"
            >
              <Lock className="w-3.5 h-3.5" />
              <span>{t.cart.checkoutBtn}</span>
            </button>

            <p className="text-[11px] text-center text-[#1E1917]/65">
              {t.cart.ssl} · {t.cart.cod}
            </p>
          </div>
        )}
      </aside>
    </div>
  );
};
