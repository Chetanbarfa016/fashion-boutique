import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown, Eye, MessageCircle, Ruler, Search, Sparkles, X } from 'lucide-react';
import { useMemo, useState } from 'react';
import { useLanguage } from '../context/useLanguage';
import { useSiteSettings } from '../context/useSiteSettings';
import {
  ALPHA_SIZES_S_XL,
  NUMERIC_SIZES_18_40,
  sortSizes,
} from '../data/defaultCatalog';
import { resolveImage } from '../data/imageMap';
import { buildWhatsAppUrl } from '../data/storeConfig';
import { UI_STRINGS } from '../i18n/translations';
import { QuickViewModal } from './QuickViewModal';

export function CatalogSection({ activeCategory, onChangeCategory }) {
  const { catalog, settings, categories } = useSiteSettings();
  const { lang, t } = useLanguage();
  const [searchQuery, setSearchQuery] = useState('');
  const [activeSize, setActiveSize] = useState('ALL');
  const [cardSizes, setCardSizes] = useState({});
  const [expandedSizeCards, setExpandedSizeCards] = useState({});
  const [quickViewGarment, setQuickViewGarment] = useState(null);

  const categoryMap = useMemo(() => {
    const map = new Map(categories.map((c) => [c.categoryKey, t(c.title)]));
    catalog.forEach((item) => {
      if (item.category && !map.has(item.category)) {
        map.set(item.category, item.category);
      }
    });
    return map;
  }, [categories, catalog, t]);

  const categoryCounts = useMemo(() => {
    const counts = new Map();
    catalog.forEach((item) => {
      if (item.category) {
        counts.set(item.category, (counts.get(item.category) || 0) + 1);
      }
    });
    return counts;
  }, [catalog]);

  const filterOptions = useMemo(() => {
    const keys = [];
    categories.forEach((c) => {
      if (!keys.includes(c.categoryKey)) keys.push(c.categoryKey);
    });
    catalog.forEach((item) => {
      if (item.category && !keys.includes(item.category)) keys.push(item.category);
    });

    return [
      { key: 'ALL', label: t(UI_STRINGS.catalog.allFilter), count: catalog.length },
      ...keys.map((catKey) => ({
        key: catKey,
        label: categoryMap.get(catKey) || catKey,
        count: categoryCounts.get(catKey) || 0,
      })),
    ];
  }, [categories, catalog, categoryMap, categoryCounts, t]);

  // All unique sizes available across the catalog (ordered S-XL, 18-40, custom)
  const availableSizes = useMemo(() => {
    const all = [];
    catalog.forEach((item) => {
      (item.sizes || []).forEach((s) => all.push(s));
    });
    return sortSizes(all);
  }, [catalog]);

  const hasAlphaSizes = availableSizes.some((s) => ALPHA_SIZES_S_XL.includes(s));
  const hasNumericSizes = availableSizes.some((s) => NUMERIC_SIZES_18_40.includes(s));

  const normalizedQuery = searchQuery.trim().toLowerCase();
  const filteredGarments = catalog.filter((item) => {
    const matchesCategory = activeCategory === 'ALL' || item.category === activeCategory;
    if (!matchesCategory) return false;

    const itemSizes = item.sizes || [];
    if (activeSize === 'GROUP_ALPHA') {
      if (!itemSizes.some((s) => ALPHA_SIZES_S_XL.includes(s))) return false;
    } else if (activeSize === 'GROUP_NUMERIC') {
      if (!itemSizes.some((s) => NUMERIC_SIZES_18_40.includes(s))) return false;
    } else if (activeSize !== 'ALL') {
      if (!itemSizes.includes(activeSize)) return false;
    }

    if (!normalizedQuery) return true;

    const haystack = [
      item.name?.en,
      item.name?.hi,
      item.category,
      item.badge?.en,
      item.badge?.hi,
      item.fabricNote?.en,
      item.fabricNote?.hi,
      item.description?.en,
      item.description?.hi,
      ...(item.sizes || []),
    ]
      .filter(Boolean)
      .join(' ')
      .toLowerCase();

    return haystack.includes(normalizedQuery);
  });

  const handleResetFilters = () => {
    onChangeCategory('ALL');
    setActiveSize('ALL');
    setSearchQuery('');
  };

  return (
    <section id="lookbook" className="py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header + Category Select + Search */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-8 sm:mb-10"
        >
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.26em] brand-primary-text">
              {t(UI_STRINGS.catalog.eyebrow)}
            </p>
            <h2 className="mt-3 font-display text-3xl sm:text-5xl font-semibold tracking-tight text-stone-950 dark:text-stone-50">
              {t(UI_STRINGS.catalog.heading)}
            </h2>
            <p className="mt-3 text-sm sm:text-base text-stone-600 dark:text-stone-400 leading-relaxed">
              {t(UI_STRINGS.catalog.subheading)}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full lg:w-auto">
            {/* Category Quick Select Dropdown */}
            <div className="relative sm:w-56">
              <label htmlFor="lookbook-category-select" className="visually-hidden">
                {t(UI_STRINGS.catalog.categorySelectLabel)}
              </label>
              <select
                id="lookbook-category-select"
                value={activeCategory}
                onChange={(e) => onChangeCategory(e.target.value)}
                className="atelier-input w-full appearance-none rounded-full border border-stone-900/15 dark:border-stone-100/15 bg-white/85 dark:bg-stone-900/85 pl-4 pr-10 py-2.5 text-sm font-medium text-stone-900 dark:text-stone-100 shadow-xs cursor-pointer"
              >
                {filterOptions.map((opt) => (
                  <option key={opt.key} value={opt.key}>
                    {opt.label} ({opt.count})
                  </option>
                ))}
              </select>
              <ChevronDown
                className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-stone-500 dark:text-stone-400"
                aria-hidden="true"
              />
            </div>

            {/* Semantic Search Input */}
            <search className="w-full sm:w-72 shrink-0">
              <form
                onSubmit={(e) => e.preventDefault()}
                className="relative flex items-center"
                role="search"
              >
                <label htmlFor="lookbook-search" className="visually-hidden">
                  {t(UI_STRINGS.catalog.searchLabel)}
                </label>
                <Search
                  className="pointer-events-none absolute left-4 h-4 w-4 text-stone-500 dark:text-stone-400"
                  aria-hidden="true"
                />
                <input
                  id="lookbook-search"
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={t(UI_STRINGS.catalog.searchPlaceholder)}
                  autoCorrect="off"
                  autoCapitalize="none"
                  spellCheck={false}
                  className="atelier-input w-full rounded-full border border-stone-900/15 dark:border-stone-100/15 bg-white/85 dark:bg-stone-900/85 pl-11 pr-10 py-2.5 text-sm text-stone-900 dark:text-stone-100 placeholder:text-stone-500 dark:placeholder:text-stone-400 shadow-xs"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    aria-label={t(UI_STRINGS.catalog.clearSearch)}
                    className="absolute right-3 inline-flex h-7 w-7 items-center justify-center rounded-full text-stone-500 hover:text-stone-900 dark:hover:text-white"
                  >
                    <X className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                )}
              </form>
            </search>
          </div>
        </motion.div>

        {/* Shared-Layout Animated Category Filter Pills */}
        <div
          className="flex flex-wrap items-center gap-2 mb-5"
          role="group"
          aria-label="Filter lookbook by department"
        >
          {filterOptions.map((opt) => {
            const isActive = activeCategory === opt.key;
            return (
              <button
                key={opt.key}
                type="button"
                onClick={() => onChangeCategory(opt.key)}
                aria-pressed={isActive}
                className={`relative inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs sm:text-sm font-medium transition-colors ${
                  isActive
                    ? 'text-white'
                    : 'text-stone-700 dark:text-stone-300 bg-white/70 dark:bg-stone-900/60 border border-stone-900/10 dark:border-stone-100/10 hover:border-amber-700/40'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="active-lookbook-pill"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    className="absolute inset-0 rounded-full brand-gradient-bg shadow-sm"
                    aria-hidden="true"
                  />
                )}
                <span className="relative z-10">{opt.label}</span>
                <span
                  className={`relative z-10 text-[10px] font-semibold px-1.5 py-0.5 rounded-full ${
                    isActive
                      ? 'bg-white/20 text-white'
                      : 'bg-stone-900/6 dark:bg-stone-100/10 text-stone-500 dark:text-stone-400'
                  }`}
                >
                  {opt.count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Interactive Size Filter Strip (S–XL & 18–40) */}
        {availableSizes.length > 0 && (
          <div className="mb-10 rounded-2xl border border-stone-900/10 dark:border-stone-100/10 bg-white/60 dark:bg-stone-900/45 px-4 py-3 flex flex-wrap items-center gap-2 backdrop-blur-sm">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.16em] text-stone-600 dark:text-stone-400 mr-1">
              <Ruler className="h-3.5 w-3.5 brand-primary-text" aria-hidden="true" />
              <span>{t(UI_STRINGS.catalog.sizeFilterLabel)}:</span>
            </span>

            <button
              type="button"
              onClick={() => setActiveSize('ALL')}
              aria-pressed={activeSize === 'ALL'}
              className={`rounded-full px-3 py-1 text-xs font-semibold transition-all ${
                activeSize === 'ALL'
                  ? 'text-white brand-gradient-bg shadow-xs'
                  : 'border border-stone-900/12 dark:border-stone-100/12 bg-white dark:bg-stone-900 text-stone-700 dark:text-stone-300 hover:border-amber-700/40'
              }`}
            >
              {t(UI_STRINGS.catalog.allSizes)}
            </button>

            {hasAlphaSizes && (
              <button
                type="button"
                onClick={() => setActiveSize('GROUP_ALPHA')}
                aria-pressed={activeSize === 'GROUP_ALPHA'}
                className={`rounded-full px-3 py-1 text-xs font-semibold transition-all ${
                  activeSize === 'GROUP_ALPHA'
                    ? 'text-white brand-gradient-bg shadow-xs'
                    : 'border border-stone-900/12 dark:border-stone-100/12 bg-white dark:bg-stone-900 text-stone-700 dark:text-stone-300 hover:border-amber-700/40'
                }`}
              >
                {t(UI_STRINGS.catalog.alphaGroup)}
              </button>
            )}

            {hasNumericSizes && (
              <button
                type="button"
                onClick={() => setActiveSize('GROUP_NUMERIC')}
                aria-pressed={activeSize === 'GROUP_NUMERIC'}
                className={`rounded-full px-3 py-1 text-xs font-semibold transition-all ${
                  activeSize === 'GROUP_NUMERIC'
                    ? 'text-white brand-gradient-bg shadow-xs'
                    : 'border border-stone-900/12 dark:border-stone-100/12 bg-white dark:bg-stone-900 text-stone-700 dark:text-stone-300 hover:border-amber-700/40'
                }`}
              >
                {t(UI_STRINGS.catalog.numericGroup)}
              </button>
            )}

            <span className="h-4 w-px bg-stone-900/12 dark:bg-stone-100/12 mx-0.5 hidden sm:inline-block" aria-hidden="true" />

            <div className="flex flex-wrap items-center gap-1.5">
              {availableSizes.map((sz) => {
                const isSelected = activeSize === sz;
                return (
                  <button
                    key={sz}
                    type="button"
                    onClick={() => setActiveSize(isSelected ? 'ALL' : sz)}
                    aria-pressed={isSelected}
                    className={`rounded-full px-2.5 py-1 text-[11px] font-semibold transition-all ${
                      isSelected
                        ? 'text-white brand-gradient-bg shadow-xs scale-105'
                        : 'border border-stone-900/12 dark:border-stone-100/12 bg-white/85 dark:bg-stone-900/80 text-stone-700 dark:text-stone-300 hover:border-amber-700/50'
                    }`}
                  >
                    {sz}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Garments Grid with Layout Choreography */}
        {filteredGarments.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            className="rounded-[28px] border border-dashed border-stone-900/20 dark:border-stone-100/20 bg-white/60 dark:bg-stone-900/50 p-12 text-center"
          >
            <Sparkles className="mx-auto h-8 w-8 brand-primary-text" aria-hidden="true" />
            <h3 className="mt-4 font-display text-2xl font-semibold text-stone-900 dark:text-stone-100">
              {t(UI_STRINGS.catalog.noResultsTitle)}
            </h3>
            <p className="mt-2 text-sm text-stone-600 dark:text-stone-400">
              {t(UI_STRINGS.catalog.noResultsDesc)}
            </p>
            <button
              type="button"
              onClick={handleResetFilters}
              className="mt-6 inline-flex items-center gap-2 rounded-full px-6 py-2.5 text-sm font-semibold text-white brand-gradient-bg"
            >
              {t(UI_STRINGS.catalog.resetFilters)}
            </button>
          </motion.div>
        ) : (
          <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-7">
            <AnimatePresence mode="popLayout">
              {filteredGarments.map((garment, idx) => {
                const imgSrc = resolveImage(garment.imageUrl, garment.imageKey, 'hero-main');
                const sizes = sortSizes(
                  garment.sizes && garment.sizes.length > 0 ? garment.sizes : ['S', 'M', 'L', 'XL'],
                );
                const selectedSize =
                  cardSizes[garment.id] && sizes.includes(cardSizes[garment.id])
                    ? cardSizes[garment.id]
                    : activeSize !== 'ALL' &&
                        activeSize !== 'GROUP_ALPHA' &&
                        activeSize !== 'GROUP_NUMERIC' &&
                        sizes.includes(activeSize)
                      ? activeSize
                      : sizes[0];
                const isExpanded = Boolean(expandedSizeCards[garment.id]);
                const visibleSizes = isExpanded ? sizes : sizes.slice(0, 6);
                const remainingCount = Math.max(0, sizes.length - visibleSizes.length);

                const baseWa =
                  t(garment.whatsappMessage) ||
                  `Hello Noor & Loom, I would like to enquire about ${t(garment.name)}.`;
                const sizeSuffix =
                  lang === 'hi'
                    ? ` (पसंदीदा साइज़: ${selectedSize})`
                    : ` (Preferred Size: ${selectedSize})`;
                const whatsappUrl = buildWhatsAppUrl(
                  settings.contact?.whatsappNumber,
                  `${baseWa}${sizeSuffix}`,
                );

                return (
                  <motion.article
                    key={garment.id}
                    layout
                    initial={{ opacity: 0, y: 26, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.92 }}
                    whileHover={{ y: -6 }}
                    transition={{
                      layout: { type: 'spring', stiffness: 320, damping: 28 },
                      duration: 0.45,
                      delay: Math.min((idx % 4) * 0.05, 0.2),
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="group flex flex-col rounded-[24px] overflow-hidden border border-stone-900/10 dark:border-stone-100/10 bg-white dark:bg-[#151210] editorial-frame-shadow"
                  >
                    {/* Portrait Editorial Image Frame with Luxury Sheen */}
                    <div className="luxury-sheen relative aspect-[3/4] overflow-hidden bg-stone-900">
                      <img
                        src={imgSrc}
                        alt={t(garment.name)}
                        loading="lazy"
                        className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-108"
                      />
                      <div
                        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-stone-950/75 via-stone-950/15 to-transparent opacity-70 group-hover:opacity-90 transition-opacity duration-500"
                        aria-hidden="true"
                      />
                      <div
                        className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-25 transition-opacity duration-500 brand-gradient-bg mix-blend-soft-light"
                        aria-hidden="true"
                      />

                      {/* Editorial Badge */}
                      {garment.badge && t(garment.badge) && (
                        <span className="absolute top-3.5 left-3.5 z-10 rounded-full bg-stone-950/75 backdrop-blur-md border border-white/20 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-amber-200">
                          {t(garment.badge)}
                        </span>
                      )}

                      {/* Hover Quick View Floating Action */}
                      <div className="absolute inset-x-3.5 bottom-3.5 z-10 flex items-center justify-between gap-2 transition-transform duration-300 sm:translate-y-1 sm:group-hover:translate-y-0">
                        <button
                          type="button"
                          onClick={() => setQuickViewGarment(garment)}
                          className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-white/92 dark:bg-stone-950/90 backdrop-blur-md px-4 py-2.5 text-xs font-semibold text-stone-950 dark:text-amber-100 shadow-md hover:scale-[1.02] transition-transform"
                        >
                          <Eye className="h-3.5 w-3.5 brand-primary-text" aria-hidden="true" />
                          <span>{t(UI_STRINGS.catalog.quickView)}</span>
                        </button>
                      </div>
                    </div>

                    {/* Garment Copy & Interactive Size Selector */}
                    <div className="flex-1 p-5 flex flex-col justify-between gap-4">
                      <div>
                        <p className="text-[11px] font-semibold uppercase tracking-[0.18em] brand-primary-text">
                          {categoryMap.get(garment.category) || garment.category}
                        </p>
                        <h3 className="mt-1.5 font-display text-lg font-semibold leading-snug text-stone-950 dark:text-stone-50">
                          {t(garment.name)}
                        </h3>
                        {garment.priceOptional && String(garment.priceOptional).trim() !== '' && (
                          <p className="mt-1 font-editorial italic text-base font-semibold text-stone-800 dark:text-amber-300">
                            {garment.priceOptional}
                          </p>
                        )}
                        <p className="mt-2 text-xs text-stone-600 dark:text-stone-400 leading-relaxed">
                          {t(garment.fabricNote)}
                        </p>
                      </div>

                      <div className="space-y-3 pt-3 border-t border-stone-900/8 dark:border-stone-100/8">
                        <div className="flex flex-wrap items-center gap-1.5" role="radiogroup" aria-label={t(UI_STRINGS.catalog.modal.selectSizeLabel)}>
                          {visibleSizes.map((sz) => {
                            const active = selectedSize === sz;
                            return (
                              <button
                                key={sz}
                                type="button"
                                role="radio"
                                aria-checked={active}
                                onClick={() =>
                                  setCardSizes((prev) => ({ ...prev, [garment.id]: sz }))
                                }
                                className={`rounded-md border px-2 py-0.5 text-[10px] font-semibold transition-all ${
                                  active
                                    ? 'border-transparent text-white brand-gradient-bg shadow-xs scale-105'
                                    : 'border-stone-900/12 dark:border-stone-100/12 bg-stone-50 dark:bg-stone-900 text-stone-700 dark:text-stone-300 hover:border-amber-700/50'
                                }`}
                              >
                                {sz}
                              </button>
                            );
                          })}
                          {remainingCount > 0 && (
                            <button
                              type="button"
                              onClick={() =>
                                setExpandedSizeCards((prev) => ({ ...prev, [garment.id]: true }))
                              }
                              className="rounded-md border border-dashed border-amber-700/40 px-2 py-0.5 text-[10px] font-semibold brand-primary-text hover:bg-amber-500/10"
                            >
                              {t(UI_STRINGS.catalog.moreSizes).replace('{count}', String(remainingCount))}
                            </button>
                          )}
                        </div>

                        <a
                          href={whatsappUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="w-full inline-flex items-center justify-center gap-2 rounded-full border border-stone-900/15 dark:border-stone-100/15 px-4 py-2.5 text-xs font-semibold text-stone-900 dark:text-stone-100 hover:text-white hover:border-transparent hover:brand-gradient-bg transition-all"
                        >
                          <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>
                            {t(UI_STRINGS.catalog.enquireWhatsapp)} ({selectedSize})
                          </span>
                        </a>
                      </div>
                    </div>
                  </motion.article>
                );
              })}
            </AnimatePresence>
          </motion.div>
        )}
      </div>

      <QuickViewModal garment={quickViewGarment} onClose={() => setQuickViewGarment(null)} />
    </section>
  );
}
