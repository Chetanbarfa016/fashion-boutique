import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { useLanguage } from '../context/useLanguage';
import { useSiteSettings } from '../context/useSiteSettings';
import { resolveImage } from '../data/imageMap';
import { UI_STRINGS } from '../i18n/translations';

export function CategoriesSection({ onSelectCategory }) {
  const { categories } = useSiteSettings();
  const { t } = useLanguage();

  const handleCategoryClick = (categoryKey) => {
    onSelectCategory(categoryKey);
    const el = document.getElementById('lookbook');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="categories" className="py-20 sm:py-28 bg-white/55 dark:bg-stone-950/35 border-y border-stone-900/8 dark:border-stone-100/8">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 sm:mb-16"
        >
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.26em] brand-primary-text">
              {t(UI_STRINGS.categories.eyebrow)}
            </p>
            <h2 className="mt-3 font-display text-3xl sm:text-5xl font-semibold tracking-tight text-stone-950 dark:text-stone-50">
              {t(UI_STRINGS.categories.heading)}
            </h2>
          </div>
          <p className="max-w-md text-sm sm:text-base text-stone-600 dark:text-stone-400 leading-relaxed">
            {t(UI_STRINGS.categories.subheading)}
          </p>
        </motion.div>

        {/* Tall Editorial Aspect-Ratio Category Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {categories.map((cat, idx) => {
            const imgSrc = resolveImage(cat.imageUrl, cat.imageKey, 'mens-ethnic');
            return (
              <motion.article
                key={cat.id}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={{ y: -6 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.65,
                  delay: (idx % 3) * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="group relative"
              >
                <button
                  type="button"
                  onClick={() => handleCategoryClick(cat.categoryKey)}
                  className="w-full text-left block rounded-[26px] overflow-hidden editorial-frame-shadow border border-stone-900/10 dark:border-stone-100/10 bg-stone-900 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-700"
                >
                  <div className="luxury-sheen relative aspect-[3/4] overflow-hidden">
                    <motion.img
                      src={imgSrc}
                      alt={t(cat.title)}
                      initial={{ clipPath: 'inset(10% 0% 10% 0%)', scale: 1.06 }}
                      whileInView={{ clipPath: 'inset(0% 0% 0% 0%)', scale: 1 }}
                      viewport={{ once: true, amount: 0.2 }}
                      transition={{ duration: 0.9, delay: (idx % 3) * 0.06, ease: [0.22, 1, 0.36, 1] }}
                      className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-108"
                    />

                    {/* Dual-tone Editorial Gradient Overlay */}
                    <div
                      className="absolute inset-0 bg-gradient-to-t from-stone-950/90 via-stone-950/30 to-transparent opacity-85 group-hover:opacity-95 transition-opacity duration-500"
                      aria-hidden="true"
                    />
                    <div
                      className="absolute inset-0 opacity-0 group-hover:opacity-25 transition-opacity duration-500 brand-gradient-bg mix-blend-soft-light"
                      aria-hidden="true"
                    />

                    {/* Top Numbered Tag */}
                    <div className="absolute top-4 inset-x-4 z-10 flex items-center justify-between">
                      <span className="rounded-full bg-stone-950/60 backdrop-blur-md border border-white/20 px-3 py-1 text-[11px] font-medium uppercase tracking-[0.2em] text-amber-100">
                        {t(cat.editorialTag)}
                      </span>
                      <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/15 backdrop-blur-md border border-white/25 text-white transition-all duration-300 group-hover:scale-110 group-hover:bg-white/25 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                      </span>
                    </div>

                    {/* Bottom Editorial Title & Subtitle */}
                    <div className="absolute bottom-0 inset-x-0 z-10 p-6 transition-transform duration-500 ease-out group-hover:-translate-y-1">
                      <h3 className="font-display text-2xl font-semibold text-white tracking-tight">
                        {t(cat.title)}
                      </h3>
                      <p className="mt-1.5 text-xs sm:text-sm text-stone-200/90 line-clamp-2 leading-relaxed">
                        {t(cat.subtitle)}
                      </p>
                      <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-amber-300">
                        <span>{t(UI_STRINGS.categories.exploreCategory)}</span>
                        <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-0.5" aria-hidden="true" />
                      </span>
                    </div>
                  </div>
                </button>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
