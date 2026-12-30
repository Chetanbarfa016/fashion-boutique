import { useCallback, useEffect, useState } from 'react';
import { DEFAULT_CATEGORIES } from '../data/categories';
import { DEFAULT_CATALOG } from '../data/defaultCatalog';
import { DEFAULT_STORE_SETTINGS } from '../data/storeConfig';
import { DEFAULT_TESTIMONIALS } from '../data/testimonials';
import { supabase } from '../lib/supabaseClient';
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

function categoryToRow(cat, idx) {
  return {
    id: cat.id,
    category_key: cat.categoryKey || cat.id,
    title: cat.title || { en: '', hi: '' },
    subtitle: cat.subtitle || { en: '', hi: '' },
    editorial_tag: cat.editorialTag || { en: '', hi: '' },
    image_key: cat.imageKey || 'hero-main',
    image_url: cat.imageUrl || '',
    sort_order: idx,
  };
}

function rowToCategory(row) {
  return {
    id: row.id,
    categoryKey: row.category_key,
    title: row.title || { en: '', hi: '' },
    subtitle: row.subtitle || { en: '', hi: '' },
    editorialTag: row.editorial_tag || { en: '', hi: '' },
    imageKey: row.image_key || 'hero-main',
    imageUrl: row.image_url || '',
  };
}

function catalogToRow(item, idx) {
  return {
    id: item.id,
    name: item.name || { en: '', hi: '' },
    category: item.category || '',
    badge: item.badge || { en: '', hi: '' },
    fabric_note: item.fabricNote || { en: '', hi: '' },
    fit_note: item.fitNote || { en: '', hi: '' },
    sizes: Array.isArray(item.sizes) ? item.sizes : [],
    price_optional: item.priceOptional || '',
    description: item.description || { en: '', hi: '' },
    whatsapp_message: item.whatsappMessage || { en: '', hi: '' },
    image_key: item.imageKey || 'hero-main',
    image_url: item.imageUrl || '',
    sort_order: idx,
  };
}

function rowToCatalog(row) {
  return {
    id: row.id,
    name: row.name || { en: '', hi: '' },
    category: row.category || '',
    badge: row.badge || { en: '', hi: '' },
    fabricNote: row.fabric_note || { en: '', hi: '' },
    fitNote: row.fit_note || { en: '', hi: '' },
    sizes: Array.isArray(row.sizes) ? row.sizes : [],
    priceOptional: row.price_optional || '',
    description: row.description || { en: '', hi: '' },
    whatsappMessage: row.whatsapp_message || { en: '', hi: '' },
    imageKey: row.image_key || 'hero-main',
    imageUrl: row.image_url || '',
  };
}

function testimonialToRow(rev, idx) {
  return {
    id: rev.id,
    name: rev.name || '',
    role: rev.role || { en: '', hi: '' },
    quote: rev.quote || { en: '', hi: '' },
    rating: Number(rev.rating) || 5,
    is_sample: Boolean(rev.isSample),
    sort_order: idx,
  };
}

function rowToTestimonial(row) {
  return {
    id: row.id,
    name: row.name || '',
    role: row.role || { en: '', hi: '' },
    quote: row.quote || { en: '', hi: '' },
    rating: Number(row.rating) || 5,
    isSample: Boolean(row.is_sample),
  };
}

function enquiryToRow(enq) {
  return {
    id: enq.id,
    name: enq.name || '',
    phone: enq.phone || '',
    email: enq.email || '',
    category: enq.category || '',
    message: enq.message || '',
    status: enq.status || 'New',
    created_at: enq.createdAt || new Date().toISOString(),
  };
}

function rowToEnquiry(row) {
  return {
    id: row.id,
    name: row.name || '',
    phone: row.phone || '',
    email: row.email || '',
    category: row.category || '',
    message: row.message || '',
    status: row.status || 'New',
    createdAt: row.created_at || new Date().toISOString(),
  };
}

