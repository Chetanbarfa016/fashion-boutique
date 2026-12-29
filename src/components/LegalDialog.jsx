import { X } from 'lucide-react';
import { useEffect, useRef } from 'react';
import { useLanguage } from '../context/useLanguage';
import { UI_STRINGS } from '../i18n/translations';
import { closeTopLayerDialog } from '../utils/dialogUtils';

export function LegalDialog({ type, onClose }) {
  const { t } = useLanguage();
  const dialogRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (type) {
      dialog.removeAttribute('data-closing');
      if (!dialog.open) dialog.showModal();
    } else if (dialog.open) {
      dialog.close();
    }
  }, [type]);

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

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || 'closedBy' in HTMLDialogElement.prototype) return undefined;

    let pressedOutside = false;
    const isOutside = (e) => {
      const r = dialog.getBoundingClientRect();
      return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
    };
    const onDown = (e) => {
      pressedOutside = isOutside(e);
    };
    const onUp = (e) => {
      if (pressedOutside && isOutside(e) && dialog.open) {
        closeTopLayerDialog(dialog, onClose);
      }
      pressedOutside = false;
    };
    dialog.addEventListener('pointerdown', onDown);
    dialog.addEventListener('pointerup', onUp);
    return () => {
      dialog.removeEventListener('pointerdown', onDown);
      dialog.removeEventListener('pointerup', onUp);
    };
  }, [onClose]);

  const handleClose = () => {
    closeTopLayerDialog(dialogRef.current, onClose);
  };

  const title =
    type === 'privacy' ? t(UI_STRINGS.legal.privacyTitle) : t(UI_STRINGS.legal.termsTitle);
  const body =
    type === 'privacy' ? t(UI_STRINGS.legal.privacyBody) : t(UI_STRINGS.legal.termsBody);

  return (
    <dialog
      ref={dialogRef}
      closedby="any"
      aria-labelledby="legal-dialog-title"
      onClose={() => {
        if (dialogRef.current) {
          dialogRef.current.removeAttribute('data-closing');
          dialogRef.current.returnValue = '';
        }
        onClose();
      }}
      className="atelier-dialog w-[min(92vw,34rem)] rounded-[24px] border border-stone-900/15 dark:border-stone-100/15 bg-[#faf7f2] dark:bg-[#151210] text-stone-900 dark:text-stone-100 p-6 sm:p-8 editorial-frame-shadow"
    >
      {type && (
        <div>
          <div className="flex items-start justify-between gap-4">
            <h1 id="legal-dialog-title" className="font-display text-2xl font-semibold">
              {title}
            </h1>
            <button
              type="button"
              autofocus
              onClick={handleClose}
              aria-label={t(UI_STRINGS.legal.close)}
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-stone-900/15 dark:border-stone-100/15 hover:bg-stone-900/5 dark:hover:bg-stone-100/10"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
          <p className="mt-4 text-sm sm:text-base leading-relaxed text-stone-700 dark:text-stone-300">
            {body}
          </p>
          <div className="mt-6 flex justify-end">
            <button
              type="button"
              onClick={handleClose}
              className="rounded-full px-5 py-2 text-xs font-semibold text-white brand-gradient-bg"
            >
              {t(UI_STRINGS.legal.close)}
            </button>
          </div>
        </div>
      )}
    </dialog>
  );
}
