import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'framer-motion';
import { Menu, MessageCircle, Moon, Sun, X } from 'lucide-react';
import { useState } from 'react';
import { useLanguage } from '../context/useLanguage';
import { useSiteSettings } from '../context/useSiteSettings';
import { useTheme } from '../context/useTheme';
import { buildWhatsAppUrl } from '../data/storeConfig';
import { UI_STRINGS } from '../i18n/translations';
import { BrandLogo } from './BrandLogo';

export function Navbar() {
  const { settings } = useSiteSettings();
  const { lang, setLang, t } = useLanguage();
  const { isDark, toggleTheme } = useTheme();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const { scrollY } = useScroll();
  useMotionValueEvent(scrollY, 'change', (latest) => {
    setScrolled(latest > 36);
  });

  const navLinks = [
    { href: '#categories', label: t(UI_STRINGS.nav.collections) },
    { href: '#lookbook', label: t(UI_STRINGS.nav.lookbook) },
    { href: '#atelier', label: t(UI_STRINGS.nav.atelier) },
    { href: '#offers', label: t(UI_STRINGS.nav.offers) },
    { href: '#visit', label: t(UI_STRINGS.nav.visit) },
  ];

  const whatsappHref = buildWhatsAppUrl(
    settings.contact?.whatsappNumber,
    lang === 'hi'
      ? 'नमस्ते नूर एंड लूम, मुझे स्टाइलिंग और परिधान के बारे में सहायता चाहिए।'
      : 'Hello Noor & Loom Atelier, I would love to speak with a boutique stylist.',
  );

  return (
    <motion.header
      initial={{ opacity: 0, y: -16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      className={`sticky top-0 z-30 px-3 sm:px-6 transition-all duration-300 ${
        scrolled ? 'pt-2 pb-1' : 'pt-3 pb-1'
      }`}
    >
      <div className="mx-auto max-w-7xl">
        <nav
          aria-label="Primary"
          className={`glass-panel rounded-2xl border border-stone-900/10 dark:border-stone-100/10 px-4 sm:px-6 editorial-frame-shadow flex items-center justify-between gap-4 transition-all duration-300 ${
            scrolled ? 'py-2.5 shadow-lg' : 'py-3'
          }`}
        >
          <a
            href="#top"
            className="focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-700 rounded-xl"
          >
            <BrandLogo compact />
          </a>

          {/* Desktop Section Links */}
          <ul className="hidden lg:flex items-center gap-7">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="text-sm font-medium tracking-wide text-stone-700 hover:text-stone-950 dark:text-stone-300 dark:hover:text-amber-200 transition-colors relative py-1 after:absolute after:inset-x-0 after:bottom-0 after:h-[1.5px] after:origin-left after:scale-x-0 hover:after:scale-x-100 after:transition-transform after:bg-amber-700 dark:after:bg-amber-400"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          {/* Utility Controls (zero admin buttons anywhere) */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Segmented Bilingual EN | हिन्दी Toggle */}
            <div
              role="group"
              aria-label="Language selection"
              className="inline-flex items-center rounded-full border border-stone-900/12 dark:border-stone-100/12 bg-stone-100/70 dark:bg-stone-900/70 p-0.5"
            >
              <button
                type="button"
                onClick={() => setLang('en')}
                aria-pressed={lang === 'en'}
                className={`px-2.5 py-1 text-xs font-semibold rounded-full transition-all ${
                  lang === 'en'
                    ? 'bg-stone-900 text-amber-50 dark:bg-amber-500 dark:text-stone-950 shadow-xs'
                    : 'text-stone-600 dark:text-stone-300 hover:text-stone-950 dark:hover:text-white'
                }`}
              >
                EN
              </button>
              <button
                type="button"
                onClick={() => setLang('hi')}
                aria-pressed={lang === 'hi'}
                className={`px-2.5 py-1 text-xs font-semibold rounded-full transition-all ${
                  lang === 'hi'
                    ? 'bg-stone-900 text-amber-50 dark:bg-amber-500 dark:text-stone-950 shadow-xs'
                    : 'text-stone-600 dark:text-stone-300 hover:text-stone-950 dark:hover:text-white'
                }`}
              >
                हिन्दी
              </button>
            </div>

            {/* Sun / Moon Dark Mode Toggle */}
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={isDark ? t(UI_STRINGS.nav.switchToLight) : t(UI_STRINGS.nav.switchToDark)}
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-stone-900/12 dark:border-stone-100/12 bg-white/70 dark:bg-stone-900/70 text-stone-800 dark:text-amber-300 hover:scale-105 transition-transform"
            >
              {isDark ? <Sun className="h-4 w-4" aria-hidden="true" /> : <Moon className="h-4 w-4" aria-hidden="true" />}
            </button>

            {/* WhatsApp Stylist CTA */}
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs sm:text-sm font-semibold text-white brand-gradient-bg shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>{t(UI_STRINGS.nav.whatsappCta)}</span>
            </a>

            {/* Mobile Drawer Trigger */}
            <button
              type="button"
              onClick={() => setMobileOpen((o) => !o)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={mobileOpen ? t(UI_STRINGS.nav.closeMenu) : t(UI_STRINGS.nav.openMenu)}
              className="lg:hidden inline-flex h-9 w-9 items-center justify-center rounded-full border border-stone-900/12 dark:border-stone-100/12 text-stone-800 dark:text-stone-100"
            >
              {mobileOpen ? <X className="h-4 w-4" aria-hidden="true" /> : <Menu className="h-4 w-4" aria-hidden="true" />}
            </button>
          </div>
        </nav>

        {/* Mobile Drawer */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              id="mobile-nav-drawer"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.22 }}
              className="lg:hidden mt-2 glass-panel rounded-2xl border border-stone-900/10 dark:border-stone-100/10 p-5 editorial-frame-shadow"
            >
              <ul className="flex flex-col gap-2">
                {navLinks.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      onClick={() => setMobileOpen(false)}
                      className="block rounded-xl px-3 py-2.5 text-base font-medium text-stone-800 dark:text-stone-100 hover:bg-amber-900/5 dark:hover:bg-amber-500/10"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
              <div className="mt-4 pt-4 border-t border-stone-900/10 dark:border-stone-100/10">
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-semibold text-white brand-gradient-bg shadow-sm"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>{t(UI_STRINGS.nav.whatsappCta)}</span>
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.header>
  );
}