async function syncTableRows(table, rows) {
  if (!supabase) return { ok: false, error: 'Supabase client not configured' };

  const { data: existing, error: fetchErr } = await supabase.from(table).select('id');
  if (fetchErr) return { ok: false, error: fetchErr.message };

  if (rows.length > 0) {
    const { error: upsertErr } = await supabase.from(table).upsert(rows, { onConflict: 'id' });
    if (upsertErr) return { ok: false, error: upsertErr.message };
  }

  const keepIds = new Set(rows.map((r) => r.id));
  const deleteIds = (existing || []).map((r) => r.id).filter((id) => !keepIds.has(id));
  if (deleteIds.length > 0) {
    const { error: delErr } = await supabase.from(table).delete().in('id', deleteIds);
    if (delErr) return { ok: false, error: delErr.message };
  }

  return { ok: true };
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
  const [isCloudSyncing, setIsCloudSyncing] = useState(false);

  const fetchPublicCloudData = useCallback(async () => {
    if (!supabase) return;
    try {
      const [settingsRes, categoriesRes, catalogRes, testimonialsRes] = await Promise.all([
        supabase.from('store_settings').select('data, updated_at').eq('id', 'default').maybeSingle(),
        supabase.from('categories').select('*').order('sort_order', { ascending: true }),
        supabase.from('catalog_items').select('*').order('sort_order', { ascending: true }),
        supabase.from('testimonials').select('*').order('sort_order', { ascending: true }),
      ]);

      if (!settingsRes.error && settingsRes.data?.data) {
        const merged = mergeDeep(DEFAULT_STORE_SETTINGS, settingsRes.data.data);
        setSettingsState(merged);
        writeJson(STORAGE_KEYS.settings, merged);
        if (settingsRes.data.updated_at) {
          setLastSavedAt(new Date(settingsRes.data.updated_at));
        }
      }

      if (!categoriesRes.error && Array.isArray(categoriesRes.data) && categoriesRes.data.length > 0) {
        const mapped = categoriesRes.data.map(rowToCategory);
        setCategoriesState(mapped);
        writeJson(STORAGE_KEYS.categories, mapped);
      }

      if (!catalogRes.error && Array.isArray(catalogRes.data) && catalogRes.data.length > 0) {
        const mapped = catalogRes.data.map(rowToCatalog);
        setCatalogState(mapped);
        writeJson(STORAGE_KEYS.catalog, mapped);
      }

      if (!testimonialsRes.error && Array.isArray(testimonialsRes.data) && testimonialsRes.data.length > 0) {
        const mapped = testimonialsRes.data.map(rowToTestimonial);
        setTestimonialsState(mapped);
        writeJson(STORAGE_KEYS.testimonials, mapped);
      }
    } catch {
      // Keep local cache gracefully if offline
    }
  }, []);

  const fetchAdminEnquiries = useCallback(async () => {
    if (!supabase) return;
    try {
      const { data: sessionData } = await supabase.auth.getSession();
      if (!sessionData?.session) return;

      const { data, error } = await supabase
        .from('enquiries')
        .select('*')
        .order('created_at', { ascending: false });

      if (!error && Array.isArray(data)) {
        const mapped = data.map(rowToEnquiry);
        setEnquiriesState(mapped);
        writeJson(STORAGE_KEYS.enquiries, mapped);
      }
    } catch {
      // Ignore network errors gracefully
    }
  }, []);

  // Load cloud storefront data + subscribe to realtime updates
  useEffect(() => {
    const initTimer = window.setTimeout(() => {
      fetchPublicCloudData();
      fetchAdminEnquiries();
    }, 0);

    if (!supabase) {
      return () => window.clearTimeout(initTimer);
    }

    const channel = supabase
      .channel('boutique-public-sync')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'store_settings' }, () => {
        fetchPublicCloudData();
      })
      .on('postgres_changes', { event: '*', schema: 'public', table: 'categories' }, () => {
        fetchPublicCloudData();
      })
      .on('postgres_changes', { event: '*', schema: 'public', table: 'catalog_items' }, () => {
        fetchPublicCloudData();
      })
      .on('postgres_changes', { event: '*', schema: 'public', table: 'testimonials' }, () => {
        fetchPublicCloudData();
      })
      .on('postgres_changes', { event: '*', schema: 'public', table: 'enquiries' }, () => {
        fetchAdminEnquiries();
      })
      .subscribe();

    const { data: authSub } = supabase.auth.onAuthStateChange((_event, session) => {
      if (session) {
        fetchAdminEnquiries();
      }
    });

    const handleVisibility = () => {
      if (document.visibilityState === 'visible') {
        fetchPublicCloudData();
        fetchAdminEnquiries();
      }
    };
    document.addEventListener('visibilitychange', handleVisibility);

    return () => {
      window.clearTimeout(initTimer);
      supabase.removeChannel(channel);
      authSub?.subscription?.unsubscribe();
      document.removeEventListener('visibilitychange', handleVisibility);
    };
  }, [fetchPublicCloudData, fetchAdminEnquiries]);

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
      writeJson(STORAGE_KEYS.settings, next);
      return next;
    });
    setHasUnsavedChanges(true);
  };

  const setCatalog = (updater) => {
    setCatalogState((prev) => {
      const next = typeof updater === 'function' ? updater(prev) : updater;
      writeJson(STORAGE_KEYS.catalog, next);
      return next;
    });
    setHasUnsavedChanges(true);
  };

  const setCategories = (updater) => {
    setCategoriesState((prev) => {
      const next = typeof updater === 'function' ? updater(prev) : updater;
      writeJson(STORAGE_KEYS.categories, next);
      return next;
    });
    setHasUnsavedChanges(true);
  };

  const setTestimonials = (updater) => {
    setTestimonialsState((prev) => {
      const next = typeof updater === 'function' ? updater(prev) : updater;
      writeJson(STORAGE_KEYS.testimonials, next);
      return next;
    });
    setHasUnsavedChanges(true);
  };

  const persistSnapshotToCloud = async (nextSettings, nextCategories, nextCatalog, nextTestimonials) => {
    if (!supabase) {
      return { ok: false, error: 'Supabase not configured' };
    }

    const { data: sessionData } = await supabase.auth.getSession();
    if (!sessionData?.session) {
      return { ok: false, error: 'Please sign in as Admin to publish changes to cloud.' };
    }

    const { error: settingsErr } = await supabase.from('store_settings').upsert(
      {
        id: 'default',
        data: nextSettings,
        updated_at: new Date().toISOString(),
      },
      { onConflict: 'id' },
    );
    if (settingsErr) return { ok: false, error: settingsErr.message };

    const catRes = await syncTableRows('categories', nextCategories.map(categoryToRow));
    if (!catRes.ok) return catRes;

    const catalogRes = await syncTableRows('catalog_items', nextCatalog.map(catalogToRow));
    if (!catalogRes.ok) return catalogRes;

    const revRes = await syncTableRows('testimonials', nextTestimonials.map(testimonialToRow));
    if (!revRes.ok) return revRes;

    return { ok: true };
  };

  const saveAllChanges = async () => {
    setIsCloudSyncing(true);
    writeJson(STORAGE_KEYS.settings, settings);
    writeJson(STORAGE_KEYS.catalog, catalog);
    writeJson(STORAGE_KEYS.categories, categories);
    writeJson(STORAGE_KEYS.testimonials, testimonials);

    try {
      const cloudRes = await persistSnapshotToCloud(settings, categories, catalog, testimonials);
      if (!cloudRes.ok) {
        setSaveError(cloudRes.error || 'Cloud sync failed');
        setIsCloudSyncing(false);
        return { ok: false, error: cloudRes.error };
      }
      setSaveError('');
      setHasUnsavedChanges(false);
      const now = new Date();
      setLastSavedAt(now);
      setIsCloudSyncing(false);
      return { ok: true, savedAt: now };
    } catch (err) {
      const msg = err?.message || 'Cloud sync failed';
      setSaveError(msg);
      setIsCloudSyncing(false);
      return { ok: false, error: msg };
    }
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

    if (supabase) {
      supabase
        .from('enquiries')
        .insert(enquiryToRow(newItem))
        .then(({ error }) => {
          if (error) {
            // Non-blocking fallback: local copy still retained
            console.warn('Supabase enquiry insert warning:', error.message);
          }
        });
    }

    return newItem;
  };

  const updateEnquiryStatus = async (id, status) => {
    setEnquiriesState((prev) => {
      const next = prev.map((item) => (item.id === id ? { ...item, status } : item));
      writeJson(STORAGE_KEYS.enquiries, next);
      return next;
    });
    if (supabase) {
      await supabase.from('enquiries').update({ status }).eq('id', id);
    }
  };

  const deleteEnquiry = async (id) => {
    setEnquiriesState((prev) => {
      const next = prev.filter((item) => item.id !== id);
      writeJson(STORAGE_KEYS.enquiries, next);
      return next;
    });
    if (supabase) {
      await supabase.from('enquiries').delete().eq('id', id);
    }
  };

  const clearEnquiries = async () => {
    setEnquiriesState([]);
    writeJson(STORAGE_KEYS.enquiries, []);
    if (supabase) {
      await supabase.from('enquiries').delete().neq('id', '');
    }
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
    const nextCatalog =
      Array.isArray(parsed.catalog) && parsed.catalog.length > 0 ? parsed.catalog : catalog;
    const nextCategories =
      Array.isArray(parsed.categories) && parsed.categories.length > 0 ? parsed.categories : categories;
    const nextTestimonials =
      Array.isArray(parsed.testimonials) && parsed.testimonials.length > 0
        ? parsed.testimonials
        : testimonials;

    setSettingsState(mergedSettings);
    setCatalogState(nextCatalog);
    setCategoriesState(nextCategories);
    setTestimonialsState(nextTestimonials);

    writeJson(STORAGE_KEYS.settings, mergedSettings);
    writeJson(STORAGE_KEYS.catalog, nextCatalog);
    writeJson(STORAGE_KEYS.categories, nextCategories);
    writeJson(STORAGE_KEYS.testimonials, nextTestimonials);
    setHasUnsavedChanges(true);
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
    setHasUnsavedChanges(true);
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
        isCloudSyncing,
        saveAllChanges,
        refreshFromCloud: fetchPublicCloudData,
      }}
    >
      {children}
    </SiteSettingsContext.Provider>
  );
}
