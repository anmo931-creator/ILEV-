import React from 'react';
import { MapPin, Mail, Phone, Clock } from 'lucide-react';
import { PageId, LegalDocId, ProductCategory } from '../types/index.ts';
import { IleveLogo } from './IleveLogo.tsx';
import { useLanguage } from '../i18n/LanguageContext.tsx';
import { APP_UPDATED_DATE, APP_VERSION } from '../config/appMeta.ts';

interface FooterProps {
  onNavigate: (page: PageId) => void;
  onSelectCategory: (cat: ProductCategory) => void;
  onOpenLegal: (doc: LegalDocId) => void;
}

export const Footer: React.FC<FooterProps> = ({
  onNavigate,
  onSelectCategory,
  onOpenLegal,
}) => {
  const { t } = useLanguage();

  return (
    <footer className="bg-[#1E1917] text-[#FAF8F5] border-t border-[#FAF8F5]/15">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-[#FAF8F5]/15">
          {/* Column 1: Brand Identity */}
          <div className="md:col-span-4 space-y-4">
            <IleveLogo variant="light" size="lg" />
            <p className="text-sm text-[#FAF8F5]/80 leading-relaxed max-w-sm">
              {t.footer.brandDesc}
            </p>
            <p className="text-xs text-[#FAF8F5]/75 tracking-wider uppercase font-medium">
              {t.story.badgeVegan} · {t.story.badgeCraft}
            </p>
          </div>

          {/* Column 2: Site Navigation */}
          <div className="md:col-span-2 space-y-4">
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#FAF8F5]">
              {t.footer.colNav}
            </h3>
            <ul className="space-y-2.5 text-sm text-[#FAF8F5]/80">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('inici')}
                  className="hover:text-[#FAF8F5] transition-colors cursor-pointer"
                >
                  {t.nav.home}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('cataleg')}
                  className="hover:text-[#FAF8F5] transition-colors cursor-pointer"
                >
                  {t.nav.catalog}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('quisom')}
                  className="hover:text-[#FAF8F5] transition-colors cursor-pointer"
                >
                  {t.nav.about}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('blog')}
                  className="hover:text-[#FAF8F5] transition-colors cursor-pointer"
                >
                  {t.nav.blog}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('tracking')}
                  className="hover:text-[#FAF8F5] transition-colors cursor-pointer"
                >
                  {t.nav.tracking}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('contacte')}
                  className="hover:text-[#FAF8F5] transition-colors cursor-pointer"
                >
                  {t.nav.contact}
                </button>
              </li>
            </ul>
          </div>

          {/* Column 3: 6 Separated Product Groups */}
          <div className="md:col-span-3 space-y-4">
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#FAF8F5]">
              {t.footer.colCatalog}
            </h3>
            <ul className="space-y-2.5 text-sm text-[#FAF8F5]/80">
              <li>
                <button
                  type="button"
                  onClick={() => onSelectCategory('lipstick')}
                  className="hover:text-[#FAF8F5] transition-colors cursor-pointer"
                >
                  {t.footer.linkLipsticks}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onSelectCategory('gloss')}
                  className="hover:text-[#FAF8F5] transition-colors cursor-pointer"
                >
                  {t.footer.linkGlosses}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onSelectCategory('lipliner')}
                  className="hover:text-[#FAF8F5] transition-colors cursor-pointer"
                >
                  {t.footer.linkLiners}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onSelectCategory('pouch')}
                  className="hover:text-[#FAF8F5] transition-colors cursor-pointer"
                >
                  {t.footer.linkPouches}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onSelectCategory('dual')}
                  className="hover:text-[#FAF8F5] transition-colors cursor-pointer"
                >
                  {t.footer.link2in1}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onSelectCategory('set')}
                  className="hover:text-[#FAF8F5] transition-colors cursor-pointer"
                >
                  {t.footer.linkSets}
                </button>
              </li>
            </ul>
          </div>

          {/* Column 4: Flagship Boutique & Contact Info */}
          <div className="md:col-span-3 space-y-4">
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#FAF8F5]">
              {t.footer.colContact}
            </h3>
            <ul className="space-y-3 text-sm text-[#FAF8F5]/80">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#FAF8F5] shrink-0 mt-0.5" />
                <span>{t.contact.addressValue}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#FAF8F5] shrink-0" />
                <a
                  href={`mailto:${t.contact.emailValue}`}
                  className="hover:text-[#FAF8F5] transition-colors"
                >
                  {t.contact.emailValue}
                </a>
              </li>
              <li className="flex items-center gap-2.5 tabular-nums">
                <Phone className="w-4 h-4 text-[#FAF8F5] shrink-0" />
                <span>{t.contact.phoneValue}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Clock className="w-4 h-4 text-[#FAF8F5] shrink-0" />
                <span>{t.footer.hours}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright + Required Legal Links (Avís Legal, Privacitat, Cookies) */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#FAF8F5]/65">
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-x-3 gap-y-1">
            <p>
              © {new Date().getFullYear()} ILEVÉ Beauté S.L. · {t.footer.rights}
            </p>
            <span className="text-[#FAF8F5]/30" aria-hidden="true">
              |
            </span>
            <p className="tabular-nums font-medium text-[#FAF8F5]/80">
              {APP_UPDATED_DATE} · {t.footer.versionWord} {APP_VERSION}
            </p>
          </div>

          <nav className="flex items-center gap-6" aria-label="Legal">
            <button
              type="button"
              onClick={() => onOpenLegal('avis-legal')}
              className="hover:text-[#FAF8F5] transition-colors cursor-pointer py-1"
            >
              {t.footer.legal}
            </button>
            <button
              type="button"
              onClick={() => onOpenLegal('privacitat')}
              className="hover:text-[#FAF8F5] transition-colors cursor-pointer py-1"
            >
              {t.footer.privacy}
            </button>
            <button
              type="button"
              onClick={() => onOpenLegal('cookies')}
              className="hover:text-[#FAF8F5] transition-colors cursor-pointer py-1"
            >
              {t.footer.cookies}
            </button>
          </nav>
        </div>
      </div>
    </footer>
  );
};
