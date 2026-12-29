import { motion } from 'framer-motion';
import { MessageCircle, Ruler, Sparkles, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { useLanguage } from '../context/useLanguage';
import { useSiteSettings } from '../context/useSiteSettings';
import { sortSizes } from '../data/defaultCatalog';
import { resolveImage } from '../data/imageMap';
import { buildWhatsAppUrl } from '../data/storeConfig';
import { UI_STRINGS } from '../i18n/translations';
import { closeTopLayerDialog } from '../utils/dialogUtils';

export function QuickViewModal({ garment, onClose }) {
  const { settings, categories } = useSiteSettings();
  const { lang, t } = useLanguage();
  const dialogRef = useRef(null);

  const sizes = sortSizes(
    garment?.sizes && garment.sizes.length > 0 ? garment.sizes : ['S', 'M', 'L', 'XL'],
  );
  const [sizeChoice, setSizeChoice] = useState({ id: null, size: '' });
  const selectedSize =
    garment && sizeChoice.id === garment.id && sizes.includes(sizeChoice.size)
      ? sizeChoice.size
      : sizes[0];

  const categoryTitle =
    categories.find((c) => c.categoryKey === garment?.category)?.title
      ? t(categories.find((c) => c.categoryKey === garment?.category).title)
      : garment?.category;

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (garment) {
      dialog.removeAttribute('data-closing');
      if (!dialog.open) {
        dialog.showModal();
      }
    } else if (dialog.open) {
      dialog.close();
    }
  }, [garment]);

  // Route Esc cancel through animated exit helper
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return undefined;

    const onCancel = (e) => {
      e.preventDefault();
      closeTopLayerDialog(dialog, onClose);
    };
    dialog.addEventListener('cancel', onCancel);
    return () => dialog.removeEventListener('cancel', onCancel);
  }, [onClose]);

  // Light-dismiss fallback for browsers without native <dialog closedby="any">
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || 'closedBy' in HTMLDialogElement.prototype) return undefined;

    let pressedOutside = false;
    const isOutside = (e) => {
      const rect = dialog.getBoundingClientRect();
      return (
        e.clientX < rect.left ||
        e.clientX > rect.right ||
        e.clientY < rect.top ||
        e.clientY > rect.bottom
      );
    };
    const onPointerDown = (e) => {
      pressedOutside = isOutside(e);
    };
    const onPointerUp = (e) => {
      if (pressedOutside && isOutside(e) && dialog.open) {
        closeTopLayerDialog(dialog, onClose);
      }
      pressedOutside = false;
    };

    dialog.addEventListener('pointerdown', onPointerDown);
    dialog.addEventListener('pointerup', onPointerUp);
    return () => {
      dialog.removeEventListener('pointerdown', onPointerDown);
      dialog.removeEventListener('pointerup', onPointerUp);
    };
  }, [onClose]);

  const handleClose = () => {
    closeTopLayerDialog(dialogRef.current, onClose);
  };

  const baseMessage = garment ? t(garment.whatsappMessage) || t(garment.name) : '';
  const sizeSuffix =
    lang === 'hi' ? ` (पसंदीदा साइज़: ${selectedSize})` : ` (Preferred Size: ${selectedSize})`;
  const whatsappUrl = buildWhatsAppUrl(settings.contact?.whatsappNumber, `${baseMessage}${sizeSuffix}`);
  const ctaLabel = t(UI_STRINGS.catalog.modal.whatsappWithSize).replace('{size}', selectedSize);

  return (
    <dialog
      ref={dialogRef}
      closedby="any"
      aria-labelledby="quick-view-title"
      onClose={() => {
        if (dialogRef.current) {
          dialogRef.current.removeAttribute('data-closing');
          dialogRef.current.returnValue = '';
        }
        onClose();
      }}
      className="atelier-dialog w-[min(94vw,56rem)] max-h-[90dvh] rounded-[28px] border border-stone-900/15 dark:border-stone-100/15 bg-[#faf7f2] dark:bg-[#151210] text-stone-900 dark:text-stone-100 p-0 editorial-frame-shadow overflow-y-auto"
    >
      {garment && (
        <div className="grid grid-cols-1 md:grid-cols-12">
          {/* Lookbook Image */}
          <div className="md:col-span-5 relative bg-stone-900 aspect-[3/4] md:aspect-auto md:min-h-[480px] overflow-hidden">
            <motion.img
              key={garment.id}
              initial={{ scale: 1.08, opacity: 0.85 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              src={resolveImage(garment.imageUrl, garment.imageKey, 'hero-main')}
              alt={t(garment.name)}
              className="h-full w-full object-cover object-top"
            />
            {garment.badge && t(garment.badge) && (
              <span className="absolute top-4 left-4 rounded-full bg-stone-950/75 backdrop-blur-md border border-white/20 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-amber-200">
                {t(garment.badge)}
              </span>
            )}
          </div>

          {/* Editorial Garment Details */}
          <motion.div
            key={`${garment.id}-details`}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="md:col-span-7 p-6 sm:p-8 flex flex-col justify-between gap-6"
          >
            <div>
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.22em] brand-primary-text">
                    {categoryTitle}
                  </p>
                  <h1
                    id="quick-view-title"
                    className="mt-2 font-display text-2xl sm:text-3xl font-semibold tracking-tight text-stone-950 dark:text-stone-50"
                  >
                    {t(garment.name)}
                  </h1>
                  {garment.priceOptional && String(garment.priceOptional).trim() !== '' && (
                    <p className="mt-2 font-editorial italic text-xl font-semibold text-stone-800 dark:text-amber-300">
                      {garment.priceOptional}
                    </p>
                  )}
                </div>

                <button
                  type="button"
                  autofocus
                  onClick={handleClose}
                  aria-label={t(UI_STRINGS.catalog.modal.closeModal)}
                  className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-stone-900/15 dark:border-stone-100/15 hover:bg-stone-900/5 dark:hover:bg-stone-100/10 transition-colors"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              <p className="mt-4 text-sm sm:text-base leading-relaxed text-stone-700 dark:text-stone-300">
                {t(garment.description)}
              </p>

              {/* Fabric & Fit Specs */}
              <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="rounded-2xl border border-stone-900/10 dark:border-stone-100/10 bg-white/75 dark:bg-stone-900/65 p-3.5">
                  <p className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-stone-500 dark:text-stone-400">
                    <Sparkles className="h-3.5 w-3.5 brand-primary-text" aria-hidden="true" />
                    <span>{t(UI_STRINGS.catalog.modal.fabricLabel)}</span>
                  </p>
                  <p className="mt-1.5 text-xs sm:text-sm font-medium text-stone-900 dark:text-stone-100">
                    {t(garment.fabricNote)}
                  </p>
                </div>

                <div className="rounded-2xl border border-stone-900/10 dark:border-stone-100/10 bg-white/75 dark:bg-stone-900/65 p-3.5">
                  <p className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-stone-500 dark:text-stone-400">
                    <Ruler className="h-3.5 w-3.5 brand-primary-text" aria-hidden="true" />
                    <span>{t(UI_STRINGS.catalog.modal.fitLabel)}</span>
                  </p>
                  <p className="mt-1.5 text-xs sm:text-sm font-medium text-stone-900 dark:text-stone-100">
                    {t(garment.fitNote)}
                  </p>
                </div>
              </div>

              {/* Selectable Size Tags */}
              <div className="mt-6">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-stone-600 dark:text-stone-400 mb-2.5">
                  {t(UI_STRINGS.catalog.modal.selectSizeLabel)}
                </p>
                <div
                  className="flex flex-wrap gap-2"
                  role="radiogroup"
                  aria-label={t(UI_STRINGS.catalog.modal.selectSizeLabel)}
                >
                  {sizes.map((size) => {
                    const active = selectedSize === size;
                    return (
                      <button
                        key={size}
                        type="button"
                        role="radio"
                        aria-checked={active}
                        onClick={() => setSizeChoice({ id: garment.id, size })}
                        className={`relative min-w-[3rem] px-3.5 py-2 rounded-full text-xs font-semibold border transition-all ${
                          active
                            ? 'border-transparent text-white shadow-sm'
                            : 'border-stone-900/15 dark:border-stone-100/15 bg-white/80 dark:bg-stone-900/80 text-stone-800 dark:text-stone-200 hover:border-amber-700/50'
                        }`}
                      >
                        {active && (
                          <motion.span
                            layoutId="quickview-active-size"
                            transition={{ type: 'spring', stiffness: 420, damping: 30 }}
                            className="absolute inset-0 rounded-full brand-gradient-bg"
                            aria-hidden="true"
                          />
                        )}
                        <span className="relative z-10">{size}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-stone-900/10 dark:border-stone-100/10 space-y-3">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2.5 rounded-full px-6 py-3.5 text-sm font-semibold text-white brand-gradient-bg shadow-md hover:shadow-lg hover:-translate-y-0.5 transition-all"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>{ctaLabel}</span>
              </a>
              <p className="text-center text-xs text-stone-500 dark:text-stone-400">
                {t(UI_STRINGS.catalog.modal.bespokeNote)}
              </p>
            </div>
          </motion.div>
        </div>
      )}
    </dialog>
  );
}
