import { Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { useState } from 'react';
import { useLanguage } from '../context/useLanguage';
import { useSiteSettings } from '../context/useSiteSettings';
import { buildWhatsAppUrl } from '../data/storeConfig';
import { UI_STRINGS } from '../i18n/translations';
import { BrandLogo } from './BrandLogo';
import { LegalDialog } from './LegalDialog';

const CURRENT_YEAR = new Date().getFullYear();

export function Footer({ onSelectCategory }) {
  const { settings, categories } = useSiteSettings();
  const { t } = useLanguage();
  const [legalType, setLegalType] = useState(null);
  const { contact, brand } = settings;

  return (
    <footer className="bg-stone-950 text-stone-300 border-t border-stone-800/80">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Brand Editorial Column */}
          <div className="lg:col-span-4 space-y-5">
            <div className="[&_*]:text-stone-100">
              <BrandLogo />
            </div>
            <p className="text-sm text-stone-400 leading-relaxed max-w-sm">
              {t(contact?.footerDescription)}
            </p>
            <div className="flex items-center gap-3">
              {contact?.instagramUrl && (
                <a
                  href={contact.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-stone-800 bg-stone-900 text-stone-300 hover:text-amber-300 hover:border-amber-500/40 transition-colors"
                >
                  <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                  </svg>
                </a>
              )}
              {contact?.facebookUrl && (
                <a
                  href={contact.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-stone-800 bg-stone-900 text-stone-300 hover:text-amber-300 hover:border-amber-500/40 transition-colors"
                >
                  <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                  </svg>
                </a>
              )}
              <a
                href={buildWhatsAppUrl(contact?.whatsappNumber)}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-stone-800 bg-stone-900 text-stone-300 hover:text-amber-300 hover:border-amber-500/40 transition-colors"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* House Links */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold uppercase tracking-[0.22em] text-amber-300">
              {t(UI_STRINGS.footer.exploreHeading)}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <a href="#categories" className="hover:text-white transition-colors">
                  {t(UI_STRINGS.nav.collections)}
                </a>
              </li>
              <li>
                <a href="#lookbook" className="hover:text-white transition-colors">
                  {t(UI_STRINGS.nav.lookbook)}
                </a>
              </li>
              <li>
                <a href="#atelier" className="hover:text-white transition-colors">
                  {t(UI_STRINGS.nav.atelier)}
                </a>
              </li>
              <li>
                <a href="#offers" className="hover:text-white transition-colors">
                  {t(UI_STRINGS.nav.offers)}
                </a>
              </li>
              <li>
                <a href="#visit" className="hover:text-white transition-colors">
                  {t(UI_STRINGS.nav.visit)}
                </a>
              </li>
            </ul>
          </div>

          {/* Departments */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.22em] text-amber-300">
              {t(UI_STRINGS.footer.collectionsHeading)}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {categories.map((cat) => (
                <li key={cat.id}>
                  <a
                    href="#lookbook"
                    onClick={() => onSelectCategory?.(cat.categoryKey)}
                    className="hover:text-white transition-colors"
                  >
                    {t(cat.title)}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Salon Contact & Policies (Zero Admin links) */}
          <div className="lg:col-span-3 space-y-3 text-sm">
            <h3 className="text-xs font-semibold uppercase tracking-[0.22em] text-amber-300">
              {t(UI_STRINGS.footer.connectHeading)}
            </h3>
            <p className="flex items-start gap-2.5 text-stone-400">
              <MapPin className="h-4 w-4 text-amber-400 shrink-0 mt-0.5" aria-hidden="true" />
              <span>{t(contact?.address)}</span>
            </p>
            <p className="flex items-center gap-2.5">
              <Phone className="h-4 w-4 text-amber-400 shrink-0" aria-hidden="true" />
              <a href={contact?.phoneHref || `tel:${contact?.phoneDisplay}`} className="hover:text-white">
                {contact?.phoneDisplay}
              </a>
            </p>
            <p className="flex items-center gap-2.5">
              <Mail className="h-4 w-4 text-amber-400 shrink-0" aria-hidden="true" />
              <a href={`mailto:${contact?.email}`} className="hover:text-white">
                {contact?.email}
              </a>
            </p>
          </div>
        </div>

        <div className="mt-14 pt-8 border-t border-stone-800/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-stone-500">
          <p>
            © {CURRENT_YEAR} {brand.name} {brand.suffix}. {t(UI_STRINGS.footer.copyright)}
          </p>
          <div className="flex items-center gap-6">
            <button
              type="button"
              onClick={() => setLegalType('privacy')}
              className="hover:text-stone-200 transition-colors"
            >
              {t(UI_STRINGS.footer.privacy)}
            </button>
            <button
              type="button"
              onClick={() => setLegalType('terms')}
              className="hover:text-stone-200 transition-colors"
            >
              {t(UI_STRINGS.footer.terms)}
            </button>
          </div>
        </div>
      </div>

      <LegalDialog type={legalType} onClose={() => setLegalType(null)} />
    </footer>
  );
}
