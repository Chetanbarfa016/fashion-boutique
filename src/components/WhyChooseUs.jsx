import { motion } from 'framer-motion';
import { Award, Feather, MessageCircleHeart, RefreshCw, Scissors, Sparkles } from 'lucide-react';
import { useLanguage } from '../context/useLanguage';
import { WHY_CHOOSE_US } from '../data/whyChooseUs';
import { UI_STRINGS } from '../i18n/translations';

const ICON_MAP = {
  Feather,
  Scissors,
  Sparkles,
  MessageCircleHeart,
  RefreshCw,
  Award,
};

export function WhyChooseUs() {
  const { t } = useLanguage();

  return (
    <section className="py-20 sm:py-28 bg-white/55 dark:bg-stone-950/35 border-y border-stone-900/8 dark:border-stone-100/8">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-2xl mb-12 sm:mb-16"
        >
          <p className="text-xs font-semibold uppercase tracking-[0.26em] brand-primary-text">
            {t(UI_STRINGS.whyChoose.eyebrow)}
          </p>
          <h2 className="mt-3 font-display text-3xl sm:text-5xl font-semibold tracking-tight text-stone-950 dark:text-stone-50">
            {t(UI_STRINGS.whyChoose.heading)}
          </h2>
          <p className="mt-3 text-sm sm:text-base text-stone-600 dark:text-stone-400 leading-relaxed">
            {t(UI_STRINGS.whyChoose.subheading)}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {WHY_CHOOSE_US.map((feature, idx) => {
            const Icon = ICON_MAP[feature.icon] || Sparkles;
            return (
              <motion.article
                key={feature.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={{ y: -5 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.55, delay: idx * 0.06, ease: [0.22, 1, 0.36, 1] }}
                className="group rounded-[24px] border border-stone-900/10 dark:border-stone-100/10 bg-[#faf7f2] dark:bg-[#151210] p-7 editorial-frame-shadow"
              >
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl text-white brand-gradient-bg shadow-sm transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-3">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="mt-5 font-display text-xl font-semibold text-stone-950 dark:text-stone-50">
                  {t(feature.title)}
                </h3>
                <p className="mt-2.5 text-sm text-stone-600 dark:text-stone-400 leading-relaxed">
                  {t(feature.description)}
                </p>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
