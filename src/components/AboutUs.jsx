import { motion, useScroll, useTransform } from 'framer-motion';
import { Compass, Feather, MessageCircle, Scissors, Sparkles } from 'lucide-react';
import { useRef } from 'react';
import { useLanguage } from '../context/useLanguage';
import { useSiteSettings } from '../context/useSiteSettings';
import { resolveImage } from '../data/imageMap';
import { buildWhatsAppUrl } from '../data/storeConfig';
import { UI_STRINGS } from '../i18n/translations';

export function AboutUs() {
  const { settings } = useSiteSettings();
  const { lang, t } = useLanguage();
  const { aboutOverrides, contact } = settings;
  const sectionRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });
  const photoY = useTransform(scrollYProgress, [0, 1], [24, -24]);

  const aboutImg = resolveImage(aboutOverrides?.aboutImage, 'about-atelier');
  const whatsappHref = buildWhatsAppUrl(
    contact?.whatsappNumber,
    lang === 'hi'
      ? 'नमस्ते नूर एंड लूम, मैं बुटीक में निजी फिटिंग और फैब्रिक परामर्श बुक करना चाहता/चाहती हूँ।'
      : 'Hello Noor & Loom Atelier, I would like to schedule a private fitting and fabric consultation.',
  );

  return (
    <section
      id="atelier"
      ref={sectionRef}
      className="py-20 sm:py-28 bg-white/60 dark:bg-stone-950/40 border-y border-stone-900/8 dark:border-stone-100/8 overflow-hidden"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          {/* Atelier Craftsmanship Visual */}
          <motion.div
            initial={{ clipPath: 'inset(10% 0% 10% 0% round 28px)', opacity: 0 }}
            whileInView={{ clipPath: 'inset(0% 0% 0% 0% round 28px)', opacity: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 relative"
          >
            <div className="luxury-sheen group aspect-[4/3] rounded-[28px] overflow-hidden editorial-frame-shadow border border-stone-900/10 dark:border-stone-100/10">
              <motion.img
                style={{ y: photoY, scale: 1.06 }}
                src={aboutImg}
                alt={`${settings.brand.name} bespoke tailoring atelier`}
                loading="lazy"
                className="h-full w-full object-cover"
              />
            </div>

            {/* Decorative Editorial Accent Card */}
            <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={{ y: -4 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.55, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
                className="group rounded-2xl border border-stone-900/10 dark:border-stone-100/10 bg-[#faf7f2] dark:bg-[#151210] p-5 editorial-frame-shadow"
              >
                <div className="inline-flex h-9 w-9 items-center justify-center rounded-xl brand-gradient-bg text-white mb-3 transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-3">
                  <Feather className="h-4 w-4" aria-hidden="true" />
                </div>
                <h3 className="font-display text-lg font-semibold text-stone-950 dark:text-stone-50">
                  {t(UI_STRINGS.about.pillar1Title)}
                </h3>
                <p className="mt-1.5 text-xs sm:text-sm text-stone-600 dark:text-stone-400 leading-relaxed">
                  {t(UI_STRINGS.about.pillar1Text)}
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={{ y: -4 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.55, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
                className="group rounded-2xl border border-stone-900/10 dark:border-stone-100/10 bg-[#faf7f2] dark:bg-[#151210] p-5 editorial-frame-shadow"
              >
                <div className="inline-flex h-9 w-9 items-center justify-center rounded-xl brand-gradient-bg text-white mb-3 transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3">
                  <Scissors className="h-4 w-4" aria-hidden="true" />
                </div>
                <h3 className="font-display text-lg font-semibold text-stone-950 dark:text-stone-50">
                  {t(UI_STRINGS.about.pillar2Title)}
                </h3>
                <p className="mt-1.5 text-xs sm:text-sm text-stone-600 dark:text-stone-400 leading-relaxed">
                  {t(UI_STRINGS.about.pillar2Text)}
                </p>
              </motion.div>
            </div>
          </motion.div>

          {/* Editorial Narrative + Mission & Vision */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.26em] brand-primary-text">
              {t(UI_STRINGS.about.eyebrow)}
            </p>
            <h2 className="mt-3 font-display text-3xl sm:text-5xl font-semibold tracking-tight leading-[1.12] text-stone-950 dark:text-stone-50">
              {t(aboutOverrides?.title)}
            </h2>

            <p className="mt-5 font-editorial italic text-xl sm:text-2xl leading-snug text-stone-800 dark:text-amber-100/90">
              {t(aboutOverrides?.lead)}
            </p>
            <p className="mt-4 text-sm sm:text-base leading-relaxed text-stone-600 dark:text-stone-300">
              {t(aboutOverrides?.body)}
            </p>

            {/* Mission & Vision Cards */}
            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <motion.div
                whileHover={{ y: -3 }}
                transition={{ type: 'spring', stiffness: 360, damping: 26 }}
                className="rounded-2xl border border-stone-900/10 dark:border-stone-100/10 bg-white dark:bg-[#151210] p-5"
              >
                <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] brand-primary-text">
                  <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{t(UI_STRINGS.about.missionTitle)}</span>
                </p>
                <p className="mt-2.5 text-sm text-stone-700 dark:text-stone-300 leading-relaxed">
                  {t(aboutOverrides?.mission)}
                </p>
              </motion.div>

              <motion.div
                whileHover={{ y: -3 }}
                transition={{ type: 'spring', stiffness: 360, damping: 26 }}
                className="rounded-2xl border border-stone-900/10 dark:border-stone-100/10 bg-white dark:bg-[#151210] p-5"
              >
                <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] brand-primary-text">
                  <Compass className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{t(UI_STRINGS.about.visionTitle)}</span>
                </p>
                <p className="mt-2.5 text-sm text-stone-700 dark:text-stone-300 leading-relaxed">
                  {t(aboutOverrides?.vision)}
                </p>
              </motion.div>
            </div>

            <div className="mt-8">
              <motion.a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ y: -2, scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                transition={{ type: 'spring', stiffness: 400, damping: 24 }}
                className="luxury-sheen inline-flex items-center gap-2.5 rounded-full px-7 py-3.5 text-sm font-semibold text-white brand-gradient-bg shadow-md hover:shadow-lg transition-shadow"
              >
                <MessageCircle className="relative z-10 h-4 w-4" aria-hidden="true" />
                <span className="relative z-10">{t(UI_STRINGS.about.ctaBook)}</span>
              </motion.a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
