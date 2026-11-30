import React, { useState } from 'react';
import { X, CheckCircle2, Lock, AlertCircle, Loader2 } from 'lucide-react';
import { CartItem } from '../types/index.ts';
import { useLanguage } from '../i18n/LanguageContext.tsx';
import { FORMSPREE_ENDPOINT } from '../config/appMeta.ts';

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onOrderComplete: () => void;
}

export const CheckoutModal: React.FC<CheckoutModalProps> = ({
  isOpen,
  onClose,
  items,
  onOrderComplete,
}) => {
  const { t, lang } = useLanguage();
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('');
  const [postalCode, setPostalCode] = useState('');
  const [phone, setPhone] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<'card' | 'apple' | 'bizum' | 'cod'>('card');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [confirmedTotal, setConfirmedTotal] = useState<number | null>(null);
  const [orderDone, setOrderDone] = useState(false);

  if (!isOpen) return null;

  const subtotal = items.reduce((sum, i) => sum + i.product.price * i.quantity, 0);
  const shipping = subtotal >= 30 ? 0 : 4.5;
  const total = subtotal + shipping;
  const itemCount = items.reduce((s, i) => s + i.quantity, 0);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError('');
    setIsSubmitting(true);

    const paymentLabel =
      paymentMethod === 'card'
        ? t.checkout.card
        : paymentMethod === 'apple'
        ? 'Apple Pay'
        : paymentMethod === 'bizum'
        ? 'Bizum'
        : t.checkout.cod;

    const orderLines = items
      .map(
        (i) =>
          `${i.quantity}x ${i.product.name} (${i.selectedShade.name}) — ${(i.product.price * i.quantity).toFixed(2)}€`
      )
      .join('\n');

    try {
      const res = await fetch(FORMSPREE_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          formType: 'checkout_order',
          language: lang,
          fullName: fullName.trim(),
          email: email.trim(),
          address: address.trim(),
          city: city.trim(),
          postalCode: postalCode.trim(),
          phone: phone.trim(),
          paymentMethod: paymentLabel,
          itemsSummary: orderLines,
          subtotal: `${subtotal.toFixed(2)}€`,
          shipping: shipping === 0 ? t.checkout.freeShippingText : `${shipping.toFixed(2)}€`,
          total: `${total.toFixed(2)}€`,
          _subject: `ILEVÉ Comanda Nova — ${fullName.trim()} (${total.toFixed(2)}€)`,
        }),
      });

      if (!res.ok) {
        setSubmitError(t.checkout.submitError);
        return;
      }

      setConfirmedTotal(total);
      setOrderDone(true);
      onOrderComplete();
    } catch {
      setSubmitError(t.checkout.submitError);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleResetAndClose = () => {
    setOrderDone(false);
    setSubmitError('');
    setConfirmedTotal(null);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-[#1E1917]/65 backdrop-blur-xs flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
    >
      <div className="bg-[#FAF8F5] border border-[#1E1917]/15 rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto relative p-6 sm:p-8">
        <button
          type="button"
          onClick={handleResetAndClose}
          className="absolute top-4 right-4 w-9 h-9 rounded-full bg-[#FAF8F5] border border-[#1E1917]/15 flex items-center justify-center text-[#1E1917] cursor-pointer"
          aria-label={t.blog.close}
        >
          <X className="w-4 h-4" />
        </button>

        {orderDone ? (
          <div className="py-6 text-center space-y-5">
            <div className="w-14 h-14 rounded-full bg-[#1E1917]/[0.04] text-[#1E1917] flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <div className="space-y-1">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#1E1917]">
                {t.checkout.thanksEyebrow}
              </p>
              <h2 className="font-serif text-3xl font-semibold text-[#1E1917]">
                {t.checkout.confirmedPrefix} #ILV-2611 {t.checkout.confirmedSuffix}
              </h2>
              <p className="text-xs sm:text-sm text-[#1E1917]/75">
                {t.checkout.confirmedBody1} <strong>{email}</strong>. {t.checkout.confirmedBody2}
              </p>
            </div>

            <div className="bg-[#FAF8F5] border border-[#1E1917]/15 rounded-xl p-4 text-left text-xs space-y-2">
              <p>
                <strong>{t.checkout.recipient}</strong> {fullName} ({phone})
              </p>
              <p>
                <strong>{t.checkout.deliveryAddress}</strong> {address}, {postalCode} {city}
              </p>
              <p>
                <strong>{t.checkout.paymentMethod}</strong>{' '}
                {paymentMethod === 'card'
                  ? t.checkout.card
                  : paymentMethod === 'apple'
                  ? 'Apple Pay'
                  : paymentMethod === 'bizum'
                  ? 'Bizum'
                  : t.checkout.cod}
              </p>
              <p className="tabular-nums">
                <strong>{t.checkout.totalCharged}</strong> {(confirmedTotal ?? total).toFixed(2)}€
              </p>
            </div>

            <button
              type="button"
              onClick={handleResetAndClose}
              className="px-7 py-3 bg-[#1E1917] text-[#FAF8F5] text-xs font-semibold uppercase tracking-wider rounded-full cursor-pointer"
            >
              {t.checkout.backBtn}
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-1 pr-8">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#1E1917]">
                {t.checkout.eyebrow}
              </p>
              <h2 className="font-serif text-3xl font-semibold text-[#1E1917]">
                {t.checkout.title}
              </h2>
              <p className="text-xs text-[#1E1917]/65">{t.checkout.subtitle}</p>
            </div>

            {submitError && (
              <div
                role="alert"
                className="p-3.5 rounded-xl bg-[#1E1917] border border-[#1E1917] text-[#FAF8F5] text-xs font-medium flex items-center gap-2"
              >
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{submitError}</span>
              </div>
            )}

            <div className="space-y-3">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-[#1E1917]">
                {t.checkout.shippingHeader}
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <input
                  required
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder={t.checkout.fullName}
                  className="h-11 px-4 bg-[#FAF8F5] border border-[#1E1917]/15 rounded-xl text-sm"
                />
                <input
                  required
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={t.checkout.email}
                  className="h-11 px-4 bg-[#FAF8F5] border border-[#1E1917]/15 rounded-xl text-sm"
                />
                <input
                  required
                  type="text"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder={t.checkout.address}
                  className="sm:col-span-2 h-11 px-4 bg-[#FAF8F5] border border-[#1E1917]/15 rounded-xl text-sm"
                />
                <input
                  required
                  type="text"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  placeholder={t.checkout.city}
                  className="h-11 px-4 bg-[#FAF8F5] border border-[#1E1917]/15 rounded-xl text-sm"
                />
                <div className="grid grid-cols-2 gap-3">
                  <input
                    required
                    type="text"
                    value={postalCode}
                    onChange={(e) => setPostalCode(e.target.value)}
                    placeholder={t.checkout.postalCode}
                    className="h-11 px-3.5 bg-[#FAF8F5] border border-[#1E1917]/15 rounded-xl text-sm"
                  />
                  <input
                    required
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder={t.checkout.phone}
                    className="h-11 px-3.5 bg-[#FAF8F5] border border-[#1E1917]/15 rounded-xl text-sm"
                  />
                </div>
              </div>
            </div>

            <div className="space-y-2.5">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-[#1E1917]">
                {t.checkout.paymentHeader}
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-xs">
                {[
                  { id: 'card', title: t.checkout.card, sub: 'Visa / MC' },
                  { id: 'apple', title: 'Apple Pay', sub: t.checkout.applePaySub },
                  { id: 'bizum', title: 'Bizum', sub: t.checkout.bizumSub },
                  { id: 'cod', title: t.checkout.cod, sub: t.checkout.codSub },
                ].map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => setPaymentMethod(m.id as 'card' | 'apple' | 'bizum' | 'cod')}
                    className={`p-3 rounded-xl border text-left transition-colors cursor-pointer ${
                      paymentMethod === m.id
                        ? 'bg-[#1E1917] text-[#FAF8F5] border-[#1E1917]'
                        : 'bg-[#FAF8F5] text-[#1E1917] border-[#1E1917]/15'
                    }`}
                  >
                    <span className="block font-semibold">{m.title}</span>
                    <span className="block text-[10px] opacity-75">{m.sub}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="bg-[#FAF8F5] border border-[#1E1917]/15 rounded-xl p-4 space-y-1.5 text-xs tabular-nums">
              <div className="flex justify-between text-[#1E1917]/75">
                <span>
                  {t.checkout.subtotal} ({itemCount} {t.checkout.itemsWord})
                </span>
                <span>{subtotal.toFixed(2)}€</span>
              </div>
              <div className="flex justify-between text-[#1E1917]/75">
                <span>{t.checkout.shippingCost}</span>
                <span>{shipping === 0 ? t.checkout.freeShippingText : `${shipping.toFixed(2)}€`}</span>
              </div>
              <div className="flex justify-between text-base font-semibold text-[#1E1917] pt-2 border-t border-[#1E1917]/15">
                <span>{t.checkout.totalToPay}</span>
                <span>{total.toFixed(2)}€</span>
              </div>
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-3.5 bg-[#1E1917] hover:bg-[#1E1917]/85 disabled:opacity-60 text-[#FAF8F5] text-xs font-semibold uppercase tracking-[0.16em] rounded-full flex items-center justify-center gap-2 transition-colors cursor-pointer disabled:cursor-wait"
            >
              {isSubmitting ? (
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
              ) : (
                <Lock className="w-3.5 h-3.5" />
              )}
              <span>
                {isSubmitting ? t.checkout.submittingBtn : `${t.checkout.confirmBtn} (${total.toFixed(2)}€)`}
              </span>
            </button>
          </form>
        )}
      </div>
    </div>
  );
};
