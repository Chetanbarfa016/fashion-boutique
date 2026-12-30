import { RotateCcw, Upload } from 'lucide-react';
import { useState } from 'react';
import { useLanguage } from '../../context/useLanguage';
import { useSiteSettings } from '../../context/useSiteSettings';
import { resolveImage } from '../../data/imageMap';
import { THEME_PRESETS } from '../../data/storeConfig';
import { UI_STRINGS } from '../../i18n/translations';
import { uploadBoutiqueImage } from '../../utils/imageUtils';

export function AdminBrandTab() {
  const { settings, updateSettings } = useSiteSettings();
  const { t } = useLanguage();
  const [uploadError, setUploadError] = useState('');

  const { brand, heroOverrides, aboutOverrides } = settings;

  const handleLogoUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      setUploadError('');
      const dataUrl = await uploadBoutiqueImage(file, 'brand', { maxWidth: 420, maxHeight: 420, quality: 0.88 });
      updateSettings({ brand: { logoUrl: dataUrl } });
    } catch (err) {
      setUploadError(err.message || 'Image upload failed');
    }
  };

  return (
    <div className="space-y-8">
      {/* Brand Identity */}
      <section className="rounded-2xl border border-stone-900/10 dark:border-stone-100/10 bg-white dark:bg-stone-900/60 p-6 space-y-5">
        <h2 className="font-display text-xl font-semibold">{t(UI_STRINGS.admin.tabs.brand)}</h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-semibold uppercase tracking-wider text-stone-600 dark:text-stone-400">
              {t(UI_STRINGS.admin.brandTab.storeName)}
            </label>
            <input
              type="text"
              value={brand.name}
              onChange={(e) => updateSettings({ brand: { name: e.target.value } })}
              className="atelier-input rounded-xl border border-stone-900/15 dark:border-stone-100/15 bg-[#faf7f2] dark:bg-stone-950 px-3.5 py-2 text-sm"
            />
          </div>
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-semibold uppercase tracking-wider text-stone-600 dark:text-stone-400">
              {t(UI_STRINGS.admin.brandTab.storeSuffix)}
            </label>
            <input
              type="text"
              value={brand.suffix}
              onChange={(e) => updateSettings({ brand: { suffix: e.target.value } })}
              className="atelier-input rounded-xl border border-stone-900/15 dark:border-stone-100/15 bg-[#faf7f2] dark:bg-stone-950 px-3.5 py-2 text-sm"
            />
          </div>
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-semibold uppercase tracking-wider text-stone-600 dark:text-stone-400">
              {t(UI_STRINGS.admin.brandTab.subtagEn)}
            </label>
            <input
              type="text"
              value={brand.subtag?.en || ''}
              onChange={(e) => updateSettings({ brand: { subtag: { en: e.target.value } } })}
              className="atelier-input rounded-xl border border-stone-900/15 dark:border-stone-100/15 bg-[#faf7f2] dark:bg-stone-950 px-3.5 py-2 text-sm"
            />
          </div>
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-semibold uppercase tracking-wider text-stone-600 dark:text-stone-400">
              {t(UI_STRINGS.admin.brandTab.subtagHi)}
            </label>
            <input
              type="text"
              value={brand.subtag?.hi || ''}
              onChange={(e) => updateSettings({ brand: { subtag: { hi: e.target.value } } })}
              className="atelier-input rounded-xl border border-stone-900/15 dark:border-stone-100/15 bg-[#faf7f2] dark:bg-stone-950 px-3.5 py-2 text-sm"
            />
          </div>
        </div>

        <div className="pt-4 border-t border-stone-900/10 dark:border-stone-100/10 space-y-3">
          <div className="flex flex-wrap items-center gap-3">
            <label className="inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold text-white brand-gradient-bg cursor-pointer">
              <Upload className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{t(UI_STRINGS.admin.brandTab.logoUpload)}</span>
              <input type="file" accept="image/*" onChange={handleLogoUpload} className="visually-hidden" />
            </label>
            {brand.logoUrl && (
              <button
                type="button"
                onClick={() => updateSettings({ brand: { logoUrl: '' } })}
                className="rounded-full border border-stone-900/15 dark:border-stone-100/15 px-4 py-2 text-xs font-semibold"
              >
                {t(UI_STRINGS.admin.brandTab.removeLogo)}
              </button>
            )}
          </div>
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-semibold uppercase tracking-wider text-stone-600 dark:text-stone-400">
              {t(UI_STRINGS.admin.brandTab.logoUrlLabel)}
            </label>
            <input
              type="url"
              value={brand.logoUrl || ''}
              onChange={(e) => updateSettings({ brand: { logoUrl: e.target.value } })}
              placeholder="https://..."
              className="atelier-input rounded-xl border border-stone-900/15 dark:border-stone-100/15 bg-[#faf7f2] dark:bg-stone-950 px-3.5 py-2 text-sm"
            />
          </div>
          {uploadError && <p className="text-xs text-red-600">{uploadError}</p>}
        </div>
      </section>

      {/* Hero Editorial Copy */}
      <section className="rounded-2xl border border-stone-900/10 dark:border-stone-100/10 bg-white dark:bg-stone-900/60 p-6 space-y-4">
        <h3 className="font-display text-lg font-semibold">{t(UI_STRINGS.admin.brandTab.heroHeading)}</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {[
            ['badge', 'Badge'],
            ['headlineLine1', 'Headline Line 1'],
            ['headlineLine2', 'Headline Line 2'],
          ].map(([field, label]) => (
            <div key={field} className="sm:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-3">
              <input
                type="text"
                aria-label={`${label} (EN)`}
                placeholder={`${label} (EN)`}
                value={heroOverrides?.[field]?.en || ''}
                onChange={(e) => updateSettings({ heroOverrides: { [field]: { en: e.target.value } } })}
                className="atelier-input rounded-xl border border-stone-900/15 dark:border-stone-100/15 bg-[#faf7f2] dark:bg-stone-950 px-3.5 py-2 text-sm"
              />
              <input
                type="text"
                aria-label={`${label} (HI)`}
                placeholder={`${label} (HI)`}
                value={heroOverrides?.[field]?.hi || ''}
                onChange={(e) => updateSettings({ heroOverrides: { [field]: { hi: e.target.value } } })}
                className="atelier-input rounded-xl border border-stone-900/15 dark:border-stone-100/15 bg-[#faf7f2] dark:bg-stone-950 px-3.5 py-2 text-sm"
              />
            </div>
          ))}
          <textarea
            rows={3}
            aria-label="Hero Subtitle (EN)"
            placeholder="Hero Subtitle (EN)"
            value={heroOverrides?.subtitle?.en || ''}
            onChange={(e) => updateSettings({ heroOverrides: { subtitle: { en: e.target.value } } })}
            className="atelier-input rounded-xl border border-stone-900/15 dark:border-stone-100/15 bg-[#faf7f2] dark:bg-stone-950 px-3.5 py-2 text-sm"
          />
          <textarea
            rows={3}
            aria-label="Hero Subtitle (HI)"
            placeholder="Hero Subtitle (HI)"
            value={heroOverrides?.subtitle?.hi || ''}
            onChange={(e) => updateSettings({ heroOverrides: { subtitle: { hi: e.target.value } } })}
            className="atelier-input rounded-xl border border-stone-900/15 dark:border-stone-100/15 bg-[#faf7f2] dark:bg-stone-950 px-3.5 py-2 text-sm"
          />
        </div>
      </section>

      {/* About Atelier Copy */}
      <section className="rounded-2xl border border-stone-900/10 dark:border-stone-100/10 bg-white dark:bg-stone-900/60 p-6 space-y-4">
        <h3 className="font-display text-lg font-semibold">{t(UI_STRINGS.admin.brandTab.aboutHeading)}</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {['title', 'lead', 'body', 'mission', 'vision'].map((field) => (
            <div key={field} className="sm:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-3">
              <textarea
                rows={2}
                aria-label={`About ${field} (EN)`}
                placeholder={`About ${field} (EN)`}
                value={aboutOverrides?.[field]?.en || ''}
                onChange={(e) => updateSettings({ aboutOverrides: { [field]: { en: e.target.value } } })}
                className="atelier-input rounded-xl border border-stone-900/15 dark:border-stone-100/15 bg-[#faf7f2] dark:bg-stone-950 px-3.5 py-2 text-sm"
              />
              <textarea
                rows={2}
                aria-label={`About ${field} (HI)`}
                placeholder={`About ${field} (HI)`}
                value={aboutOverrides?.[field]?.hi || ''}
                onChange={(e) => updateSettings({ aboutOverrides: { [field]: { hi: e.target.value } } })}
                className="atelier-input rounded-xl border border-stone-900/15 dark:border-stone-100/15 bg-[#faf7f2] dark:bg-stone-950 px-3.5 py-2 text-sm"
              />
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export function AdminThemeTab() {
  const { settings, updateSettings } = useSiteSettings();
  const { t } = useLanguage();
  const { theme } = settings;

  return (
    <div className="space-y-6">
      <section className="rounded-2xl border border-stone-900/10 dark:border-stone-100/10 bg-white dark:bg-stone-900/60 p-6 space-y-5">
        <h2 className="font-display text-xl font-semibold">{t(UI_STRINGS.admin.themeTab.presetsTitle)}</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {THEME_PRESETS.map((preset) => {
            const active = theme.presetId === preset.id;
            return (
              <button
                key={preset.id}
                type="button"
                onClick={() =>
                  updateSettings({
                    theme: {
                      presetId: preset.id,
                      primaryColor: preset.primary,
                      secondaryColor: preset.secondary,
                    },
                  })
                }
                className={`flex items-center justify-between gap-3 rounded-2xl border p-4 text-left transition-all ${
                  active
                    ? 'border-amber-700 bg-amber-500/10 shadow-sm'
                    : 'border-stone-900/12 dark:border-stone-100/12 hover:border-amber-700/40'
                }`}
              >
                <div>
                  <p className="font-display text-base font-semibold">{t(preset.name)}</p>
                  <p className="text-xs text-stone-500 dark:text-stone-400">
                    {preset.primary} • {preset.secondary}
                  </p>
                </div>
                <span className="flex items-center gap-1.5 shrink-0">
                  <span className="h-6 w-6 rounded-full border border-white/40" style={{ backgroundColor: preset.primary }} />
                  <span className="h-6 w-6 rounded-full border border-white/40" style={{ backgroundColor: preset.secondary }} />
                </span>
              </button>
            );
          })}
        </div>
      </section>

      <section className="rounded-2xl border border-stone-900/10 dark:border-stone-100/10 bg-white dark:bg-stone-900/60 p-6 space-y-5">
        <h3 className="font-display text-lg font-semibold">{t(UI_STRINGS.admin.themeTab.customTitle)}</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <label className="flex items-center justify-between gap-4 rounded-2xl border border-stone-900/10 dark:border-stone-100/10 p-4">
            <span className="text-sm font-medium">{t(UI_STRINGS.admin.themeTab.primaryLabel)}</span>
            <input
              type="color"
              value={theme.primaryColor}
              onChange={(e) =>
                updateSettings({ theme: { presetId: 'custom', primaryColor: e.target.value } })
              }
              className="h-10 w-16 rounded-lg border-0 cursor-pointer bg-transparent"
            />
          </label>
          <label className="flex items-center justify-between gap-4 rounded-2xl border border-stone-900/10 dark:border-stone-100/10 p-4">
            <span className="text-sm font-medium">{t(UI_STRINGS.admin.themeTab.secondaryLabel)}</span>
            <input
              type="color"
              value={theme.secondaryColor}
              onChange={(e) =>
                updateSettings({ theme: { presetId: 'custom', secondaryColor: e.target.value } })
              }
              className="h-10 w-16 rounded-lg border-0 cursor-pointer bg-transparent"
            />
          </label>
        </div>
        <p className="text-xs text-stone-500 dark:text-stone-400">{t(UI_STRINGS.admin.themeTab.previewNote)}</p>
      </section>
    </div>
  );
}

export function AdminPhotosTab() {
  const { settings, updateSettings } = useSiteSettings();
  const { t } = useLanguage();
  const [error, setError] = useState('');

  const photoSlots = [
    {
      section: 'heroOverrides',
      field: 'heroImage',
      fallbackKey: 'hero-main',
      label: t(UI_STRINGS.admin.photosTab.heroMain),
      value: settings.heroOverrides?.heroImage || '',
    },
    {
      section: 'heroOverrides',
      field: 'heroDetailImage',
      fallbackKey: 'hero-detail',
      label: t(UI_STRINGS.admin.photosTab.heroDetail),
      value: settings.heroOverrides?.heroDetailImage || '',
    },
    {
      section: 'aboutOverrides',
      field: 'aboutImage',
      fallbackKey: 'about-atelier',
      label: t(UI_STRINGS.admin.photosTab.aboutPhoto),
      value: settings.aboutOverrides?.aboutImage || '',
    },
  ];

  const handleUpload = (section, field) => async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      setError('');
      const dataUrl = await uploadBoutiqueImage(file, 'editorial', { maxWidth: 1200, maxHeight: 1400, quality: 0.84 });
      updateSettings({ [section]: { [field]: dataUrl } });
    } catch (err) {
      setError(err.message || 'Could not process image');
    }
  };

  return (
    <div className="space-y-6">
      {error && <p className="text-xs text-red-600">{error}</p>}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {photoSlots.map((slot) => (
          <div
            key={slot.field}
            className="rounded-2xl border border-stone-900/10 dark:border-stone-100/10 bg-white dark:bg-stone-900/60 p-5 space-y-4"
          >
            <h3 className="font-display text-lg font-semibold">{slot.label}</h3>
            <div className="aspect-[3/4] rounded-xl overflow-hidden bg-stone-900">
              <img
                src={resolveImage(slot.value, slot.fallbackKey)}
                alt={slot.label}
                className="h-full w-full object-cover"
              />
            </div>

            <div className="flex flex-wrap gap-2">
              <label className="inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-semibold text-white brand-gradient-bg cursor-pointer">
                <Upload className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{t(UI_STRINGS.admin.photosTab.uploadBtn)}</span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleUpload(slot.section, slot.field)}
                  className="visually-hidden"
                />
              </label>

              {slot.value && (
                <button
                  type="button"
                  onClick={() => updateSettings({ [slot.section]: { [slot.field]: '' } })}
                  className="inline-flex items-center gap-1 rounded-full border border-stone-900/15 dark:border-stone-100/15 px-3 py-2 text-xs font-semibold"
                >
                  <RotateCcw className="h-3 w-3" aria-hidden="true" />
                  <span>{t(UI_STRINGS.admin.photosTab.resetPhoto)}</span>
                </button>
              )}
            </div>

            <input
              type="url"
              value={slot.value}
              onChange={(e) => updateSettings({ [slot.section]: { [slot.field]: e.target.value } })}
              placeholder={t(UI_STRINGS.admin.photosTab.urlPlaceholder)}
              className="atelier-input w-full rounded-xl border border-stone-900/15 dark:border-stone-100/15 bg-[#faf7f2] dark:bg-stone-950 px-3 py-2 text-xs"
            />
          </div>
        ))}
      </div>
    </div>
  );
}
