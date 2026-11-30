import React, { createContext, useContext, useState, useEffect } from 'react';
import { Language, UI_TRANSLATIONS } from './translations.ts';

type TranslationObject = typeof UI_TRANSLATIONS['ca'];

interface LanguageContextValue {
  lang: Language;
  setLang: (lang: Language) => void;
  t: TranslationObject;
}

const LanguageContext = createContext<LanguageContextValue | undefined>(undefined);

const STORAGE_KEY = 'ileve-preferred-language';

const TITLE_MAP: Record<Language, string> = {
  ca: 'ILEVÉ | Alta Cosmètica Labial',
  en: 'ILEVÉ | Luxury Lip Cosmetics',
  fr: 'ILEVÉ | Haute Cosmétique Lèvres',
};

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [lang, setLangState] = useState<Language>(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY) as Language | null;
      if (saved === 'ca' || saved === 'en' || saved === 'fr') return saved;
    } catch {
      // ignore storage errors
    }
    return 'ca';
  });

  const setLang = (next: Language) => {
    setLangState(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // ignore storage errors
    }
  };

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = TITLE_MAP[lang];
  }, [lang]);

  const t = UI_TRANSLATIONS[lang] as unknown as TranslationObject;

  return (
    <LanguageContext.Provider value={{ lang, setLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return ctx;
};
