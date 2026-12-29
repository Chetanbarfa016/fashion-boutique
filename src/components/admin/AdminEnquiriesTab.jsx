import { Inbox, Mail, MessageCircle, Phone, Trash2 } from 'lucide-react';
import { useLanguage } from '../../context/useLanguage';
import { useSiteSettings } from '../../context/useSiteSettings';
import { buildWhatsAppUrl } from '../../data/storeConfig';
import { UI_STRINGS } from '../../i18n/translations';

export function AdminEnquiriesTab() {
  const { enquiries, updateEnquiryStatus, deleteEnquiry, clearEnquiries } = useSiteSettings();
  const { t } = useLanguage();

  const handleClearAll = () => {
    if (window.confirm(t(UI_STRINGS.admin.enquiriesTab.confirmClear))) {
      clearEnquiries();
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h2 className="font-display text-2xl font-semibold text-stone-950 dark:text-stone-50">
          {t(UI_STRINGS.admin.tabs.enquiries)} ({enquiries.length})
        </h2>
        {enquiries.length > 0 && (
          <button
            type="button"
            onClick={handleClearAll}
            className="inline-flex items-center gap-2 rounded-full border border-red-500/30 bg-red-500/10 px-4 py-2 text-xs font-semibold text-red-700 dark:text-red-300 hover:bg-red-500/20"
          >
            <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{t(UI_STRINGS.admin.enquiriesTab.clearAll)}</span>
          </button>
        )}
      </div>

      {enquiries.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-stone-900/20 dark:border-stone-100/20 p-12 text-center">
          <Inbox className="mx-auto h-10 w-10 text-stone-400" aria-hidden="true" />
          <h3 className="mt-4 font-display text-xl font-semibold text-stone-900 dark:text-stone-100">
            {t(UI_STRINGS.admin.enquiriesTab.emptyTitle)}
          </h3>
          <p className="mt-2 text-sm text-stone-600 dark:text-stone-400 max-w-md mx-auto">
            {t(UI_STRINGS.admin.enquiriesTab.emptyDesc)}
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4">
          {enquiries.map((item) => {
            const customerWa = buildWhatsAppUrl(
              item.phone,
              `Hello ${item.name}, thank you for contacting Noor & Loom Atelier regarding ${item.category}.`,
            );
            const dateStr = new Date(item.createdAt).toLocaleString();

            return (
              <article
                key={item.id}
                className="rounded-2xl border border-stone-900/10 dark:border-stone-100/10 bg-white dark:bg-stone-900/60 p-5 sm:p-6 space-y-4"
              >
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <div className="flex flex-wrap items-center gap-2.5">
                      <h3 className="font-display text-lg font-semibold text-stone-950 dark:text-stone-50">
                        {item.name}
                      </h3>
                      <span className="rounded-full bg-amber-500/15 px-2.5 py-0.5 text-[11px] font-semibold brand-primary-text">
                        {item.category}
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-stone-500 dark:text-stone-400">{dateStr}</p>
                  </div>

                  <div className="flex items-center gap-2">
                    <label className="visually-hidden" htmlFor={`status-${item.id}`}>
                      Enquiry Status
                    </label>
                    <select
                      id={`status-${item.id}`}
                      value={item.status}
                      onChange={(e) => updateEnquiryStatus(item.id, e.target.value)}
                      className="rounded-lg border border-stone-900/15 dark:border-stone-100/15 bg-[#faf7f2] dark:bg-stone-900 px-3 py-1.5 text-xs font-semibold"
                    >
                      <option value="New">{t(UI_STRINGS.admin.enquiriesTab.statusNew)}</option>
                      <option value="Contacted">{t(UI_STRINGS.admin.enquiriesTab.statusContacted)}</option>
                      <option value="Resolved">{t(UI_STRINGS.admin.enquiriesTab.statusResolved)}</option>
                    </select>
                    <button
                      type="button"
                      onClick={() => deleteEnquiry(item.id)}
                      aria-label={t(UI_STRINGS.admin.enquiriesTab.deleteOne)}
                      className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-red-500/25 text-red-600 dark:text-red-400 hover:bg-red-500/10"
                    >
                      <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>

                <p className="text-sm text-stone-700 dark:text-stone-300 bg-[#faf7f2] dark:bg-stone-950/60 rounded-xl p-4">
                  {item.message}
                </p>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                  <div className="flex flex-wrap items-center gap-4 text-xs sm:text-sm">
                    <a href={`tel:${item.phone}`} className="inline-flex items-center gap-1.5 hover:underline">
                      <Phone className="h-3.5 w-3.5 brand-primary-text" aria-hidden="true" />
                      <span>{item.phone}</span>
                    </a>
                    {item.email && (
                      <a href={`mailto:${item.email}`} className="inline-flex items-center gap-1.5 hover:underline">
                        <Mail className="h-3.5 w-3.5 brand-primary-text" aria-hidden="true" />
                        <span>{item.email}</span>
                      </a>
                    )}
                  </div>

                  <a
                    href={customerWa}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold text-white brand-gradient-bg shadow-xs"
                  >
                    <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{t(UI_STRINGS.admin.enquiriesTab.replyWhatsapp)}</span>
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
