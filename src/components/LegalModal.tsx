import React from 'react';
import { X } from 'lucide-react';
import { LegalDocId } from '../types/index.ts';
import { LEGAL_DOCUMENTS } from '../data/editorialData.ts';
import { useLanguage } from '../i18n/LanguageContext.tsx';

interface LegalModalProps {
  docId: LegalDocId | null;
  onClose: () => void;
}

export const LegalModal: React.FC<LegalModalProps> = ({ docId, onClose }) => {
  const { lang, t } = useLanguage();
  if (!docId) return null;

  const doc = LEGAL_DOCUMENTS[docId];

  return (
    <div
      className="fixed inset-0 z-50 bg-[#1E1917]/65 backdrop-blur-xs flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="ileve-legal-title"
    >
      <div className="bg-[#FAF8F5] border border-[#1E1917]/15 rounded-xl shadow-2xl max-w-2xl w-full max-h-[85vh] flex flex-col overflow-hidden">
        <div className="px-6 py-5 border-b border-[#1E1917]/15 bg-[#FAF8F5] flex items-start justify-between gap-4">
          <div>
            <h2
              id="ileve-legal-title"
              className="font-serif text-2xl font-semibold text-[#1E1917]"
            >
              {doc.title[lang]}
            </h2>
            <p className="text-xs text-[#1E1917]/65 mt-1">{doc.updated[lang]}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-10 h-10 flex items-center justify-center rounded-full border border-[#1E1917]/15 text-[#1E1917] hover:bg-[#1E1917]/[0.04] transition-colors cursor-pointer"
            aria-label={t.blog.close}
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 overflow-y-auto space-y-6 text-sm text-[#1E1917]/80 leading-relaxed">
          {doc.sections.map((sec) => (
            <section key={sec.heading[lang]} className="space-y-1.5">
              <h3 className="font-semibold text-[#1E1917]">{sec.heading[lang]}</h3>
              <p>{sec.body[lang]}</p>
            </section>
          ))}
        </div>

        <div className="px-6 py-4 bg-[#FAF8F5] border-t border-[#1E1917]/15 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-6 py-2.5 bg-[#1E1917] hover:bg-[#1E1917] text-[#FAF8F5] text-xs font-semibold tracking-wider uppercase rounded-full transition-colors cursor-pointer"
          >
            {t.blog.close}
          </button>
        </div>
      </div>
    </div>
  );
};
