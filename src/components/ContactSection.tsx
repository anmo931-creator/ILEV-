import React, { useState } from 'react';
import { MapPin, Mail, Phone, Clock, CheckCircle2, AlertCircle, Send, Loader2 } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext.tsx';
import { FORMSPREE_ENDPOINT } from '../config/appMeta.ts';

export const ContactSection: React.FC = () => {
  const { t, lang } = useLanguage();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState(0);
  const [message, setMessage] = useState('');
  const [privacyAccepted, setPrivacyAccepted] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setErrorMsg(t.contact.errorName);
      return;
    }
    if (!email.trim() || !email.includes('@')) {
      setErrorMsg(t.contact.errorEmail);
      return;
    }
    if (!message.trim()) {
      setErrorMsg(t.contact.errorMessage);
      return;
    }
    if (!privacyAccepted) {
      setErrorMsg(t.contact.errorPrivacy);
      return;
    }

    setErrorMsg('');
    setIsSubmitting(true);

    try {
      const selectedTopic = t.contact.topics[topic] ?? t.contact.topics[0];
      const res = await fetch(FORMSPREE_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          formType: 'contact',
          language: lang,
          name: name.trim(),
          email: email.trim(),
          topic: selectedTopic,
          message: message.trim(),
          privacyAccepted: true,
          _subject: `ILEVÉ Contacte — ${selectedTopic}`,
        }),
      });

      if (!res.ok) {
        setErrorMsg(t.contact.submitError);
        return;
      }

      setSubmitted(true);
    } catch {
      setErrorMsg(t.contact.submitError);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="py-12 sm:py-16 bg-[#FAF8F5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Header */}
        <div className="max-w-2xl space-y-2 border-b border-[#1E1917]/15 pb-8">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#1E1917]">
            {t.contact.eyebrow}
          </p>
          <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-medium text-[#1E1917]">
            {t.contact.title}
          </h1>
          <p className="text-sm sm:text-base text-[#1E1917]/75 leading-relaxed">
            {t.contact.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left Column: Physical Address, Email, Phone, Opening Hours */}
          <div className="lg:col-span-5 bg-[#1E1917] text-[#FAF8F5] rounded-2xl p-6 sm:p-8 space-y-6 shadow-lg">
            <h2 className="font-serif text-2xl font-medium text-[#FAF8F5]">
              {t.contact.directInfoTitle}
            </h2>

            <div className="space-y-5 text-sm">
              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-full bg-[#FAF8F5]/10 flex items-center justify-center shrink-0">
                  <MapPin className="w-4 h-4 text-[#FAF8F5]" />
                </div>
                <div className="space-y-1">
                  <p className="text-xs uppercase tracking-wider text-[#FAF8F5]/60">
                    {t.contact.addressLabel}
                  </p>
                  <p className="font-medium text-[#FAF8F5]">{t.contact.addressValue}</p>
                  <p className="text-xs text-[#FAF8F5]/80">{t.contact.addressSecondary}</p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-full bg-[#FAF8F5]/10 flex items-center justify-center shrink-0">
                  <Mail className="w-4 h-4 text-[#FAF8F5]" />
                </div>
                <div className="space-y-1">
                  <p className="text-xs uppercase tracking-wider text-[#FAF8F5]/60">
                    {t.contact.emailLabel}
                  </p>
                  <a
                    href={`mailto:${t.contact.emailValue}`}
                    className="font-medium text-[#FAF8F5] hover:text-[#FAF8F5]/75 transition-colors"
                  >
                    {t.contact.emailValue}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-full bg-[#FAF8F5]/10 flex items-center justify-center shrink-0">
                  <Phone className="w-4 h-4 text-[#FAF8F5]" />
                </div>
                <div className="space-y-1 tabular-nums">
                  <p className="text-xs uppercase tracking-wider text-[#FAF8F5]/60">
                    {t.contact.phoneLabel}
                  </p>
                  <p className="font-medium text-[#FAF8F5]">{t.contact.phoneValue}</p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-full bg-[#FAF8F5]/10 flex items-center justify-center shrink-0">
                  <Clock className="w-4 h-4 text-[#FAF8F5]" />
                </div>
                <div className="space-y-1">
                  <p className="text-xs uppercase tracking-wider text-[#FAF8F5]/60">
                    {t.contact.hoursLabel}
                  </p>
                  <p className="font-medium text-[#FAF8F5]">{t.contact.hoursValue}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Validated Message & Quote Form */}
          <div className="lg:col-span-7 bg-[#FAF8F5] border border-[#1E1917]/15 rounded-2xl p-6 sm:p-8 shadow-sm">
            {submitted ? (
              <div className="py-10 text-center space-y-4">
                <div className="w-14 h-14 rounded-full bg-[#1E1917]/[0.04] text-[#1E1917] flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-7 h-7" />
                </div>
                <h2 className="font-serif text-3xl font-semibold text-[#1E1917]">
                  {t.contact.successTitle}
                </h2>
                <p className="text-sm text-[#1E1917]/75 max-w-md mx-auto leading-relaxed">
                  {t.contact.successBody}
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setName('');
                    setEmail('');
                    setMessage('');
                    setPrivacyAccepted(false);
                  }}
                  className="px-6 py-3 bg-[#1E1917] hover:bg-[#1E1917] text-[#FAF8F5] text-xs font-semibold uppercase tracking-wider rounded-full transition-colors cursor-pointer"
                >
                  {t.contact.sendAnotherBtn}
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                <div className="space-y-1">
                  <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#1E1917]">
                    {t.contact.formTitle}
                  </h2>
                  <p className="text-xs sm:text-sm text-[#1E1917]/65">{t.contact.formSubtitle}</p>
                </div>

                {errorMsg && (
                  <div
                    role="alert"
                    className="p-3.5 rounded-xl bg-[#1E1917] border border-[#1E1917] text-[#FAF8F5] text-xs font-medium flex items-center gap-2"
                  >
                    <AlertCircle className="w-4 h-4 shrink-0" />
                    <span>{errorMsg}</span>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-semibold uppercase tracking-wider text-[#1E1917]"
                    >
                      {t.contact.nameLabel}
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder={t.contact.namePlaceholder}
                      className="w-full h-11 px-4 bg-[#FAF8F5] border border-[#1E1917]/15 focus:border-[#1E1917] focus:outline-none rounded-xl text-sm text-[#1E1917]"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-semibold uppercase tracking-wider text-[#1E1917]"
                    >
                      {t.contact.emailInputLabel}
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder={t.contact.emailPlaceholder}
                      className="w-full h-11 px-4 bg-[#FAF8F5] border border-[#1E1917]/15 focus:border-[#1E1917] focus:outline-none rounded-xl text-sm text-[#1E1917]"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="contact-topic"
                    className="block text-xs font-semibold uppercase tracking-wider text-[#1E1917]"
                  >
                    {t.contact.topicLabel}
                  </label>
                  <select
                    id="contact-topic"
                    value={topic}
                    onChange={(e) => setTopic(Number(e.target.value))}
                    className="w-full h-11 px-4 bg-[#FAF8F5] border border-[#1E1917]/15 focus:border-[#1E1917] focus:outline-none rounded-xl text-sm text-[#1E1917]"
                  >
                    {t.contact.topics.map((opt, idx) => (
                      <option key={opt} value={idx}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-semibold uppercase tracking-wider text-[#1E1917]"
                  >
                    {t.contact.messageLabel}
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder={t.contact.messagePlaceholder}
                    className="w-full p-4 bg-[#FAF8F5] border border-[#1E1917]/15 focus:border-[#1E1917] focus:outline-none rounded-xl text-sm text-[#1E1917]"
                  />
                </div>

                <label className="flex items-start gap-2.5 text-xs text-[#1E1917]/75 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={privacyAccepted}
                    onChange={(e) => setPrivacyAccepted(e.target.checked)}
                    className="mt-0.5 w-4 h-4 accent-[#1E1917] cursor-pointer"
                  />
                  <span>{t.contact.privacyCheck}</span>
                </label>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full sm:w-auto px-8 py-3.5 bg-[#1E1917] hover:bg-[#1E1917]/85 disabled:opacity-60 text-[#FAF8F5] text-xs font-semibold uppercase tracking-[0.16em] rounded-full inline-flex items-center justify-center gap-2 transition-colors cursor-pointer disabled:cursor-wait"
                >
                  {isSubmitting ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  ) : (
                    <Send className="w-4 h-4" />
                  )}
                  <span>{isSubmitting ? t.contact.submittingBtn : t.contact.submitBtn}</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
