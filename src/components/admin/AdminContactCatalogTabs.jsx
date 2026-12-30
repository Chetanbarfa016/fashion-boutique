import { Check, LocateFixed, MapPin, Navigation, Plus, Ruler, SlidersHorizontal, Trash2, Upload, X } from 'lucide-react';
import { useState } from 'react';
import { useLanguage } from '../../context/useLanguage';
import { useSiteSettings } from '../../context/useSiteSettings';
import {
  ALPHA_SIZES_EXTENDED,
  CATALOG_CATEGORIES,
  NUMERIC_SIZES_18_40,
  SIZE_PRESETS,
  SPECIAL_SIZES,
  sortSizes,
} from '../../data/defaultCatalog';
import { resolveImage } from '../../data/imageMap';
import { buildMapUrls, parseGoogleMapsInput } from '../../data/storeConfig';
import { UI_STRINGS } from '../../i18n/translations';
import { uploadBoutiqueImage } from '../../utils/imageUtils';

export function AdminContactTab() {
  const { settings, updateSettings } = useSiteSettings();
  const { t } = useLanguage();
  const { contact } = settings;
  const [smartMapInput, setSmartMapInput] = useState('');
  const [locating, setLocating] = useState(false);
  const [gpsError, setGpsError] = useState('');

  const mapUrls = buildMapUrls(contact);

  const handleApplySmartMap = () => {
    const parsed = parseGoogleMapsInput(smartMapInput);
    if (!parsed) return;
    setGpsError('');
    if (parsed.lat && parsed.lng) {
      updateSettings({
        contact: {
          mapLatitude: parsed.lat,
          mapLongitude: parsed.lng,
          mapZoom: parsed.zoom || contact.mapZoom || 15,
          mapLinkUrl: parsed.linkUrl || `https://maps.google.com/?q=${parsed.lat},${parsed.lng}`,
        },
      });
    } else if (parsed.query) {
      updateSettings({
        contact: {
          mapEmbedQuery: parsed.query,
          mapLatitude: '',
          mapLongitude: '',
          mapLinkUrl: parsed.linkUrl || `https://maps.google.com/?q=${encodeURIComponent(parsed.query)}`,
        },
      });
    }
    setSmartMapInput('');
  };

  const handleUseCurrentLocation = () => {
    if (typeof navigator === 'undefined' || !navigator.geolocation) {
      setGpsError(t(UI_STRINGS.admin.contactTab.mapGpsError));
      return;
    }
    setGpsError('');
    setLocating(true);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const lat = pos.coords.latitude.toFixed(6);
        const lng = pos.coords.longitude.toFixed(6);
        updateSettings({
          contact: {
            mapLatitude: lat,
            mapLongitude: lng,
            mapZoom: 16,
            mapLinkUrl: `https://maps.google.com/?q=${lat},${lng}`,
          },
        });
        setLocating(false);
      },
      () => {
        setGpsError(t(UI_STRINGS.admin.contactTab.mapGpsError));
        setLocating(false);
      },
      { enableHighAccuracy: true, timeout: 10000 },
    );
  };

  const handleSyncFromAddress = () => {
    const addr = (contact.address?.en || contact.address?.hi || '').trim();
    if (!addr) return;
    setGpsError('');
    updateSettings({
      contact: {
        mapEmbedQuery: addr,
        mapLatitude: '',
        mapLongitude: '',
        mapLinkUrl: `https://maps.google.com/?q=${encodeURIComponent(addr)}`,
      },
    });
  };

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-stone-900/10 dark:border-stone-100/10 bg-white dark:bg-stone-900/60 p-6 space-y-5">
        <h2 className="font-display text-xl font-semibold">{t(UI_STRINGS.admin.tabs.contact)}</h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-semibold uppercase tracking-wider text-stone-600 dark:text-stone-400">
              {t(UI_STRINGS.admin.contactTab.whatsapp)}
            </label>
            <input
              type="text"
              value={contact.whatsappNumber}
              onChange={(e) => updateSettings({ contact: { whatsappNumber: e.target.value } })}
              className="atelier-input rounded-xl border border-stone-900/15 dark:border-stone-100/15 bg-[#faf7f2] dark:bg-stone-950 px-3.5 py-2 text-sm"
            />
          </div>
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-semibold uppercase tracking-wider text-stone-600 dark:text-stone-400">
              {t(UI_STRINGS.admin.contactTab.phoneDisplay)}
            </label>
            <input
              type="text"
              value={contact.phoneDisplay}
              onChange={(e) =>
                updateSettings({
                  contact: {
                    phoneDisplay: e.target.value,
                    phoneHref: `tel:${e.target.value.replace(/\s+/g, '')}`,
                  },
                })
              }
              className="atelier-input rounded-xl border border-stone-900/15 dark:border-stone-100/15 bg-[#faf7f2] dark:bg-stone-950 px-3.5 py-2 text-sm"
            />
          </div>
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-semibold uppercase tracking-wider text-stone-600 dark:text-stone-400">
              {t(UI_STRINGS.admin.contactTab.email)}
            </label>
            <input
              type="email"
              value={contact.email}
              onChange={(e) => updateSettings({ contact: { email: e.target.value } })}
              className="atelier-input rounded-xl border border-stone-900/15 dark:border-stone-100/15 bg-[#faf7f2] dark:bg-stone-950 px-3.5 py-2 text-sm"
            />
          </div>
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-semibold uppercase tracking-wider text-stone-600 dark:text-stone-400">
              {t(UI_STRINGS.admin.contactTab.instagram)}
            </label>
            <input
              type="url"
              value={contact.instagramUrl || ''}
              onChange={(e) => updateSettings({ contact: { instagramUrl: e.target.value } })}
              className="atelier-input rounded-xl border border-stone-900/15 dark:border-stone-100/15 bg-[#faf7f2] dark:bg-stone-950 px-3.5 py-2 text-sm"
            />
          </div>
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-semibold uppercase tracking-wider text-stone-600 dark:text-stone-400">
              {t(UI_STRINGS.admin.contactTab.addressEn)}
            </label>
            <input
              type="text"
              value={contact.address?.en || ''}
              onChange={(e) => updateSettings({ contact: { address: { en: e.target.value } } })}
              className="atelier-input rounded-xl border border-stone-900/15 dark:border-stone-100/15 bg-[#faf7f2] dark:bg-stone-950 px-3.5 py-2 text-sm"
            />
          </div>
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-semibold uppercase tracking-wider text-stone-600 dark:text-stone-400">
              {t(UI_STRINGS.admin.contactTab.addressHi)}
            </label>
            <input
              type="text"
              value={contact.address?.hi || ''}
              onChange={(e) => updateSettings({ contact: { address: { hi: e.target.value } } })}
              className="atelier-input rounded-xl border border-stone-900/15 dark:border-stone-100/15 bg-[#faf7f2] dark:bg-stone-950 px-3.5 py-2 text-sm"
            />
          </div>
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-semibold uppercase tracking-wider text-stone-600 dark:text-stone-400">
              {t(UI_STRINGS.admin.contactTab.hoursEn)}
            </label>
            <input
              type="text"
              value={contact.hours?.en || ''}
              onChange={(e) => updateSettings({ contact: { hours: { en: e.target.value } } })}
              className="atelier-input rounded-xl border border-stone-900/15 dark:border-stone-100/15 bg-[#faf7f2] dark:bg-stone-950 px-3.5 py-2 text-sm"
            />
          </div>
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-semibold uppercase tracking-wider text-stone-600 dark:text-stone-400">
              {t(UI_STRINGS.admin.contactTab.hoursHi)}
            </label>
            <input
              type="text"
              value={contact.hours?.hi || ''}
              onChange={(e) => updateSettings({ contact: { hours: { hi: e.target.value } } })}
              className="atelier-input rounded-xl border border-stone-900/15 dark:border-stone-100/15 bg-[#faf7f2] dark:bg-stone-950 px-3.5 py-2 text-sm"
            />
          </div>
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-semibold uppercase tracking-wider text-stone-600 dark:text-stone-400">
              {t(UI_STRINGS.admin.contactTab.facebook)}
            </label>
            <input
              type="url"
              value={contact.facebookUrl || ''}
              onChange={(e) => updateSettings({ contact: { facebookUrl: e.target.value } })}
              className="atelier-input rounded-xl border border-stone-900/15 dark:border-stone-100/15 bg-[#faf7f2] dark:bg-stone-950 px-3.5 py-2 text-sm"
            />
          </div>
          <div className="sm:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-semibold uppercase tracking-wider text-stone-600 dark:text-stone-400">
                {t(UI_STRINGS.admin.contactTab.footerBioEn)}
              </label>
              <textarea
                rows={2}
                value={contact.footerDescription?.en || ''}
                onChange={(e) => updateSettings({ contact: { footerDescription: { en: e.target.value } } })}
                className="atelier-input rounded-xl border border-stone-900/15 dark:border-stone-100/15 bg-[#faf7f2] dark:bg-stone-950 px-3.5 py-2 text-sm"
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-semibold uppercase tracking-wider text-stone-600 dark:text-stone-400">
                {t(UI_STRINGS.admin.contactTab.footerBioHi)}
              </label>
              <textarea
                rows={2}
                value={contact.footerDescription?.hi || ''}
                onChange={(e) => updateSettings({ contact: { footerDescription: { hi: e.target.value } } })}
                className="atelier-input rounded-xl border border-stone-900/15 dark:border-stone-100/15 bg-[#faf7f2] dark:bg-stone-950 px-3.5 py-2 text-sm"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Dedicated Boutique Map Location & Live Preview Studio */}
      <section className="rounded-2xl border border-stone-900/10 dark:border-stone-100/10 bg-white dark:bg-stone-900/60 p-6 space-y-5">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <h3 className="font-display text-xl font-semibold flex items-center gap-2">
              <MapPin className="h-5 w-5 brand-primary-text" aria-hidden="true" />
              <span>{t(UI_STRINGS.admin.contactTab.mapSectionTitle)}</span>
            </h3>
            <p className="mt-1 text-xs sm:text-sm text-stone-600 dark:text-stone-400">
              {t(UI_STRINGS.admin.contactTab.mapSectionHint)}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleUseCurrentLocation}
              disabled={locating}
              className="inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold text-white brand-gradient-bg shadow-xs disabled:opacity-60"
            >
              <LocateFixed className="h-3.5 w-3.5" aria-hidden="true" />
              <span>
                {locating
                  ? t(UI_STRINGS.admin.contactTab.mapLocating)
                  : t(UI_STRINGS.admin.contactTab.mapUseGpsBtn)}
              </span>
            </button>

            <button
              type="button"
              onClick={handleSyncFromAddress}
              className="inline-flex items-center gap-1.5 rounded-full border border-stone-900/15 dark:border-stone-100/15 bg-[#faf7f2] dark:bg-stone-950 px-4 py-2 text-xs font-semibold hover:border-amber-700/50"
            >
              <Navigation className="h-3.5 w-3.5 brand-primary-text" aria-hidden="true" />
              <span>{t(UI_STRINGS.admin.contactTab.mapSyncAddressBtn)}</span>
            </button>
          </div>
        </div>

        {gpsError && (
          <p role="alert" className="text-xs font-medium text-red-600 dark:text-red-400">
            {gpsError}
          </p>
        )}

        {/* Smart Google Maps URL / Coordinate / Place Parser */}
        <div className="flex flex-col sm:flex-row gap-2.5">
          <input
            type="text"
            value={smartMapInput}
            onChange={(e) => setSmartMapInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                e.preventDefault();
                handleApplySmartMap();
              }
            }}
            placeholder={t(UI_STRINGS.admin.contactTab.mapSmartPlaceholder)}
            className="atelier-input flex-1 rounded-xl border border-stone-900/15 dark:border-stone-100/15 bg-[#faf7f2] dark:bg-stone-950 px-4 py-2.5 text-sm"
          />
          <button
            type="button"
            onClick={handleApplySmartMap}
            className="rounded-xl px-5 py-2.5 text-xs sm:text-sm font-semibold text-white brand-gradient-bg shadow-xs shrink-0"
          >
            {t(UI_STRINGS.admin.contactTab.mapApplyBtn)}
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Coordinates, Place Query & Zoom Inputs */}
          <div className="lg:col-span-6 space-y-4">
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-semibold uppercase tracking-wider text-stone-600 dark:text-stone-400">
                {t(UI_STRINGS.admin.contactTab.mapQuery)}
              </label>
              <input
                type="text"
                value={contact.mapEmbedQuery || ''}
                onChange={(e) => updateSettings({ contact: { mapEmbedQuery: e.target.value } })}
                className="atelier-input rounded-xl border border-stone-900/15 dark:border-stone-100/15 bg-[#faf7f2] dark:bg-stone-950 px-3.5 py-2 text-sm"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-semibold uppercase tracking-wider text-stone-600 dark:text-stone-400">
                  {t(UI_STRINGS.admin.contactTab.mapLatLabel)}
                </label>
                <input
                  type="text"
                  inputMode="decimal"
                  placeholder="e.g. 26.9124"
                  value={contact.mapLatitude ?? ''}
                  onChange={(e) => updateSettings({ contact: { mapLatitude: e.target.value } })}
                  className="atelier-input rounded-xl border border-stone-900/15 dark:border-stone-100/15 bg-[#faf7f2] dark:bg-stone-950 px-3.5 py-2 text-sm"
                />
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-semibold uppercase tracking-wider text-stone-600 dark:text-stone-400">
                  {t(UI_STRINGS.admin.contactTab.mapLngLabel)}
                </label>
                <input
                  type="text"
                  inputMode="decimal"
                  placeholder="e.g. 75.7873"
                  value={contact.mapLongitude ?? ''}
                  onChange={(e) => updateSettings({ contact: { mapLongitude: e.target.value } })}
                  className="atelier-input rounded-xl border border-stone-900/15 dark:border-stone-100/15 bg-[#faf7f2] dark:bg-stone-950 px-3.5 py-2 text-sm"
                />
              </div>
            </div>

            {(contact.mapLatitude || contact.mapLongitude) && (
              <button
                type="button"
                onClick={() => updateSettings({ contact: { mapLatitude: '', mapLongitude: '' } })}
                className="text-xs font-semibold text-red-600 dark:text-red-400 hover:underline"
              >
                {t(UI_STRINGS.admin.contactTab.mapClearCoordsBtn)}
              </button>
            )}

            <div className="flex flex-col gap-1.5">
              <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-stone-600 dark:text-stone-400">
                <span>{t(UI_STRINGS.admin.contactTab.mapZoomLabel)}</span>
                <span className="brand-primary-text">{mapUrls.zoom}x</span>
              </div>
              <input
                type="range"
                min="10"
                max="18"
                value={mapUrls.zoom}
                onChange={(e) => updateSettings({ contact: { mapZoom: Number(e.target.value) } })}
                className="w-full accent-[var(--brand-primary)] cursor-pointer"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-semibold uppercase tracking-wider text-stone-600 dark:text-stone-400">
                {t(UI_STRINGS.admin.contactTab.mapLink)}
              </label>
              <input
                type="url"
                value={contact.mapLinkUrl || ''}
                onChange={(e) => updateSettings({ contact: { mapLinkUrl: e.target.value } })}
                className="atelier-input rounded-xl border border-stone-900/15 dark:border-stone-100/15 bg-[#faf7f2] dark:bg-stone-950 px-3.5 py-2 text-sm"
              />
            </div>
          </div>

          {/* Live Map Embed Preview */}
          <div className="lg:col-span-6 space-y-2.5">
            <div className="flex items-center justify-between gap-2">
              <p className="text-xs font-semibold uppercase tracking-wider text-stone-600 dark:text-stone-400">
                {t(UI_STRINGS.admin.contactTab.mapPreviewTitle)}
              </p>
              <a
                href={mapUrls.linkUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-semibold brand-primary-text hover:underline"
              >
                {t(UI_STRINGS.contact.openMaps)} →
              </a>
            </div>
            <div className="overflow-hidden rounded-2xl border border-stone-900/12 dark:border-stone-100/12 h-72 bg-stone-200 dark:bg-stone-950">
              <iframe
                title="Admin Live Map Preview"
                src={mapUrls.embedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-full w-full border-0"
              />
            </div>
            <p className="text-[11px] text-stone-500 dark:text-stone-400 truncate">
              Pin: <span className="font-mono">{mapUrls.queryTerm}</span>
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}

export function AdminCatalogTab() {
  const { catalog, setCatalog, categories, settings, updateSettings } = useSiteSettings();
  const { t } = useLanguage();
  const [customInputs, setCustomInputs] = useState({});
  const [showLibrary, setShowLibrary] = useState(false);
  const [newLibSize, setNewLibSize] = useState('');

  const sizeLibrary = {
    alphaSizes: settings.sizeLibrary?.alphaSizes || ALPHA_SIZES_EXTENDED,
    numericSizes: settings.sizeLibrary?.numericSizes || NUMERIC_SIZES_18_40,
    customSizes: settings.sizeLibrary?.customSizes || SPECIAL_SIZES,
  };

  const categoryOptions =
    categories && categories.length > 0
      ? categories.map((c) => ({ key: c.categoryKey, label: t(c.title) || c.categoryKey }))
      : CATALOG_CATEGORIES.map((c) => ({ key: c, label: c }));

  const updateItem = (id, patch) => {
    setCatalog((prev) => prev.map((item) => (item.id === id ? { ...item, ...patch } : item)));
  };

  const toggleItemSize = (item, size) => {
    const current = item.sizes || [];
    const exists = current.includes(size);
    const next = exists ? current.filter((s) => s !== size) : sortSizes([...current, size]);
    updateItem(item.id, { sizes: next });
  };

  const applyPresetToItem = (item, presetSizes) => {
    updateItem(item.id, { sizes: sortSizes(presetSizes) });
  };

  const handleAddCustomSizeToItem = (item) => {
    const raw = (customInputs[item.id] || '').trim();
    if (!raw) return;
    const additions = raw
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);
    if (additions.length === 0) return;
    updateItem(item.id, { sizes: sortSizes([...(item.sizes || []), ...additions]) });
    setCustomInputs((prev) => ({ ...prev, [item.id]: '' }));
  };

  const handleAddLibrarySize = () => {
    const raw = newLibSize.trim();
    if (!raw) return;
    const parts = raw
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);
    if (parts.length === 0) return;
    const nextCustom = sortSizes([...sizeLibrary.customSizes, ...parts]);
    updateSettings({ sizeLibrary: { ...sizeLibrary, customSizes: nextCustom } });
    setNewLibSize('');
  };

  const handleRemoveLibrarySize = (sz) => {
    const nextCustom = sizeLibrary.customSizes.filter((s) => s !== sz);
    updateSettings({ sizeLibrary: { ...sizeLibrary, customSizes: nextCustom } });
  };

  const handleAdd = () => {
    const defaultCategory = categoryOptions[0]?.key || CATALOG_CATEGORIES[0];
    const newGarment = {
      id: `garment-${Date.now()}`,
      name: { en: 'New Atelier Piece', hi: 'नया एटेलियर परिधान' },
      category: defaultCategory,
      badge: { en: 'New Arrival', hi: 'नया आगमन' },
      fabricNote: { en: '100% Pure Handloom Silk', hi: '100% शुद्ध हैंडलूम सिल्क' },
      fitNote: { en: 'Tailored Fit', hi: 'टेलर्ड फिट' },
      sizes: ['S', 'M', 'L', 'XL'],
      priceOptional: '',
      description: {
        en: 'Crafted in limited batches with bespoke fitting available.',
        hi: 'सीमित बैच में निर्मित और कस्टम फिटिंग के साथ उपलब्ध।',
      },
      whatsappMessage: {
        en: 'Hello Noor & Loom, I would like to enquire about this new atelier piece.',
        hi: 'नमस्ते नूर एंड लूम, मुझे इस नए परिधान के बारे में जानकारी चाहिए।',
      },
      imageKey: 'hero-main',
      imageUrl: '',
    };
    setCatalog((prev) => [newGarment, ...prev]);
  };

  const handlePhotoUpload = (id) => async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const dataUrl = await uploadBoutiqueImage(file, 'catalog', { maxWidth: 900, maxHeight: 1200, quality: 0.82 });
    updateItem(id, { imageUrl: dataUrl });
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h2 className="font-display text-2xl font-semibold">
          {t(UI_STRINGS.admin.tabs.catalog)} ({catalog.length})
        </h2>
        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={() => setShowLibrary((s) => !s)}
            aria-expanded={showLibrary}
            className="inline-flex items-center gap-2 rounded-full border border-stone-900/15 dark:border-stone-100/15 bg-white/80 dark:bg-stone-900/80 px-4 py-2 text-xs font-semibold hover:border-amber-700/50"
          >
            <SlidersHorizontal className="h-3.5 w-3.5 brand-primary-text" aria-hidden="true" />
            <span>{t(UI_STRINGS.admin.categoriesOffersTab.globalSizesTitle)}</span>
          </button>

          <button
            type="button"
            onClick={handleAdd}
            className="inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-semibold text-white brand-gradient-bg shadow-sm"
          >
            <Plus className="h-4 w-4" aria-hidden="true" />
            <span>{t(UI_STRINGS.admin.catalogTab.addBtn)}</span>
          </button>
        </div>
      </div>

      {/* Storewide Size Library Panel */}
      {showLibrary && (
        <section className="rounded-2xl border border-amber-700/25 bg-white dark:bg-stone-900/75 p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="font-display text-lg font-semibold flex items-center gap-2">
                <Ruler className="h-4 w-4 brand-primary-text" aria-hidden="true" />
                <span>{t(UI_STRINGS.admin.categoriesOffersTab.globalSizesTitle)}</span>
              </h3>
              <p className="text-xs text-stone-600 dark:text-stone-400 mt-0.5">
                {t(UI_STRINGS.admin.categoriesOffersTab.globalSizesHint)}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
            <div className="rounded-xl border border-stone-900/10 dark:border-stone-100/10 p-3.5 space-y-2">
              <p className="font-semibold uppercase tracking-wider text-stone-600 dark:text-stone-400">
                {t(UI_STRINGS.admin.catalogTab.alphaSizesLabel)}
              </p>
              <div className="flex flex-wrap gap-1.5">
                {sizeLibrary.alphaSizes.map((sz) => (
                  <span
                    key={sz}
                    className="rounded-full bg-stone-100 dark:bg-stone-800 px-2.5 py-1 font-semibold"
                  >
                    {sz}
                  </span>
                ))}
              </div>
            </div>

            <div className="rounded-xl border border-stone-900/10 dark:border-stone-100/10 p-3.5 space-y-2">
              <p className="font-semibold uppercase tracking-wider text-stone-600 dark:text-stone-400">
                {t(UI_STRINGS.admin.catalogTab.numericSizesLabel)}
              </p>
              <div className="flex flex-wrap gap-1.5">
                {sizeLibrary.numericSizes.map((sz) => (
                  <span
                    key={sz}
                    className="rounded-full bg-stone-100 dark:bg-stone-800 px-2.5 py-1 font-semibold"
                  >
                    {sz}
                  </span>
                ))}
              </div>
            </div>

            <div className="rounded-xl border border-stone-900/10 dark:border-stone-100/10 p-3.5 space-y-2">
              <p className="font-semibold uppercase tracking-wider text-stone-600 dark:text-stone-400">
                {t(UI_STRINGS.admin.catalogTab.specialSizesLabel)}
              </p>
              <div className="flex flex-wrap gap-1.5">
                {sizeLibrary.customSizes.map((sz) => (
                  <span
                    key={sz}
                    className="inline-flex items-center gap-1 rounded-full bg-amber-500/12 border border-amber-700/20 px-2.5 py-1 font-semibold"
                  >
                    <span>{sz}</span>
                    <button
                      type="button"
                      onClick={() => handleRemoveLibrarySize(sz)}
                      aria-label={`Remove ${sz}`}
                      className="text-stone-500 hover:text-red-600"
                    >
                      <X className="h-3 w-3" aria-hidden="true" />
                    </button>
                  </span>
                ))}
              </div>
              <div className="flex gap-2 pt-1">
                <input
                  type="text"
                  value={newLibSize}
                  onChange={(e) => setNewLibSize(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      e.preventDefault();
                      handleAddLibrarySize();
                    }
                  }}
                  placeholder={t(UI_STRINGS.admin.categoriesOffersTab.addGlobalSizePlaceholder)}
                  className="flex-1 rounded-lg border border-stone-900/15 dark:border-stone-100/15 bg-[#faf7f2] dark:bg-stone-950 px-2.5 py-1.5 text-xs"
                />
                <button
                  type="button"
                  onClick={handleAddLibrarySize}
                  className="rounded-lg px-3 py-1.5 text-xs font-semibold text-white brand-gradient-bg"
                >
                  {t(UI_STRINGS.admin.catalogTab.addCustomSizeBtn)}
                </button>
              </div>
            </div>
          </div>
        </section>
      )}

      <div className="space-y-5">
        {catalog.map((item) => {
          const itemSizes = item.sizes || [];
          const hasMissingCategory =
            item.category && !categoryOptions.some((opt) => opt.key === item.category);
          const extraItemSizes = itemSizes.filter(
            (s) =>
              !sizeLibrary.alphaSizes.includes(s) &&
              !sizeLibrary.numericSizes.includes(s) &&
              !sizeLibrary.customSizes.includes(s),
          );

          return (
            <div
              key={item.id}
              className="rounded-2xl border border-stone-900/10 dark:border-stone-100/10 bg-white dark:bg-stone-900/60 p-5 sm:p-6"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                <div className="lg:col-span-3 space-y-3">
                  <div className="aspect-[3/4] rounded-xl overflow-hidden bg-stone-900">
                    <img
                      src={resolveImage(item.imageUrl, item.imageKey)}
                      alt={t(item.name)}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <label className="w-full inline-flex items-center justify-center gap-1.5 rounded-full px-3 py-2 text-xs font-semibold text-white brand-gradient-bg cursor-pointer">
                    <Upload className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{t(UI_STRINGS.admin.photosTab.uploadBtn)}</span>
                    <input type="file" accept="image/*" onChange={handlePhotoUpload(item.id)} className="visually-hidden" />
                  </label>
                  <input
                    type="url"
                    value={item.imageUrl || ''}
                    onChange={(e) => updateItem(item.id, { imageUrl: e.target.value })}
                    placeholder={t(UI_STRINGS.admin.photosTab.urlPlaceholder)}
                    className="atelier-input w-full rounded-xl border border-stone-900/15 dark:border-stone-100/15 bg-[#faf7f2] dark:bg-stone-950 px-3 py-1.5 text-xs"
                  />
                </div>

                <div className="lg:col-span-9 space-y-4">
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-xs font-bold uppercase tracking-wider brand-primary-text">
                      {t(UI_STRINGS.admin.catalogTab.editLabel)}
                    </span>
                    <button
                      type="button"
                      onClick={() => setCatalog((prev) => prev.filter((g) => g.id !== item.id))}
                      className="inline-flex items-center gap-1 rounded-full border border-red-500/30 px-3 py-1 text-xs font-semibold text-red-600 dark:text-red-400"
                    >
                      <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{t(UI_STRINGS.admin.catalogTab.removeBtn)}</span>
                    </button>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <input
                      type="text"
                      aria-label={t(UI_STRINGS.admin.catalogTab.nameEn)}
                      placeholder={t(UI_STRINGS.admin.catalogTab.nameEn)}
                      value={item.name?.en || ''}
                      onChange={(e) => updateItem(item.id, { name: { ...item.name, en: e.target.value } })}
                      className="atelier-input rounded-xl border border-stone-900/15 dark:border-stone-100/15 bg-[#faf7f2] dark:bg-stone-950 px-3.5 py-2 text-sm"
                    />
                    <input
                      type="text"
                      aria-label={t(UI_STRINGS.admin.catalogTab.nameHi)}
                      placeholder={t(UI_STRINGS.admin.catalogTab.nameHi)}
                      value={item.name?.hi || ''}
                      onChange={(e) => updateItem(item.id, { name: { ...item.name, hi: e.target.value } })}
                      className="atelier-input rounded-xl border border-stone-900/15 dark:border-stone-100/15 bg-[#faf7f2] dark:bg-stone-950 px-3.5 py-2 text-sm"
                    />
                    <select
                      aria-label={t(UI_STRINGS.admin.catalogTab.category)}
                      value={item.category}
                      onChange={(e) => updateItem(item.id, { category: e.target.value })}
                      className="atelier-input rounded-xl border border-stone-900/15 dark:border-stone-100/15 bg-[#faf7f2] dark:bg-stone-950 px-3.5 py-2 text-sm"
                    >
                      {categoryOptions.map((c) => (
                        <option key={c.key} value={c.key}>
                          {c.label}
                        </option>
                      ))}
                      {hasMissingCategory && (
                        <option value={item.category}>{item.category}</option>
                      )}
                    </select>
                    <input
                      type="text"
                      aria-label={t(UI_STRINGS.admin.catalogTab.priceOptional)}
                      placeholder={t(UI_STRINGS.admin.catalogTab.priceOptional)}
                      value={item.priceOptional || ''}
                      onChange={(e) => updateItem(item.id, { priceOptional: e.target.value })}
                      className="atelier-input rounded-xl border border-stone-900/15 dark:border-stone-100/15 bg-[#faf7f2] dark:bg-stone-950 px-3.5 py-2 text-sm"
                    />
                    <input
                      type="text"
                      aria-label={t(UI_STRINGS.admin.catalogTab.badgeEn)}
                      placeholder={t(UI_STRINGS.admin.catalogTab.badgeEn)}
                      value={item.badge?.en || ''}
                      onChange={(e) => updateItem(item.id, { badge: { ...item.badge, en: e.target.value } })}
                      className="atelier-input rounded-xl border border-stone-900/15 dark:border-stone-100/15 bg-[#faf7f2] dark:bg-stone-950 px-3.5 py-2 text-sm"
                    />
                    <input
                      type="text"
                      aria-label={t(UI_STRINGS.admin.catalogTab.badgeHi)}
                      placeholder={t(UI_STRINGS.admin.catalogTab.badgeHi)}
                      value={item.badge?.hi || ''}
                      onChange={(e) => updateItem(item.id, { badge: { ...item.badge, hi: e.target.value } })}
                      className="atelier-input rounded-xl border border-stone-900/15 dark:border-stone-100/15 bg-[#faf7f2] dark:bg-stone-950 px-3.5 py-2 text-sm"
                    />
                    <input
                      type="text"
                      aria-label={t(UI_STRINGS.admin.catalogTab.fabricEn)}
                      placeholder={t(UI_STRINGS.admin.catalogTab.fabricEn)}
                      value={item.fabricNote?.en || ''}
                      onChange={(e) => updateItem(item.id, { fabricNote: { ...item.fabricNote, en: e.target.value } })}
                      className="atelier-input rounded-xl border border-stone-900/15 dark:border-stone-100/15 bg-[#faf7f2] dark:bg-stone-950 px-3.5 py-2 text-sm"
                    />
                    <input
                      type="text"
                      aria-label={t(UI_STRINGS.admin.catalogTab.fabricHi)}
                      placeholder={t(UI_STRINGS.admin.catalogTab.fabricHi)}
                      value={item.fabricNote?.hi || ''}
                      onChange={(e) => updateItem(item.id, { fabricNote: { ...item.fabricNote, hi: e.target.value } })}
                      className="atelier-input rounded-xl border border-stone-900/15 dark:border-stone-100/15 bg-[#faf7f2] dark:bg-stone-950 px-3.5 py-2 text-sm"
                    />

                    {/* Per-Product Interactive Size Manager (S-XL & 18-40 & Custom) */}
                    <div className="sm:col-span-2 rounded-xl border border-stone-900/12 dark:border-stone-100/12 bg-[#faf7f2] dark:bg-stone-950/70 p-4 space-y-3">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <p className="text-xs font-bold uppercase tracking-wider text-stone-700 dark:text-stone-300 flex items-center gap-1.5">
                          <Ruler className="h-3.5 w-3.5 brand-primary-text" aria-hidden="true" />
                          <span>{t(UI_STRINGS.admin.catalogTab.sizeManagerTitle)}</span>
                          <span className="ml-1 rounded-full bg-amber-500/15 px-2 py-0.5 text-[10px] font-semibold brand-primary-text">
                            {t(UI_STRINGS.admin.catalogTab.selectedCountLabel).replace('{count}', String(itemSizes.length))}
                          </span>
                        </p>

                        {/* Quick Presets */}
                        <div className="flex flex-wrap items-center gap-1.5">
                          {SIZE_PRESETS.map((preset) => (
                            <button
                              key={preset.id}
                              type="button"
                              onClick={() => applyPresetToItem(item, preset.sizes)}
                              className="rounded-full border border-stone-900/15 dark:border-stone-100/15 bg-white dark:bg-stone-900 px-2.5 py-1 text-[11px] font-semibold hover:border-amber-700/60 transition-colors"
                            >
                              {t(preset.label)}
                            </button>
                          ))}
                          <button
                            type="button"
                            onClick={() => updateItem(item.id, { sizes: [] })}
                            className="rounded-full border border-red-500/25 px-2.5 py-1 text-[11px] font-semibold text-red-600 dark:text-red-400 hover:bg-red-500/10"
                          >
                            {t(UI_STRINGS.admin.catalogTab.clearSizesBtn)}
                          </button>
                        </div>
                      </div>

                      {/* Alpha Sizes (S-XL / XS-XXL) */}
                      <div className="space-y-1.5">
                        <p className="text-[11px] font-semibold text-stone-500 dark:text-stone-400">
                          {t(UI_STRINGS.admin.catalogTab.alphaSizesLabel)}
                        </p>
                        <div className="flex flex-wrap gap-1.5">
                          {sizeLibrary.alphaSizes.map((sz) => {
                            const selected = itemSizes.includes(sz);
                            return (
                              <button
                                key={sz}
                                type="button"
                                aria-pressed={selected}
                                onClick={() => toggleItemSize(item, sz)}
                                className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-semibold border transition-all ${
                                  selected
                                    ? 'border-transparent text-white brand-gradient-bg shadow-xs'
                                    : 'border-stone-900/15 dark:border-stone-100/15 bg-white dark:bg-stone-900 text-stone-700 dark:text-stone-300'
                                }`}
                              >
                                {selected && <Check className="h-3 w-3" aria-hidden="true" />}
                                <span>{sz}</span>
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      {/* Numeric Sizes (18-40) */}
                      <div className="space-y-1.5">
                        <p className="text-[11px] font-semibold text-stone-500 dark:text-stone-400">
                          {t(UI_STRINGS.admin.catalogTab.numericSizesLabel)}
                        </p>
                        <div className="flex flex-wrap gap-1.5">
                          {sizeLibrary.numericSizes.map((sz) => {
                            const selected = itemSizes.includes(sz);
                            return (
                              <button
                                key={sz}
                                type="button"
                                aria-pressed={selected}
                                onClick={() => toggleItemSize(item, sz)}
                                className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-semibold border transition-all ${
                                  selected
                                    ? 'border-transparent text-white brand-gradient-bg shadow-xs'
                                    : 'border-stone-900/15 dark:border-stone-100/15 bg-white dark:bg-stone-900 text-stone-700 dark:text-stone-300'
                                }`}
                              >
                                {selected && <Check className="h-3 w-3" aria-hidden="true" />}
                                <span>{sz}</span>
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      {/* Special / Custom Sizes */}
                      <div className="space-y-1.5">
                        <p className="text-[11px] font-semibold text-stone-500 dark:text-stone-400">
                          {t(UI_STRINGS.admin.catalogTab.specialSizesLabel)}
                        </p>
                        <div className="flex flex-wrap gap-1.5">
                          {[...sizeLibrary.customSizes, ...extraItemSizes].map((sz) => {
                            const selected = itemSizes.includes(sz);
                            return (
                              <button
                                key={sz}
                                type="button"
                                aria-pressed={selected}
                                onClick={() => toggleItemSize(item, sz)}
                                className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-semibold border transition-all ${
                                  selected
                                    ? 'border-transparent text-white brand-gradient-bg shadow-xs'
                                    : 'border-stone-900/15 dark:border-stone-100/15 bg-white dark:bg-stone-900 text-stone-700 dark:text-stone-300'
                                }`}
                              >
                                {selected && <Check className="h-3 w-3" aria-hidden="true" />}
                                <span>{sz}</span>
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      {/* Add any custom size inline */}
                      <div className="flex gap-2 pt-1">
                        <input
                          type="text"
                          value={customInputs[item.id] || ''}
                          onChange={(e) =>
                            setCustomInputs((prev) => ({ ...prev, [item.id]: e.target.value }))
                          }
                          onKeyDown={(e) => {
                            if (e.key === 'Enter') {
                              e.preventDefault();
                              handleAddCustomSizeToItem(item);
                            }
                          }}
                          placeholder={t(UI_STRINGS.admin.catalogTab.addCustomSizePlaceholder)}
                          className="flex-1 rounded-lg border border-stone-900/15 dark:border-stone-100/15 bg-white dark:bg-stone-900 px-3 py-1.5 text-xs"
                        />
                        <button
                          type="button"
                          onClick={() => handleAddCustomSizeToItem(item)}
                          className="rounded-lg px-3.5 py-1.5 text-xs font-semibold text-white brand-gradient-bg"
                        >
                          {t(UI_STRINGS.admin.catalogTab.addCustomSizeBtn)}
                        </button>
                      </div>
                    </div>

                    <textarea
                      rows={2}
                      aria-label={t(UI_STRINGS.admin.catalogTab.descEn)}
                      placeholder={t(UI_STRINGS.admin.catalogTab.descEn)}
                      value={item.description?.en || ''}
                      onChange={(e) => updateItem(item.id, { description: { ...item.description, en: e.target.value } })}
                      className="atelier-input rounded-xl border border-stone-900/15 dark:border-stone-100/15 bg-[#faf7f2] dark:bg-stone-950 px-3.5 py-2 text-sm"
                    />
                    <textarea
                      rows={2}
                      aria-label={t(UI_STRINGS.admin.catalogTab.descHi)}
                      placeholder={t(UI_STRINGS.admin.catalogTab.descHi)}
                      value={item.description?.hi || ''}
                      onChange={(e) => updateItem(item.id, { description: { ...item.description, hi: e.target.value } })}
                      className="atelier-input rounded-xl border border-stone-900/15 dark:border-stone-100/15 bg-[#faf7f2] dark:bg-stone-950 px-3.5 py-2 text-sm"
                    />
                    <input
                      type="text"
                      aria-label={t(UI_STRINGS.admin.catalogTab.waPromptEn)}
                      placeholder={t(UI_STRINGS.admin.catalogTab.waPromptEn)}
                      value={item.whatsappMessage?.en || ''}
                      onChange={(e) => updateItem(item.id, { whatsappMessage: { ...item.whatsappMessage, en: e.target.value } })}
                      className="atelier-input rounded-xl border border-stone-900/15 dark:border-stone-100/15 bg-[#faf7f2] dark:bg-stone-950 px-3.5 py-2 text-sm"
                    />
                    <input
                      type="text"
                      aria-label={t(UI_STRINGS.admin.catalogTab.waPromptHi)}
                      placeholder={t(UI_STRINGS.admin.catalogTab.waPromptHi)}
                      value={item.whatsappMessage?.hi || ''}
                      onChange={(e) => updateItem(item.id, { whatsappMessage: { ...item.whatsappMessage, hi: e.target.value } })}
                      className="atelier-input rounded-xl border border-stone-900/15 dark:border-stone-100/15 bg-[#faf7f2] dark:bg-stone-950 px-3.5 py-2 text-sm"
                    />
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
