import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowDownRight, ArrowUpRight, MessageCircle, Sparkles } from 'lucide-react';
import { useRef } from 'react';
import { useLanguage } from '../context/useLanguage';
import { useSiteSettings } from '../context/useSiteSettings';
import { resolveImage } from '../data/imageMap';
import { buildWhatsAppUrl } from '../data/storeConfig';
import { UI_STRINGS } from '../i18n/translations';

export function Hero() {
  const { settings } = useSiteSettings();
  const { lang, t } = useLanguage();
  const heroRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const mainFrameY = useTransform(scrollYProgress, [0, 1], [0, -56]);
  const mainFrameScale = useTransform(scrollYProgress, [0, 1], [1, 1.04]);
  const detailFrameY = useTransform(scrollYProgress, [0, 1], [0, 64]);
  const badgeY = useTransform(scrollYProgress, [0, 1], [0, -28]);

  const { heroOverrides, contact } = settings;
  const heroMainImg = resolveImage(heroOverrides?.heroImage, 'hero-main');
  const heroDetailImg = resolveImage(heroOverrides?.heroDetailImage, 'hero-detail');

  const whatsappHref = buildWhatsAppUrl(
    contact?.whatsappNumber,
    lang === 'hi'
      ? 'नमस्ते नूर एंड लूम, मैं आपके नए उत्सव संग्रह और कस्टम स्टाइलिंग के बारे में जानना चाहता/चाहती हूँ।'
      : 'Hello Noor & Loom Atelier, I would like to explore your latest couture edit and book a styling consultation.',
  );

  return (
    <section
      id="top"
      ref={heroRef}
      className="relative overflow-hidden atelier-weave-bg pt-8 pb-20 sm:pt-12 sm:pb-28"
    >
      {/* Breathing Ambient Editorial Wash */}
      <motion.div
        animate={{
          scale: [1, 1.12, 1],
          opacity: [0.18, 0.28, 0.18],
          x: [0, 16, 0],
          y: [0, -12, 0],
        }}
        transition={{ duration: 11, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute -top-28 right-0 h-96 w-96 rounded-full blur-3xl brand-gradient-bg"
        aria-hidden="true"
      />
      <motion.div
        animate={{
          scale: [1, 1.15, 1],
          opacity: [0.15, 0.26, 0.15],
          x: [0, -14, 0],
          y: [0, 16, 0],
        }}
        transition={{ duration: 13, repeat: Infinity, ease: 'easeInOut', delay: 1.5 }}
        className="pointer-events-none absolute bottom-0 -left-24 h-80 w-80 rounded-full bg-rose-900/15 dark:bg-rose-500/15 blur-3xl"
        aria-hidden="true"
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Asymmetric Editorial Copy Column */}
          <div className="lg:col-span-6 relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 18, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="inline-flex items-center gap-2 rounded-full border border-amber-800/20 dark:border-amber-400/25 bg-white/80 dark:bg-stone-900/80 px-4 py-1.5 backdrop-blur-md shadow-xs"
            >
              <Sparkles className="h-3.5 w-3.5 brand-primary-text" aria-hidden="true" />
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-stone-800 dark:text-amber-200">
                {t(heroOverrides?.badge)}
              </span>
            </motion.div>

            {/* Kinetic Staggered Headline */}
            <h1 className="mt-6 font-display text-4xl sm:text-6xl xl:text-[4.25rem] font-semibold tracking-tight leading-[1.06] text-stone-950 dark:text-stone-50">
              <span className="block overflow-hidden">
                <motion.span
                  className="block"
                  initial={{ y: '105%', opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
                >
                  {t(heroOverrides?.headlineLine1)}
                </motion.span>
              </span>
              <span className="block overflow-hidden mt-1">
                <motion.span
                  className="block font-editorial italic font-semibold brand-gradient-text"
                  initial={{ y: '105%', opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.88, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
                >
                  {t(heroOverrides?.headlineLine2)}
                </motion.span>
              </span>
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.34, ease: [0.22, 1, 0.36, 1] }}
              className="mt-6 max-w-xl text-base sm:text-lg leading-relaxed text-stone-700 dark:text-stone-300"
            >
              {t(heroOverrides?.subtitle)}
            </motion.p>

            {/* Primary CTAs with Spring Hover */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.44, ease: [0.22, 1, 0.36, 1] }}
              className="mt-8 flex flex-wrap items-center gap-4"
            >
              <motion.a
                href="#lookbook"
                whileHover={{ y: -2, scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                transition={{ type: 'spring', stiffness: 400, damping: 24 }}
                className="luxury-sheen group inline-flex items-center gap-2.5 rounded-full px-7 py-3.5 text-sm sm:text-base font-semibold text-white brand-gradient-bg shadow-lg hover:shadow-xl transition-shadow"
              >
                <span className="relative z-10">{t(UI_STRINGS.hero.exploreCta)}</span>
                <ArrowDownRight
                  className="relative z-10 h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                  aria-hidden="true"
                />
              </motion.a>

              <motion.a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ y: -2, scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                transition={{ type: 'spring', stiffness: 400, damping: 24 }}
                className="group inline-flex items-center gap-2.5 rounded-full border border-stone-900/20 dark:border-stone-100/20 bg-white/85 dark:bg-stone-900/85 px-6 py-3.5 text-sm sm:text-base font-semibold text-stone-900 dark:text-stone-100 hover:border-amber-700/50 dark:hover:border-amber-400/50 transition-colors backdrop-blur-md"
              >
                <MessageCircle className="h-4 w-4 brand-primary-text" aria-hidden="true" />
                <span>{t(UI_STRINGS.hero.whatsappCta)}</span>
                <ArrowUpRight className="h-4 w-4 opacity-60 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" aria-hidden="true" />
              </motion.a>
            </motion.div>

            {/* Minimalist Craft Guarantees */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.65, delay: 0.56 }}
              className="mt-10 pt-7 border-t border-stone-900/10 dark:border-stone-100/10 flex flex-wrap gap-x-8 gap-y-3 text-xs sm:text-sm font-medium text-stone-600 dark:text-stone-400"
            >
              <span className="inline-flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full brand-primary-bg" aria-hidden="true" />
                {t(UI_STRINGS.hero.pill1)}
              </span>
              <span className="inline-flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full brand-secondary-bg" aria-hidden="true" />
                {t(UI_STRINGS.hero.pill2)}
              </span>
            </motion.div>
          </div>

          {/* Right Overlapping Parallax Lookbook Frames */}
          <div className="lg:col-span-6 relative min-h-[440px] sm:min-h-[560px] flex items-center justify-center lg:justify-end">
            {/* Primary Lookbook Frame */}
            <motion.div
              style={{ y: mainFrameY, scale: mainFrameScale }}
              initial={{ clipPath: 'inset(14% 0% 14% 0% round 28px)', opacity: 0, scale: 1.07 }}
              animate={{ clipPath: 'inset(0% 0% 0% 0% round 28px)', opacity: 1, scale: 1 }}
              transition={{ duration: 1.05, ease: [0.22, 1, 0.36, 1] }}
              className="luxury-sheen group relative w-[82%] sm:w-[74%] aspect-[3/4] rounded-[28px] overflow-hidden editorial-frame-shadow border border-white/60 dark:border-stone-800"
            >
              <img
                src={heroMainImg}
                alt={`${settings.brand.name} primary editorial lookbook`}
                className="h-full w-full object-cover object-top transition-transform duration-1000 ease-out group-hover:scale-105"
              />
              <div
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-stone-950/45 via-transparent to-transparent"
                aria-hidden="true"
              />
            </motion.div>

            {/* Secondary Overlapping Detail Frame */}
            <motion.div
              style={{ y: detailFrameY }}
              initial={{ clipPath: 'inset(22% 0% 0% 0% round 22px)', opacity: 0 }}
              animate={{ clipPath: 'inset(0% 0% 0% 0% round 22px)', opacity: 1 }}
              transition={{ duration: 0.95, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -6 }}
              className="luxury-sheen hidden sm:block absolute left-0 lg:-left-4 bottom-6 w-[44%] aspect-[3/4] rounded-[22px] overflow-hidden editorial-frame-shadow border-4 border-[#faf7f2] dark:border-[#0b0908]"
            >
              <img
                src={heroDetailImg}
                alt={`${settings.brand.name} handwoven silk and embroidery detail`}
                className="h-full w-full object-cover"
              />
            </motion.div>

            {/* Floating Glass Highlight Card with Gentle Levitation */}
            <motion.div
              style={{ y: badgeY }}
              initial={{ opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.75, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="absolute -bottom-3 right-2 sm:right-6 max-w-[260px]"
            >
              <motion.div
                animate={{ y: [0, -7, 0] }}
                transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
                className="glass-panel rounded-2xl border border-stone-900/10 dark:border-stone-100/15 p-4 editorial-frame-shadow"
              >
                <p className="text-[10px] font-bold uppercase tracking-[0.22em] brand-primary-text">
                  {t(UI_STRINGS.hero.floatingTag)}
                </p>
                <p className="mt-1 font-display text-sm sm:text-base font-semibold text-stone-900 dark:text-stone-100">
                  {t(UI_STRINGS.hero.floatingTitle)}
                </p>
                <p className="mt-1 text-xs text-stone-600 dark:text-stone-400">
                  {t(UI_STRINGS.hero.floatingMeta)}
                </p>
              </motion.div>
            </motion.div>
          </div>
        </div>

        {/* Subtle Editorial Scroll Indicator */}
        <motion.a
          href="#categories"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="mt-12 hidden sm:inline-flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.22em] text-stone-500 dark:text-stone-400 hover:text-stone-900 dark:hover:text-amber-200 transition-colors"
        >
          <span className="relative h-8 w-[1.5px] overflow-hidden rounded-full bg-stone-900/15 dark:bg-stone-100/15">
            <motion.span
              animate={{ y: ['-100%', '200%'] }}
              transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
              className="block h-1/2 w-full brand-gradient-bg"
            />
          </span>
          <span>{t(UI_STRINGS.hero.scrollCue)}</span>
        </motion.a>
      </div>
    </section>
  );
}
