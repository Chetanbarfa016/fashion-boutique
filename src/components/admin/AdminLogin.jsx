import { ArrowLeft, Eye, EyeOff, Lock, Moon, Sun } from 'lucide-react';
import { useState } from 'react';
import { useLanguage } from '../../context/useLanguage';
import { useTheme } from '../../context/useTheme';
import { UI_STRINGS } from '../../i18n/translations';
import { supabase } from '../../lib/supabaseClient';
import { BrandLogo } from '../BrandLogo';

export function AdminLogin({ onSuccess, onBackToStore }) {
  const { lang, setLang, t } = useLanguage();
  const { isDark, toggleTheme } = useTheme();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!supabase) {
      setError('Supabase client is not configured.');
      return;
    }

    setError('');
    setSubmitting(true);
    try {
      const { data, error: authError } = await supabase.auth.signInWithPassword({
        email: email.trim(),
        password,
      });

      if (authError || !data?.session) {
        setError(authError?.message || t(UI_STRINGS.admin.invalidCreds));
        setSubmitting(false);
        return;
      }

      setSubmitting(false);
      onSuccess?.(data.session);
    } catch (err) {
      setError(err?.message || t(UI_STRINGS.admin.invalidCreds));
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col justify-between atelier-weave-bg px-4 py-8">
      <div className="mx-auto w-full max-w-md flex items-center justify-between">
        <button
          type="button"
          onClick={onBackToStore}
          className="inline-flex items-center gap-2 rounded-full border border-stone-900/15 dark:border-stone-100/15 bg-white/80 dark:bg-stone-900/80 px-4 py-2 text-xs font-semibold text-stone-800 dark:text-stone-200 hover:border-amber-700/50 transition-colors"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{t(UI_STRINGS.admin.backToStore)}</span>
        </button>

        <div className="flex items-center gap-2">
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
            className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-stone-900/15 dark:border-stone-100/15 bg-white/80 dark:bg-stone-900/80 text-stone-800 dark:text-amber-300"
          >
            {isDark ? <Sun className="h-4 w-4" aria-hidden="true" /> : <Moon className="h-4 w-4" aria-hidden="true" />}
          </button>
        </div>
      </div>

      <main className="mx-auto w-full max-w-md my-auto py-10">
        <div className="rounded-[28px] border border-stone-900/12 dark:border-stone-100/12 bg-white dark:bg-[#151210] p-8 sm:p-10 editorial-frame-shadow">
          <div className="flex justify-center mb-6">
            <BrandLogo />
          </div>

          <div className="text-center">
            <p className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.22em] brand-primary-text">
              <Lock className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{t(UI_STRINGS.admin.loginEyebrow)}</span>
            </p>
            <h1 className="mt-2 font-display text-2xl sm:text-3xl font-semibold text-stone-950 dark:text-stone-50">
              {t(UI_STRINGS.admin.loginTitle)}
            </h1>
            <p className="mt-2 text-xs sm:text-sm text-stone-600 dark:text-stone-400">
              {t(UI_STRINGS.admin.loginSubtitle)}
            </p>
          </div>

          {error && (
            <div
              role="alert"
              className="mt-5 rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-xs sm:text-sm font-medium text-red-700 dark:text-red-300"
            >
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="admin-email"
                className="text-xs font-semibold uppercase tracking-[0.14em] text-stone-700 dark:text-stone-300"
              >
                {t(UI_STRINGS.admin.adminIdLabel)}
              </label>
              <input
                id="admin-email"
                name="email"
                type="email"
                required
                autoComplete="email"
                autoCorrect="off"
                autoCapitalize="none"
                spellCheck={false}
                placeholder={t(UI_STRINGS.admin.adminEmailPlaceholder)}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="atelier-input rounded-xl border border-stone-900/15 dark:border-stone-100/15 bg-[#faf7f2] dark:bg-stone-900/80 px-4 py-2.5 text-sm text-stone-900 dark:text-stone-100"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="admin-password"
                className="text-xs font-semibold uppercase tracking-[0.14em] text-stone-700 dark:text-stone-300"
              >
                {t(UI_STRINGS.admin.passwordLabel)}
              </label>
              <div className="relative flex items-center">
                <input
                  id="admin-password"
                  name="password"
                  type={showPassword ? 'text' : 'password'}
                  required
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="atelier-input w-full rounded-xl border border-stone-900/15 dark:border-stone-100/15 bg-[#faf7f2] dark:bg-stone-900/80 pl-4 pr-11 py-2.5 text-sm text-stone-900 dark:text-stone-100"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((s) => !s)}
                  aria-pressed={showPassword}
                  aria-label={showPassword ? t(UI_STRINGS.admin.hidePassword) : t(UI_STRINGS.admin.showPassword)}
                  className="absolute right-3 inline-flex h-8 w-8 items-center justify-center rounded-lg text-stone-500 hover:text-stone-900 dark:hover:text-white"
                >
                  {showPassword ? <EyeOff className="h-4 w-4" aria-hidden="true" /> : <Eye className="h-4 w-4" aria-hidden="true" />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full mt-2 rounded-full py-3.5 text-sm font-semibold text-white brand-gradient-bg shadow-md hover:shadow-lg transition-all disabled:opacity-60"
            >
              {submitting ? t(UI_STRINGS.admin.signingInBtn) : t(UI_STRINGS.admin.signInBtn)}
            </button>
          </form>
        </div>
      </main>

      <div className="text-center text-xs text-stone-500 dark:text-stone-500">
        Noor &amp; Loom Atelier • Cloud Sync
      </div>
    </div>
  );
}
