import { Download, Plus, RotateCcw, Trash2, Upload } from 'lucide-react';
import { useState } from 'react';
import { useLanguage } from '../../context/useLanguage';
import { useSiteSettings } from '../../context/useSiteSettings';
import { resolveImage } from '../../data/imageMap';
import { UI_STRINGS } from '../../i18n/translations';
import { uploadBoutiqueImage } from '../../utils/imageUtils';

export function AdminCategoriesOffersTab() {
  const { settings, updateSettings, categories, setCategories } = useSiteSettings();
  const { t } = useLanguage();
  const { mainOffer, promoCards } = settings.offers;

  const updatePromoCard = (idx, patch) => {
    const nextCards = promoCards.map((c, i) => (i === idx ? { ...c, ...patch } : c));
    updateSettings({ offers: { promoCards: nextCards } });
  };

  const updateCategory = (id, patch) => {
    setCategories((prev) => prev.map((cat) => (cat.id === id ? { ...cat, ...patch } : cat)));
  };

  const handleAddCategory = () => {
    const idx = categories.length + 1;
    const key = `Custom Collection ${idx}`;
    setCategories((prev) => [
      ...prev,
      {
        id: `cat-${Date.now()}`,
        categoryKey: key,
        title: {
          en: `New Collection ${idx}`,
          hi: `नया संग्रह ${idx}`,
        },
        subtitle: {
          en: 'Handcrafted seasonal edit tailored to order',
          hi: 'ऑर्डर के अनुसार हस्तनिर्मित मौसमी संग्रह',
        },
        editorialTag: {
          en: `${String(idx).padStart(2, '0')} / Edit`,
          hi: `${String(idx).padStart(2, '0')} / संग्रह`,
        },
        imageKey: 'hero-main',
        imageUrl: '',
      },
    ]);
  };

  const handleRemoveCategory = (id) => {
    if (categories.length <= 1) return;
    setCategories((prev) => prev.filter((cat) => cat.id !== id));
  };

  const handleCatPhoto = (id) => async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const dataUrl = await uploadBoutiqueImage(file, 'categories', { maxWidth: 900, maxHeight: 1200, quality: 0.82 });
    updateCategory(id, { imageUrl: dataUrl });
  };

  return (
    <div className="space-y-8">
      {/* Main Campaign Banner */}
      <section className="rounded-2xl border border-stone-900/10 dark:border-stone-100/10 bg-white dark:bg-stone-900/60 p-6 space-y-4">
        <h2 className="font-display text-xl font-semibold">
          {t(UI_STRINGS.admin.categoriesOffersTab.mainOfferTitle)}
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <input
            type="text"
            placeholder="Badge (EN)"
            value={mainOffer?.badge?.en || ''}
            onChange={(e) => updateSettings({ offers: { mainOffer: { badge: { en: e.target.value } } } })}
            className="atelier-input rounded-xl border border-stone-900/15 dark:border-stone-100/15 bg-[#faf7f2] dark:bg-stone-950 px-3.5 py-2 text-sm"
          />
          <input
            type="text"
            placeholder="Badge (HI)"
            value={mainOffer?.badge?.hi || ''}
            onChange={(e) => updateSettings({ offers: { mainOffer: { badge: { hi: e.target.value } } } })}
            className="atelier-input rounded-xl border border-stone-900/15 dark:border-stone-100/15 bg-[#faf7f2] dark:bg-stone-950 px-3.5 py-2 text-sm"
          />
          <input
            type="text"
            placeholder="Campaign Title (EN)"
            value={mainOffer?.title?.en || ''}
            onChange={(e) => updateSettings({ offers: { mainOffer: { title: { en: e.target.value } } } })}
            className="atelier-input rounded-xl border border-stone-900/15 dark:border-stone-100/15 bg-[#faf7f2] dark:bg-stone-950 px-3.5 py-2 text-sm"
          />
          <input
            type="text"
            placeholder="Campaign Title (HI)"
            value={mainOffer?.title?.hi || ''}
            onChange={(e) => updateSettings({ offers: { mainOffer: { title: { hi: e.target.value } } } })}
            className="atelier-input rounded-xl border border-stone-900/15 dark:border-stone-100/15 bg-[#faf7f2] dark:bg-stone-950 px-3.5 py-2 text-sm"
          />
          <textarea
            rows={2}
            placeholder="Campaign Description (EN)"
            value={mainOffer?.description?.en || ''}
            onChange={(e) => updateSettings({ offers: { mainOffer: { description: { en: e.target.value } } } })}
            className="atelier-input rounded-xl border border-stone-900/15 dark:border-stone-100/15 bg-[#faf7f2] dark:bg-stone-950 px-3.5 py-2 text-sm"
          />
          <textarea
            rows={2}
            placeholder="Campaign Description (HI)"
            value={mainOffer?.description?.hi || ''}
            onChange={(e) => updateSettings({ offers: { mainOffer: { description: { hi: e.target.value } } } })}
            className="atelier-input rounded-xl border border-stone-900/15 dark:border-stone-100/15 bg-[#faf7f2] dark:bg-stone-950 px-3.5 py-2 text-sm"
          />
        </div>
      </section>

      {/* 3 Campaign Feature Cards */}
      <section className="rounded-2xl border border-stone-900/10 dark:border-stone-100/10 bg-white dark:bg-stone-900/60 p-6 space-y-5">
        <h3 className="font-display text-lg font-semibold">
          {t(UI_STRINGS.admin.categoriesOffersTab.promoCardsTitle)}
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {promoCards.map((card, idx) => (
            <div key={card.id} className="rounded-xl border border-stone-900/10 dark:border-stone-100/10 p-4 space-y-3">
              <input
                type="text"
                placeholder="Tag (EN)"
                value={card.tag?.en || ''}
                onChange={(e) => updatePromoCard(idx, { tag: { ...card.tag, en: e.target.value } })}
                className="atelier-input w-full rounded-lg border border-stone-900/15 dark:border-stone-100/15 bg-[#faf7f2] dark:bg-stone-950 px-3 py-1.5 text-xs"
              />
              <input
                type="text"
                placeholder="Title (EN)"
                value={card.title?.en || ''}
                onChange={(e) => updatePromoCard(idx, { title: { ...card.title, en: e.target.value } })}
                className="atelier-input w-full rounded-lg border border-stone-900/15 dark:border-stone-100/15 bg-[#faf7f2] dark:bg-stone-950 px-3 py-1.5 text-xs"
              />
              <input
                type="text"
                placeholder="Title (HI)"
                value={card.title?.hi || ''}
                onChange={(e) => updatePromoCard(idx, { title: { ...card.title, hi: e.target.value } })}
                className="atelier-input w-full rounded-lg border border-stone-900/15 dark:border-stone-100/15 bg-[#faf7f2] dark:bg-stone-950 px-3 py-1.5 text-xs"
              />
              <textarea
                rows={2}
                placeholder="Description (EN)"
                value={card.description?.en || ''}
                onChange={(e) => updatePromoCard(idx, { description: { ...card.description, en: e.target.value } })}
                className="atelier-input w-full rounded-lg border border-stone-900/15 dark:border-stone-100/15 bg-[#faf7f2] dark:bg-stone-950 px-3 py-1.5 text-xs"
              />
            </div>
          ))}
        </div>
      </section>

      {/* Boutique Departments / Categories */}
      <section className="rounded-2xl border border-stone-900/10 dark:border-stone-100/10 bg-white dark:bg-stone-900/60 p-6 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <h3 className="font-display text-lg font-semibold">
            {t(UI_STRINGS.admin.categoriesOffersTab.categoriesTitle)} ({categories.length})
          </h3>
          <button
            type="button"
            onClick={handleAddCategory}
            className="inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold text-white brand-gradient-bg shadow-xs"
          >
            <Plus className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{t(UI_STRINGS.admin.categoriesOffersTab.addCategoryBtn)}</span>
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {categories.map((cat) => (
            <div key={cat.id} className="rounded-xl border border-stone-900/10 dark:border-stone-100/10 p-4 flex gap-4">
              <div className="w-24 shrink-0 space-y-2">
                <img
                  src={resolveImage(cat.imageUrl, cat.imageKey)}
                  alt={t(cat.title)}
                  className="aspect-[3/4] w-full rounded-lg object-cover bg-stone-900"
                />
                <label className="w-full inline-flex items-center justify-center gap-1 rounded-full py-1.5 text-[10px] font-semibold text-white brand-gradient-bg cursor-pointer">
                  <Upload className="h-3 w-3" aria-hidden="true" />
                  <span>Photo</span>
                  <input type="file" accept="image/*" onChange={handleCatPhoto(cat.id)} className="visually-hidden" />
                </label>
              </div>
              <div className="flex-1 space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[10px] font-bold uppercase tracking-wider brand-primary-text truncate">
                    {cat.categoryKey}
                  </span>
                  {categories.length > 1 && (
                    <button
                      type="button"
                      onClick={() => handleRemoveCategory(cat.id)}
                      className="inline-flex items-center gap-1 rounded-full border border-red-500/25 px-2 py-0.5 text-[10px] font-semibold text-red-600 dark:text-red-400"
                    >
                      <Trash2 className="h-3 w-3" aria-hidden="true" />
                      <span>{t(UI_STRINGS.admin.categoriesOffersTab.removeCategoryBtn)}</span>
                    </button>
                  )}
                </div>
                <input
                  type="text"
                  placeholder="Title (EN)"
                  value={cat.title?.en || ''}
                  onChange={(e) => updateCategory(cat.id, { title: { ...cat.title, en: e.target.value } })}
                  className="atelier-input w-full rounded-lg border border-stone-900/15 dark:border-stone-100/15 bg-[#faf7f2] dark:bg-stone-950 px-3 py-1.5 text-xs"
                />
                <input
                  type="text"
                  placeholder="Title (HI)"
                  value={cat.title?.hi || ''}
                  onChange={(e) => updateCategory(cat.id, { title: { ...cat.title, hi: e.target.value } })}
                  className="atelier-input w-full rounded-lg border border-stone-900/15 dark:border-stone-100/15 bg-[#faf7f2] dark:bg-stone-950 px-3 py-1.5 text-xs"
                />
                <input
                  type="text"
                  placeholder="Subtitle (EN)"
                  value={cat.subtitle?.en || ''}
                  onChange={(e) => updateCategory(cat.id, { subtitle: { ...cat.subtitle, en: e.target.value } })}
                  className="atelier-input w-full rounded-lg border border-stone-900/15 dark:border-stone-100/15 bg-[#faf7f2] dark:bg-stone-950 px-3 py-1.5 text-xs"
                />
                <input
                  type="text"
                  placeholder="Subtitle (HI)"
                  value={cat.subtitle?.hi || ''}
                  onChange={(e) => updateCategory(cat.id, { subtitle: { ...cat.subtitle, hi: e.target.value } })}
                  className="atelier-input w-full rounded-lg border border-stone-900/15 dark:border-stone-100/15 bg-[#faf7f2] dark:bg-stone-950 px-3 py-1.5 text-xs"
                />
                <div className="grid grid-cols-2 gap-2">
                  <input
                    type="text"
                    placeholder="Tag (EN)"
                    value={cat.editorialTag?.en || ''}
                    onChange={(e) => updateCategory(cat.id, { editorialTag: { ...cat.editorialTag, en: e.target.value } })}
                    className="atelier-input w-full rounded-lg border border-stone-900/15 dark:border-stone-100/15 bg-[#faf7f2] dark:bg-stone-950 px-3 py-1.5 text-xs"
                  />
                  <input
                    type="text"
                    placeholder="Tag (HI)"
                    value={cat.editorialTag?.hi || ''}
                    onChange={(e) => updateCategory(cat.id, { editorialTag: { ...cat.editorialTag, hi: e.target.value } })}
                    className="atelier-input w-full rounded-lg border border-stone-900/15 dark:border-stone-100/15 bg-[#faf7f2] dark:bg-stone-950 px-3 py-1.5 text-xs"
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export function AdminReviewsBackupTab() {
  const {
    testimonials,
    setTestimonials,
    exportConfigJson,
    importConfigJson,
    resetAllToDefaults,
  } = useSiteSettings();
  const { t } = useLanguage();
  const [importMsg, setImportMsg] = useState('');

  const addReview = () => {
    setTestimonials((prev) => [
      {
        id: `rev-${Date.now()}`,
        name: 'Verified Patron',
        role: { en: 'Couture Client', hi: 'कुट्योर ग्राहक' },
        quote: {
          en: 'Exceptional craftsmanship and attentive personal styling.',
          hi: 'उत्कृष्ट कारीगरी और व्यक्तिगत स्टाइलिंग सेवा।',
        },
        rating: 5,
        isSample: false,
      },
      ...prev,
    ]);
  };

  const updateReview = (id, patch) => {
    setTestimonials((prev) => prev.map((r) => (r.id === id ? { ...r, ...patch } : r)));
  };

  const handleExport = () => {
    const json = exportConfigJson();
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `noor-loom-boutique-config-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImport = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        importConfigJson(String(reader.result));
        setImportMsg(t(UI_STRINGS.admin.reviewsBackupTab.importSuccess));
      } catch {
        setImportMsg(t(UI_STRINGS.admin.reviewsBackupTab.importError));
      }
    };
    reader.readAsText(file);
  };

  const handleResetAll = () => {
    if (window.confirm(t(UI_STRINGS.admin.reviewsBackupTab.confirmResetAll))) {
      resetAllToDefaults();
    }
  };

  return (
    <div className="space-y-8">
      <section className="rounded-2xl border border-stone-900/10 dark:border-stone-100/10 bg-white dark:bg-stone-900/60 p-6 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <h2 className="font-display text-xl font-semibold">
            {t(UI_STRINGS.testimonials.heading)} ({testimonials.length})
          </h2>
          <button
            type="button"
            onClick={addReview}
            className="inline-flex items-center gap-2 rounded-full px-5 py-2 text-xs font-semibold text-white brand-gradient-bg"
          >
            <Plus className="h-4 w-4" aria-hidden="true" />
            <span>{t(UI_STRINGS.admin.reviewsBackupTab.addReviewBtn)}</span>
          </button>
        </div>

        <div className="space-y-4">
          {testimonials.map((rev) => (
            <div key={rev.id} className="rounded-xl border border-stone-900/10 dark:border-stone-100/10 p-4 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <input
                  type="text"
                  aria-label={t(UI_STRINGS.admin.reviewsBackupTab.reviewerName)}
                  value={rev.name}
                  onChange={(e) => updateReview(rev.id, { name: e.target.value })}
                  className="atelier-input rounded-lg border border-stone-900/15 dark:border-stone-100/15 bg-[#faf7f2] dark:bg-stone-950 px-3 py-1.5 text-sm font-semibold"
                />
                <button
                  type="button"
                  onClick={() => setTestimonials((prev) => prev.filter((x) => x.id !== rev.id))}
                  className="inline-flex items-center gap-1 rounded-full border border-red-500/30 px-3 py-1 text-xs font-semibold text-red-600 dark:text-red-400"
                >
                  <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{t(UI_STRINGS.admin.catalogTab.removeBtn)}</span>
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <input
                  type="text"
                  placeholder={t(UI_STRINGS.admin.reviewsBackupTab.reviewerRoleEn)}
                  value={rev.role?.en || ''}
                  onChange={(e) => updateReview(rev.id, { role: { ...rev.role, en: e.target.value } })}
                  className="atelier-input rounded-lg border border-stone-900/15 dark:border-stone-100/15 bg-[#faf7f2] dark:bg-stone-950 px-3 py-1.5 text-xs"
                />
                <input
                  type="text"
                  placeholder={t(UI_STRINGS.admin.reviewsBackupTab.reviewerRoleHi)}
                  value={rev.role?.hi || ''}
                  onChange={(e) => updateReview(rev.id, { role: { ...rev.role, hi: e.target.value } })}
                  className="atelier-input rounded-lg border border-stone-900/15 dark:border-stone-100/15 bg-[#faf7f2] dark:bg-stone-950 px-3 py-1.5 text-xs"
                />
                <textarea
                  rows={2}
                  placeholder={t(UI_STRINGS.admin.reviewsBackupTab.quoteEn)}
                  value={rev.quote?.en || ''}
                  onChange={(e) => updateReview(rev.id, { quote: { ...rev.quote, en: e.target.value } })}
                  className="atelier-input rounded-lg border border-stone-900/15 dark:border-stone-100/15 bg-[#faf7f2] dark:bg-stone-950 px-3 py-1.5 text-xs"
                />
                <textarea
                  rows={2}
                  placeholder={t(UI_STRINGS.admin.reviewsBackupTab.quoteHi)}
                  value={rev.quote?.hi || ''}
                  onChange={(e) => updateReview(rev.id, { quote: { ...rev.quote, hi: e.target.value } })}
                  className="atelier-input rounded-lg border border-stone-900/15 dark:border-stone-100/15 bg-[#faf7f2] dark:bg-stone-950 px-3 py-1.5 text-xs"
                />
              </div>

              <label className="inline-flex items-center gap-2 text-xs text-stone-600 dark:text-stone-300 cursor-pointer">
                <input
                  type="checkbox"
                  checked={Boolean(rev.isSample)}
                  onChange={(e) => updateReview(rev.id, { isSample: e.target.checked })}
                />
                <span>{t(UI_STRINGS.admin.reviewsBackupTab.sampleToggle)}</span>
              </label>
            </div>
          ))}
        </div>
      </section>

      {/* Backup & Reset */}
      <section className="rounded-2xl border border-stone-900/10 dark:border-stone-100/10 bg-white dark:bg-stone-900/60 p-6 space-y-4">
        <h3 className="font-display text-lg font-semibold">
          {t(UI_STRINGS.admin.reviewsBackupTab.backupTitle)}
        </h3>
        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={handleExport}
            className="inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-semibold text-white brand-gradient-bg"
          >
            <Download className="h-4 w-4" aria-hidden="true" />
            <span>{t(UI_STRINGS.admin.reviewsBackupTab.exportBtn)}</span>
          </button>

          <label className="inline-flex items-center gap-2 rounded-full border border-stone-900/15 dark:border-stone-100/15 px-5 py-2.5 text-xs font-semibold cursor-pointer">
            <Upload className="h-4 w-4" aria-hidden="true" />
            <span>{t(UI_STRINGS.admin.reviewsBackupTab.importBtn)}</span>
            <input type="file" accept="application/json,.json" onChange={handleImport} className="visually-hidden" />
          </label>

          <button
            type="button"
            onClick={handleResetAll}
            className="inline-flex items-center gap-2 rounded-full border border-red-500/30 bg-red-500/10 px-5 py-2.5 text-xs font-semibold text-red-700 dark:text-red-300"
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            <span>{t(UI_STRINGS.admin.reviewsBackupTab.resetAllBtn)}</span>
          </button>
        </div>
        {importMsg && <p className="text-xs font-medium brand-primary-text">{importMsg}</p>}
      </section>
    </div>
  );
}
