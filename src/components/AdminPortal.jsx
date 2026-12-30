import { AnimatePresence, motion } from 'framer-motion';
import {
  AlertCircle,
  ArrowLeft,
  Camera,
  CheckCircle2,
  Inbox,
  LogOut,
  Moon,
  Palette,
  Phone,
  Save,
  Shirt,
  Sparkles,
  Star,
  Store,
  Sun,
} from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { useLanguage } from '../context/useLanguage';
import { useSiteSettings } from '../context/useSiteSettings';
import { useTheme } from '../context/useTheme';
import { UI_STRINGS } from '../i18n/translations';
import { supabase } from '../lib/supabaseClient';
import { BrandLogo } from './BrandLogo';
import { AdminBrandTab, AdminPhotosTab, AdminThemeTab } from './admin/AdminBrandThemePhotosTabs';
import { AdminCatalogTab, AdminContactTab } from './admin/AdminContactCatalogTabs';
import { AdminEnquiriesTab } from './admin/AdminEnquiriesTab';
import { AdminLogin } from './admin/AdminLogin';
import { AdminCategoriesOffersTab, AdminReviewsBackupTab } from './admin/AdminOffersReviewsTabs';

export function AdminPortal({ onBackToStore }) {
  const {
    unreadEnquiryCount,
    hasUnsavedChanges,
    lastSavedAt,
    saveError,
    isCloudSyncing,
    saveAllChanges,
  } = useSiteSettings();
  const { lang, setLang, t } = useLanguage();
  const { isDark, toggleTheme } = useTheme();
  const [session, setSession] = useState(null);
  const [authLoading, setAuthLoading] = useState(Boolean(supabase));
  const [activeTab, setActiveTab] = useState('enquiries');
  const [toast, setToast] = useState(null);
  const tabRefs = useRef([]);

  useEffect(() => {
    if (!supabase) return undefined;

    let active = true;
    supabase.auth.getSession().then(({ data }) => {
      if (!active) return;
      setSession(data?.session || null);
      setAuthLoading(false);
    });

    const { data: sub } = supabase.auth.onAuthStateChange((_event, nextSession) => {
      setSession(nextSession || null);
      setAuthLoading(false);
    });

    return () => {
      active = false;
      sub?.subscription?.unsubscribe();
    };
  }, []);

  useEffect(() => {
    if (!toast) return undefined;
    const timer = window.setTimeout(() => setToast(null), 4200);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const handleSaveChanges = async () => {
    const res = await saveAllChanges();
    if (res.ok) {
      setToast({ type: 'success', text: t(UI_STRINGS.admin.savedSuccessToast) });
    } else {
      setToast({
        type: 'error',
        text: res.error
          ? `${t(UI_STRINGS.admin.savedErrorToast)} (${res.error})`
          : t(UI_STRINGS.admin.savedErrorToast),
      });
    }
  };

  const handleLogout = async () => {
    if (supabase) {
      await supabase.auth.signOut();
    }
    setSession(null);
  };

  if (authLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#faf7f2] dark:bg-[#0b0908] text-sm text-stone-500">
        Loading Atelier Console…
      </div>
    );
  }

  if (!session) {
    return (
      <AdminLogin
        onSuccess={(nextSession) => setSession(nextSession)}
        onBackToStore={onBackToStore}
      />
    );
  }

  const tabs = [
    { id: 'enquiries', label: t(UI_STRINGS.admin.tabs.enquiries), icon: Inbox, badge: unreadEnquiryCount },
    { id: 'brand', label: t(UI_STRINGS.admin.tabs.brand), icon: Store },
    { id: 'theme', label: t(UI_STRINGS.admin.tabs.theme), icon: Palette },
    { id: 'photos', label: t(UI_STRINGS.admin.tabs.photos), icon: Camera },
    { id: 'contact', label: t(UI_STRINGS.admin.tabs.contact), icon: Phone },
    { id: 'catalog', label: t(UI_STRINGS.admin.tabs.catalog), icon: Shirt },
    { id: 'categoriesOffers', label: t(UI_STRINGS.admin.tabs.categoriesOffers), icon: Sparkles },
    { id: 'reviewsBackup', label: t(UI_STRINGS.admin.tabs.reviewsBackup), icon: Star },
  ];

  const handleTabClick = (tabId, idx) => {
    setActiveTab(tabId);
    tabRefs.current[idx]?.scrollIntoView?.({ block: 'nearest', inline: 'nearest', behavior: 'smooth' });
  };

  const handleTabKeyDown = (e, idx) => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft' && e.key !== 'Home' && e.key !== 'End') return;
    e.preventDefault();
    let nextIdx = idx;
    if (e.key === 'ArrowRight') nextIdx = (idx + 1) % tabs.length;
    else if (e.key === 'ArrowLeft') nextIdx = (idx - 1 + tabs.length) % tabs.length;
    else if (e.key === 'Home') nextIdx = 0;
    else if (e.key === 'End') nextIdx = tabs.length - 1;

    setActiveTab(tabs[nextIdx].id);
    tabRefs.current[nextIdx]?.focus();
    tabRefs.current[nextIdx]?.scrollIntoView?.({ block: 'nearest', inline: 'nearest', behavior: 'smooth' });
  };

  const savedTimeText = lastSavedAt
    ? t(UI_STRINGS.admin.savedAtLabel).replace(
        '{time}',
        lastSavedAt.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      )
    : t(UI_STRINGS.admin.savedNotice);

  return (
    <div className="min-h-screen bg-[#faf7f2] dark:bg-[#0b0908] text-stone-900 dark:text-stone-100 pb-20">
      {/* Top Admin Header */}
      <header className="sticky top-0 z-30 glass-panel border-b border-stone-900/10 dark:border-stone-100/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-3.5 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <BrandLogo compact showSubtag={false} />
            {saveError ? (
              <div className="hidden md:flex items-center gap-1.5 rounded-full bg-red-500/12 px-3 py-1 text-xs font-medium text-red-700 dark:text-red-300">
                <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span className="max-w-xs truncate">{saveError}</span>
              </div>
            ) : hasUnsavedChanges ? (
              <div className="hidden md:flex items-center gap-1.5 rounded-full bg-amber-500/15 px-3 py-1 text-xs font-semibold text-amber-800 dark:text-amber-300">
                <span className="h-2 w-2 rounded-full bg-amber-500 animate-pulse" aria-hidden="true" />
                <span>{t(UI_STRINGS.admin.unsavedNotice)}</span>
              </div>
            ) : (
              <div className="hidden md:flex items-center gap-1.5 rounded-full bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-700 dark:text-emerald-300">
                <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{savedTimeText}</span>
              </div>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2 sm:gap-3">
            {/* Prominent Save & Publish Button */}
            <button
              type="button"
              disabled={isCloudSyncing}
              onClick={handleSaveChanges}
              className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold text-white shadow-sm hover:shadow-md transition-all disabled:opacity-60 ${
                hasUnsavedChanges
                  ? 'brand-gradient-bg ring-2 ring-amber-400/50'
                  : 'brand-gradient-bg opacity-95 hover:opacity-100'
              }`}
            >
              <Save className="h-3.5 w-3.5" aria-hidden="true" />
              <span>
                {isCloudSyncing
                  ? t(UI_STRINGS.admin.savingChangesBtn)
                  : t(UI_STRINGS.admin.saveChangesBtn)}
              </span>
            </button>

            {/* Language Toggle */}
            <div className="inline-flex rounded-full border border-stone-900/15 dark:border-stone-100/15 bg-white/80 dark:bg-stone-900/80 p-0.5">
              <button
                type="button"
                onClick={() => setLang('en')}
                className={`px-2.5 py-1 text-xs font-semibold rounded-full ${
                  lang === 'en' ? 'bg-stone-900 text-amber-50 dark:bg-amber-500 dark:text-stone-950' : 'text-stone-600 dark:text-stone-300'
                }`}
              >
                EN
              </button>
              <button
                type="button"
                onClick={() => setLang('hi')}
                className={`px-2.5 py-1 text-xs font-semibold rounded-full ${
                  lang === 'hi' ? 'bg-stone-900 text-amber-50 dark:bg-amber-500 dark:text-stone-950' : 'text-stone-600 dark:text-stone-300'
                }`}
              >
                हिन्दी
              </button>
            </div>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label={isDark ? t(UI_STRINGS.nav.switchToLight) : t(UI_STRINGS.nav.switchToDark)}
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-stone-900/15 dark:border-stone-100/15 bg-white/80 dark:bg-stone-900/80"
            >
              {isDark ? <Sun className="h-4 w-4 text-amber-300" aria-hidden="true" /> : <Moon className="h-4 w-4" aria-hidden="true" />}
            </button>

            <button
              type="button"
              onClick={onBackToStore}
              className="inline-flex items-center gap-1.5 rounded-full border border-stone-900/15 dark:border-stone-100/15 bg-white/80 dark:bg-stone-900/80 px-4 py-2 text-xs font-semibold hover:border-amber-700/50"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{t(UI_STRINGS.admin.backToStore)}</span>
            </button>

            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 rounded-full bg-stone-900 dark:bg-stone-800 text-white px-4 py-2 text-xs font-semibold hover:bg-stone-800"
            >
              <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{t(UI_STRINGS.admin.logoutBtn)}</span>
            </button>
          </div>
        </div>

        {/* Single-Row Horizontally Scrollable Accessible Tablist with Solid Underline */}
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 border-t border-stone-900/8 dark:border-stone-100/8">
          <div
            role="tablist"
            aria-label={t(UI_STRINGS.admin.dashboardTitle)}
            className="admin-tablist flex flex-nowrap overflow-x-auto gap-1"
          >
            {tabs.map((tab, idx) => {
              const Icon = tab.icon;
              const selected = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  ref={(el) => {
                    tabRefs.current[idx] = el;
                  }}
                  id={`admin-tab-${tab.id}`}
                  role="tab"
                  type="button"
                  aria-selected={selected}
                  tabIndex={selected ? 0 : -1}
                  onClick={() => handleTabClick(tab.id, idx)}
                  onKeyDown={(e) => handleTabKeyDown(e, idx)}
                  className={`relative shrink-0 inline-flex items-center gap-2 px-4 py-3.5 text-xs sm:text-sm font-semibold whitespace-nowrap transition-colors border-b-[3px] ${
                    selected
                      ? 'brand-primary-text border-[var(--brand-primary)]'
                      : 'border-transparent text-stone-600 dark:text-stone-400 hover:text-stone-950 dark:hover:text-stone-100'
                  }`}
                >
                  <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{tab.label}</span>
                  {typeof tab.badge === 'number' && tab.badge > 0 && (
                    <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full px-1.5 text-[10px] font-bold text-white brand-gradient-bg">
                      {tab.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </header>

      {/* Active Tab Panel */}
      <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
        <div role="tabpanel" aria-labelledby="admin-tab-enquiries" hidden={activeTab !== 'enquiries'}>
          {activeTab === 'enquiries' && <AdminEnquiriesTab />}
        </div>
        <div role="tabpanel" aria-labelledby="admin-tab-brand" hidden={activeTab !== 'brand'}>
          {activeTab === 'brand' && <AdminBrandTab />}
        </div>
        <div role="tabpanel" aria-labelledby="admin-tab-theme" hidden={activeTab !== 'theme'}>
          {activeTab === 'theme' && <AdminThemeTab />}
        </div>
        <div role="tabpanel" aria-labelledby="admin-tab-photos" hidden={activeTab !== 'photos'}>
          {activeTab === 'photos' && <AdminPhotosTab />}
        </div>
        <div role="tabpanel" aria-labelledby="admin-tab-contact" hidden={activeTab !== 'contact'}>
          {activeTab === 'contact' && <AdminContactTab />}
        </div>
        <div role="tabpanel" aria-labelledby="admin-tab-catalog" hidden={activeTab !== 'catalog'}>
          {activeTab === 'catalog' && <AdminCatalogTab />}
        </div>
        <div role="tabpanel" aria-labelledby="admin-tab-categoriesOffers" hidden={activeTab !== 'categoriesOffers'}>
          {activeTab === 'categoriesOffers' && <AdminCategoriesOffersTab />}
        </div>
        <div role="tabpanel" aria-labelledby="admin-tab-reviewsBackup" hidden={activeTab !== 'reviewsBackup'}>
          {activeTab === 'reviewsBackup' && <AdminReviewsBackupTab />}
        </div>

        {/* Bottom Save Action Bar on every editable tab */}
        {activeTab !== 'enquiries' && (
          <div className="mt-8 rounded-2xl border border-stone-900/12 dark:border-stone-100/12 bg-white dark:bg-stone-900/80 p-4 sm:p-5 flex flex-wrap items-center justify-between gap-4 editorial-frame-shadow">
            <div className="flex items-center gap-2.5 text-xs sm:text-sm">
              {hasUnsavedChanges ? (
                <>
                  <span className="h-2.5 w-2.5 rounded-full bg-amber-500 animate-pulse" aria-hidden="true" />
                  <span className="font-semibold text-amber-800 dark:text-amber-300">
                    {t(UI_STRINGS.admin.unsavedNotice)}
                  </span>
                </>
              ) : (
                <>
                  <CheckCircle2 className="h-4 w-4 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                  <span className="text-stone-600 dark:text-stone-300">{savedTimeText}</span>
                </>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={onBackToStore}
                className="inline-flex items-center gap-1.5 rounded-full border border-stone-900/15 dark:border-stone-100/15 px-4 py-2.5 text-xs font-semibold hover:border-amber-700/50"
              >
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{t(UI_STRINGS.admin.backToStore)}</span>
              </button>
              <button
                type="button"
                disabled={isCloudSyncing}
                onClick={handleSaveChanges}
                className="inline-flex items-center gap-2 rounded-full px-6 py-2.5 text-xs sm:text-sm font-semibold text-white brand-gradient-bg shadow-md hover:shadow-lg transition-all disabled:opacity-60"
              >
                <Save className="h-4 w-4" aria-hidden="true" />
                <span>
                  {isCloudSyncing
                    ? t(UI_STRINGS.admin.savingChangesBtn)
                    : t(UI_STRINGS.admin.saveChangesBtn)}
                </span>
              </button>
            </div>
          </div>
        )}
      </main>

      {/* Save Confirmation Toast */}
      <AnimatePresence>
        {toast && (
          <motion.div
            role="status"
            aria-live="polite"
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.96 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className={`fixed bottom-5 right-5 z-50 flex items-center gap-2.5 rounded-2xl px-5 py-3.5 text-xs sm:text-sm font-semibold shadow-xl border ${
              toast.type === 'error'
                ? 'bg-red-950 text-red-100 border-red-700/60'
                : 'bg-stone-950 text-amber-50 border-amber-500/40'
            }`}
          >
            {toast.type === 'error' ? (
              <AlertCircle className="h-4 w-4 text-red-400 shrink-0" aria-hidden="true" />
            ) : (
              <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" aria-hidden="true" />
            )}
            <span>{toast.text}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
