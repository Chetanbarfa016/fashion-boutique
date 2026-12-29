import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Pause, Play, Quote, Star } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useLanguage } from '../context/useLanguage';
import { useSiteSettings } from '../context/useSiteSettings';
import { UI_STRINGS } from '../i18n/translations';

export function TestimonialsSection() {
  const { testimonials } = useSiteSettings();
  const { t } = useLanguage();
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [userPaused, setUserPaused] = useState(false);
  const [hoverPaused, setHoverPaused] = useState(false);

  const count = testimonials.length;
  const safeIndex = count > 0 ? activeIndex % count : 0;
  const hasSamples = testimonials.some((item) => item.isSample);

  useEffect(() => {
    if (count <= 1 || userPaused || hoverPaused) return undefined;
    const id = window.setInterval(() => {
      setDirection(1);
      setActiveIndex((prev) => (prev + 1) % count);
    }, 6000);
    return () => window.clearInterval(id);
  }, [count, userPaused, hoverPaused]);

  if (count === 0) return null;

  const current = testimonials[safeIndex];

  const handlePrev = () => {
    setDirection(-1);
    setActiveIndex((prev) => (prev - 1 + count) % count);
  };
  const handleNext = () => {
    setDirection(1);
    setActiveIndex((prev) => (prev + 1) % count);
  };

  return (
    <section className="py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12"
        >
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.26em] brand-primary-text">
              {t(UI_STRINGS.testimonials.eyebrow)}
            </p>
            <h2 className="mt-3 font-display text-3xl sm:text-5xl font-semibold tracking-tight text-stone-950 dark:text-stone-50">
              {t(UI_STRINGS.testimonials.heading)}
            </h2>
            <p className="mt-2.5 text-sm sm:text-base text-stone-600 dark:text-stone-400">
              {t(UI_STRINGS.testimonials.subheading)}
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setUserPaused((p) => !p)}
              aria-label={userPaused ? t(UI_STRINGS.testimonials.playCarousel) : t(UI_STRINGS.testimonials.pauseCarousel)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-stone-900/15 dark:border-stone-100/15 bg-white/80 dark:bg-stone-900/80 text-stone-800 dark:text-stone-100 hover:border-amber-700/50 transition-colors"
            >
              {userPaused ? <Play className="h-4 w-4" aria-hidden="true" /> : <Pause className="h-4 w-4" aria-hidden="true" />}
            </button>
            <button
              type="button"
              onClick={handlePrev}
              aria-label={t(UI_STRINGS.testimonials.prevSlide)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-stone-900/15 dark:border-stone-100/15 bg-white/80 dark:bg-stone-900/80 text-stone-800 dark:text-stone-100 hover:border-amber-700/50 transition-colors"
            >
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label={t(UI_STRINGS.testimonials.nextSlide)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-stone-900/15 dark:border-stone-100/15 bg-white/80 dark:bg-stone-900/80 text-stone-800 dark:text-stone-100 hover:border-amber-700/50 transition-colors"
            >
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </motion.div>

        {/* Carousel Stage */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          onMouseEnter={() => setHoverPaused(true)}
          onMouseLeave={() => setHoverPaused(false)}
          onFocusCapture={() => setHoverPaused(true)}
          onBlurCapture={() => setHoverPaused(false)}
          className="relative overflow-hidden rounded-[32px] border border-stone-900/10 dark:border-stone-100/10 bg-white dark:bg-[#151210] p-8 sm:p-12 lg:p-14 editorial-frame-shadow"
        >
          <Quote className="h-10 w-10 brand-primary-text opacity-30 mb-6" aria-hidden="true" />

          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={current.id}
              custom={direction}
              initial={{ opacity: 0, x: direction * 28, filter: 'blur(4px)' }}
              animate={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
              exit={{ opacity: 0, x: direction * -28, filter: 'blur(4px)' }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
                <div className="flex items-center gap-1" aria-label={`${current.rating || 5} out of 5 stars`}>
                  {Array.from({ length: current.rating || 5 }).map((_, i) => (
                    <motion.span
                      key={i}
                      initial={{ opacity: 0, scale: 0.6 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.25, delay: i * 0.05 }}
                    >
                      <Star className="h-4 w-4 fill-amber-500 text-amber-500" aria-hidden="true" />
                    </motion.span>
                  ))}
                </div>
                <span
                  className={`rounded-full px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] ${
                    current.isSample
                      ? 'bg-stone-100 dark:bg-stone-800 text-stone-600 dark:text-stone-300'
                      : 'bg-emerald-500/15 text-emerald-800 dark:text-emerald-300'
                  }`}
                >
                  {current.isSample
                    ? t(UI_STRINGS.testimonials.sampleBadge)
                    : t(UI_STRINGS.testimonials.verifiedBadge)}
                </span>
              </div>

              <blockquote className="font-editorial italic text-2xl sm:text-3xl leading-relaxed text-stone-900 dark:text-stone-100">
                “{t(current.quote)}”
              </blockquote>

              <div className="mt-8 flex flex-wrap items-center justify-between gap-4 pt-6 border-t border-stone-900/10 dark:border-stone-100/10">
                <div>
                  <p className="font-display text-lg font-semibold text-stone-950 dark:text-stone-50">
                    {current.name}
                  </p>
                  <p className="text-xs sm:text-sm text-stone-600 dark:text-stone-400">
                    {t(current.role)}
                  </p>
                </div>

                {/* Pagination Dots */}
                <div className="flex items-center gap-2">
                  {testimonials.map((item, idx) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => {
                        setDirection(idx > safeIndex ? 1 : -1);
                        setActiveIndex(idx);
                      }}
                      aria-label={`View review ${idx + 1} of ${count}`}
                      className={`h-2 rounded-full transition-all duration-300 ${
                        idx === safeIndex
                          ? 'w-7 brand-gradient-bg'
                          : 'w-2 bg-stone-300 dark:bg-stone-700 hover:bg-stone-400'
                      }`}
                    />
                  ))}
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </motion.div>

        {hasSamples && (
          <p className="mt-4 text-center text-xs text-stone-500 dark:text-stone-400">
            {t(UI_STRINGS.testimonials.sampleNotice)}
          </p>
        )}
      </div>
    </section>
  );
}
