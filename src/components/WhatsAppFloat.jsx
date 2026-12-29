import { motion } from 'framer-motion';
import { MessageCircle } from 'lucide-react';
import { useLanguage } from '../context/useLanguage';
import { useSiteSettings } from '../context/useSiteSettings';
import { buildWhatsAppUrl } from '../data/storeConfig';
import { UI_STRINGS } from '../i18n/translations';

export function WhatsAppFloat() {
  const { settings } = useSiteSettings();
  const { lang, t } = useLanguage();

  const href = buildWhatsAppUrl(
    settings.contact?.whatsappNumber,
    lang === 'hi'
      ? 'नमस्ते नूर एंड लूम, मुझे स्टाइलिंग और परिधान के बारे में सहायता चाहिए।'
      : 'Hello Noor & Loom Atelier, I would like personal styling assistance.',
  );

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.85, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.55, delay: 0.65, ease: [0.22, 1, 0.36, 1] }}
      className="fixed bottom-5 right-5 z-40"
    >
      <span
        aria-hidden="true"
        className="ambient-pulse-ring pointer-events-none absolute inset-0 rounded-full brand-gradient-bg"
      />
      <motion.a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={t(UI_STRINGS.nav.whatsappCta)}
        whileHover={{ y: -3, scale: 1.04 }}
        whileTap={{ scale: 0.96 }}
        transition={{ type: 'spring', stiffness: 400, damping: 24 }}
        className="relative group inline-flex items-center gap-2.5 rounded-full px-4 py-3 text-sm font-semibold text-white brand-gradient-bg shadow-xl hover:shadow-2xl transition-shadow"
      >
        <MessageCircle className="h-5 w-5" aria-hidden="true" />
        <span className="hidden sm:inline">{t(UI_STRINGS.nav.whatsappCta)}</span>
      </motion.a>
    </motion.div>
  );
}
