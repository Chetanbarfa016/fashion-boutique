import { motion } from 'framer-motion';
import { ArrowUpRight, MessageCircle, Sparkles } from 'lucide-react';
import { useLanguage } from '../context/useLanguage';
import { useSiteSettings } from '../context/useSiteSettings';
import { buildWhatsAppUrl } from '../data/storeConfig';
import { UI_STRINGS } from '../i18n/translations';

export function OffersSection() {
  const { settings } = useSiteSettings();
  const { t } = useLanguage();
  const { offers, contact } = settings;
  const mainOffer = offers?.mainOffer;
  const promoCards = offers?.promoCards || [];

  const mainWhatsappUrl = buildWhatsAppUrl(contact?.whatsappNumber, t(mainOffer?.whatsappPrompt));

  return (
    <section id="offers" className="py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12"
        >
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.26em] brand-primary-text">
              {t(UI_STRINGS.offers.eyebrow)}
            </p>
            <h2 className="mt-3 font-display text-3xl sm:text-5xl font-semibold tracking-tight text-stone-950 dark:text-stone-50">
              {t(UI_STRINGS.offers.heading)}
            </h2>
          </div>
          <p className="max-w-md text-sm sm:text-base text-stone-600 dark:text-stone-400 leading-relaxed">
            {t(UI_STRINGS.offers.subheading)}
          </p>
        </motion.div>

        {/* High-Contrast Luxury Editorial Campaign Banner */}
        <motion.div
          initial={{ opacity: 0, y: 28, scale: 0.985 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="luxury-sheen group relative overflow-hidden rounded-[32px] bg-stone-950 text-amber-50 p-8 sm:p-12 lg:p-14 editorial-frame-shadow border border-amber-500/25"
        >
          <motion.div
            animate={{ scale: [1, 1.15, 1], opacity: [0.3, 0.45, 0.3] }}
            transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
            className="pointer-events-none absolute -top-28 -right-28 h-80 w-80 rounded-full blur-3xl brand-gradient-bg"
            aria-hidden="true"
          />
          <motion.div
            animate={{ scale: [1, 1.18, 1], opacity: [0.25, 0.4, 0.25] }}
            transition={{ duration: 11, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
            className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-rose-800/35 blur-3xl"
            aria-hidden="true"
          />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8">
              <span className="inline-flex items-center gap-2 rounded-full border border-amber-400/35 bg-amber-500/10 px-4 py-1 text-xs font-semibold uppercase tracking-[0.22em] text-amber-300">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{t(mainOffer?.badge)}</span>
              </span>
              <h3 className="mt-5 font-display text-2xl sm:text-4xl font-semibold tracking-tight leading-tight text-white">
                {t(mainOffer?.title)}
              </h3>
              <p className="mt-4 max-w-2xl text-sm sm:text-base text-stone-300 leading-relaxed">
                {t(mainOffer?.description)}
              </p>
            </div>

            <div className="lg:col-span-4 flex lg:justify-end">
              <motion.a
                href={mainWhatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ y: -2, scale: 1.03 }}
                whileTap={{ scale: 0.98 }}
                transition={{ type: 'spring', stiffness: 400, damping: 24 }}
                className="inline-flex items-center gap-2.5 rounded-full px-7 py-4 text-sm font-semibold text-white brand-gradient-bg shadow-xl"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>{t(mainOffer?.ctaText)}</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </motion.a>
            </div>
          </div>
        </motion.div>

        {/* 3 Promotional Campaign Cards */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
          {promoCards.map((card, idx) => {
            const waUrl = buildWhatsAppUrl(
              contact?.whatsappNumber,
              `Hello Noor & Loom Atelier, I would like to enquire about: ${t(card.title)}.`,
            );
            return (
              <motion.article
                key={card.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={{ y: -6 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.6, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
                className="group rounded-[24px] border border-stone-900/10 dark:border-stone-100/10 bg-white dark:bg-[#151210] p-7 flex flex-col justify-between gap-6 editorial-frame-shadow"
              >
                <div>
                  <span className="inline-block rounded-full border border-amber-800/20 dark:border-amber-400/25 bg-amber-500/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] brand-primary-text">
                    {t(card.tag)}
                  </span>
                  <h4 className="mt-4 font-display text-xl sm:text-2xl font-semibold text-stone-950 dark:text-stone-50">
                    {t(card.title)}
                  </h4>
                  <p className="mt-2.5 text-sm text-stone-600 dark:text-stone-400 leading-relaxed">
                    {t(card.description)}
                  </p>
                </div>

                <a
                  href={waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] brand-primary-text group-hover:underline"
                >
                  <span>{t(card.ctaText)}</span>
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-0.5" aria-hidden="true" />
                </a>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
