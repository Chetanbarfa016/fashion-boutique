import { useEffect, useState } from 'react';
import { DEFAULT_CATEGORIES } from '../data/categories';
import { DEFAULT_CATALOG } from '../data/defaultCatalog';
import { DEFAULT_STORE_SETTINGS } from '../data/storeConfig';
import { DEFAULT_TESTIMONIALS } from '../data/testimonials';
import { SiteSettingsContext } from './useSiteSettings';
import { useLanguage } from './useLanguage';

const STORAGE_KEYS = {
  settings: 'noor_loom_settings_v1',
  catalog: 'noor_loom_catalog_v1',
  categories: 'noor_loom_categories_v1',
  testimonials: 'noor_loom_testimonials_v1',
  enquiries: 'noor_loom_enquiries_v1',
};

function readJson(key, fallback) {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw);
    return parsed ?? fallback;
  } catch {
    return fallback;
  }
}

function writeJson(key, value) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
    return { ok: true };
  } catch (err) {
    return { ok: false, error: err?.message || 'Storage quota exceeded' };
  }
}

function mergeDeep(base, override) {
  if (override === null || override === undefined) {
    return base;
  }
  if (typeof override !== 'object' || Array.isArray(override)) {
    return override;
  }
  const result = { ...base };
  for (const k of Object.keys(override)) {
    if (
      base &&
      typeof base[k] === 'object' &&
      base[k] !== null &&
      !Array.isArray(base[k]) &&
      typeof override[k] === 'object' &&
      override[k] !== null &&
      !Array.isArray(override[k])
    ) {
      result[k] = mergeDeep(base[k], override[k]);
    } else if (override[k] !== undefined) {
      result[k] = override[k];
    }
  }
  return result;
}

export function SiteSettingsProvider({ children }) {
  const { lang } = useLanguage();

  const [settings, setSettingsState] = useState(() =>
    mergeDeep(DEFAULT_STORE_SETTINGS, readJson(STORAGE_KEYS.settings, null)),
  );
  const [catalog, setCatalogState] = useState(() => {
    const saved = readJson(STORAGE_KEYS.catalog, null);
    return Array.isArray(saved) && saved.length > 0 ? saved : DEFAULT_CATALOG;
  });
  const [categories, setCategoriesState] = useState(() => {
    const saved = readJson(STORAGE_KEYS.categories, null);
    return Array.isArray(saved) && saved.length > 0 ? saved : DEFAULT_CATEGORIES;
  });
  const [testimonials, setTestimonialsState] = useState(() => {
    const saved = readJson(STORAGE_KEYS.testimonials, null);
    return Array.isArray(saved) && saved.length > 0 ? saved : DEFAULT_TESTIMONIALS;
  });
  const [enquiries, setEnquiriesState] = useState(() => {
    const saved = readJson(STORAGE_KEYS.enquiries, []);
    return Array.isArray(saved) ? saved : [];
  });
  const [hasUnsavedChanges, setHasUnsavedChanges] = useState(false);
  const [lastSavedAt, setLastSavedAt] = useState(null);
  const [saveError, setSaveError] = useState('');

  // Apply live CSS brand colors to :root
  useEffect(() => {
    if (typeof document === 'undefined') return;
    const root = document.documentElement;
    root.style.setProperty('--brand-primary', settings.theme?.primaryColor || '#b45309');
    root.style.setProperty('--brand-secondary', settings.theme?.secondaryColor || '#9f1239');
  }, [settings.theme?.primaryColor, settings.theme?.secondaryColor]);

  // Keep document.title synchronized with brand name + active language
  useEffect(() => {
    if (typeof document === 'undefined') return;
    const brandName = `${settings.brand?.name || 'Noor & Loom'}${settings.brand?.suffix ? ` ${settings.brand.suffix}` : ''}`;
    const line1 = settings.heroOverrides?.headlineLine1?.[lang] || '';
    const line2 = settings.heroOverrides?.headlineLine2?.[lang] || '';
    const subtag = settings.brand?.subtag?.[lang] || '';
    const tagline = [line1, line2].filter(Boolean).join(' ') || subtag;
    document.title = tagline ? `${brandName} — ${tagline}` : brandName;
  }, [settings.brand, settings.heroOverrides, lang]);

  const updateSettings = (updater) => {
    setSettingsState((prev) => {
      const next = typeof updater === 'function' ? updater(prev) : mergeDeep(prev, updater);
      const res = writeJson(STORAGE_KEYS.settings, next);
      if (!res.ok) setSaveError(res.error || 'Storage error');
      return next;
    });
    setHasUnsavedChanges(true);
  };

  const setCatalog = (updater) => {
    setCatalogState((prev) => {
      const next = typeof updater === 'function' ? updater(prev) : updater;
      const res = writeJson(STORAGE_KEYS.catalog, next);
      if (!res.ok) setSaveError(res.error || 'Storage error');
      return next;
    });
    setHasUnsavedChanges(true);
  };

  const setCategories = (updater) => {
    setCategoriesState((prev) => {
      const next = typeof updater === 'function' ? updater(prev) : updater;
      const res = writeJson(STORAGE_KEYS.categories, next);
      if (!res.ok) setSaveError(res.error || 'Storage error');
      return next;
    });
    setHasUnsavedChanges(true);
  };

  const setTestimonials = (updater) => {
    setTestimonialsState((prev) => {
      const next = typeof updater === 'function' ? updater(prev) : updater;
      const res = writeJson(STORAGE_KEYS.testimonials, next);
      if (!res.ok) setSaveError(res.error || 'Storage error');
      return next;
    });
    setHasUnsavedChanges(true);
  };

  const saveAllChanges = () => {
    const results = [
      writeJson(STORAGE_KEYS.settings, settings),
      writeJson(STORAGE_KEYS.catalog, catalog),
      writeJson(STORAGE_KEYS.categories, categories),
      writeJson(STORAGE_KEYS.testimonials, testimonials),
    ];
    const failed = results.find((r) => !r.ok);
    if (failed) {
      setSaveError(failed.error || 'Storage error');
      return { ok: false, error: failed.error };
    }
    setSaveError('');
    setHasUnsavedChanges(false);
    const now = new Date();
    setLastSavedAt(now);
    return { ok: true, savedAt: now };
  };

  const addEnquiry = (payload) => {
    const newItem = {
      id: `enq-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      name: payload.name || '',
      phone: payload.phone || '',
      email: payload.email || '',
      category: payload.category || '',
      message: payload.message || '',
      status: 'New',
      createdAt: new Date().toISOString(),
    };
    setEnquiriesState((prev) => {
      const next = [newItem, ...prev];
      writeJson(STORAGE_KEYS.enquiries, next);
      return next;
    });
    return newItem;
  };

  const updateEnquiryStatus = (id, status) => {
    setEnquiriesState((prev) => {
      const next = prev.map((item) => (item.id === id ? { ...item, status } : item));
      writeJson(STORAGE_KEYS.enquiries, next);
      return next;
    });
  };

  const deleteEnquiry = (id) => {
    setEnquiriesState((prev) => {
      const next = prev.filter((item) => item.id !== id);
      writeJson(STORAGE_KEYS.enquiries, next);
      return next;
    });
  };

  const clearEnquiries = () => {
    setEnquiriesState([]);
    writeJson(STORAGE_KEYS.enquiries, []);
  };

  const exportConfigJson = () => {
    const bundle = {
      version: 1,
      exportedAt: new Date().toISOString(),
      settings,
      catalog,
      categories,
      testimonials,
    };
    return JSON.stringify(bundle, null, 2);
  };

  const importConfigJson = (jsonText) => {
    const parsed = JSON.parse(jsonText);
    if (!parsed || typeof parsed !== 'object' || !parsed.settings) {
      throw new Error('Invalid configuration payload');
    }
    const mergedSettings = mergeDeep(DEFAULT_STORE_SETTINGS, parsed.settings);
    setSettingsState(mergedSettings);
    writeJson(STORAGE_KEYS.settings, mergedSettings);

    if (Array.isArray(parsed.catalog) && parsed.catalog.length > 0) {
      setCatalogState(parsed.catalog);
      writeJson(STORAGE_KEYS.catalog, parsed.catalog);
    }
    if (Array.isArray(parsed.categories) && parsed.categories.length > 0) {
      setCategoriesState(parsed.categories);
      writeJson(STORAGE_KEYS.categories, parsed.categories);
    }
    if (Array.isArray(parsed.testimonials) && parsed.testimonials.length > 0) {
      setTestimonialsState(parsed.testimonials);
      writeJson(STORAGE_KEYS.testimonials, parsed.testimonials);
    }
  };

  const resetAllToDefaults = () => {
    setSettingsState(DEFAULT_STORE_SETTINGS);
    setCatalogState(DEFAULT_CATALOG);
    setCategoriesState(DEFAULT_CATEGORIES);
    setTestimonialsState(DEFAULT_TESTIMONIALS);
    try {
      window.localStorage.removeItem(STORAGE_KEYS.settings);
      window.localStorage.removeItem(STORAGE_KEYS.catalog);
      window.localStorage.removeItem(STORAGE_KEYS.categories);
      window.localStorage.removeItem(STORAGE_KEYS.testimonials);
    } catch {
      // Ignore storage errors
    }
  };

  const unreadEnquiryCount = enquiries.filter((e) => e.status === 'New').length;

  return (
    <SiteSettingsContext.Provider
      value={{
        settings,
        updateSettings,
        catalog,
        setCatalog,
        categories,
        setCategories,
        testimonials,
        setTestimonials,
        enquiries,
        unreadEnquiryCount,
        addEnquiry,
        updateEnquiryStatus,
        deleteEnquiry,
        clearEnquiries,
        exportConfigJson,
        importConfigJson,
        resetAllToDefaults,
        hasUnsavedChanges,
        lastSavedAt,
        saveError,
        saveAllChanges,
      }}
    >
      {children}
    </SiteSettingsContext.Provider>
  );
}
