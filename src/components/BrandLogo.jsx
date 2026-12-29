import { useLanguage } from '../context/useLanguage';
import { useSiteSettings } from '../context/useSiteSettings';

export function BrandLogo({ compact = false, showSubtag = true }) {
  const { settings } = useSiteSettings();
  const { t } = useLanguage();
  const { name, suffix, subtag, logoUrl } = settings.brand;

  return (
    <div className="inline-flex items-center gap-3 select-none">
      {logoUrl ? (
        <img
          src={logoUrl}
          alt={`${name} ${suffix}`}
          className={`${compact ? 'h-9 w-9' : 'h-11 w-11'} rounded-xl object-cover border border-stone-300/60 dark:border-stone-700/60 shadow-sm`}
        />
      ) : (
        <span
          className={`${
            compact ? 'h-9 w-9' : 'h-11 w-11'
          } relative inline-flex shrink-0 items-center justify-center rounded-xl border border-stone-900/15 dark:border-amber-100/15 bg-stone-900 dark:bg-stone-900 text-amber-50 shadow-sm overflow-hidden`}
          aria-hidden="true"
        >
          <span
            className="absolute inset-0 opacity-25 brand-gradient-bg"
            aria-hidden="true"
          />
          <svg
            viewBox="0 0 40 40"
            className={compact ? 'h-6 w-6 relative z-10' : 'h-7 w-7 relative z-10'}
            fill="none"
          >
            <path
              d="M11 29V11L20 23L29 11V29"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M20 6L21.8 9.2L25 11L21.8 12.8L20 16L18.2 12.8L15 11L18.2 9.2L20 6Z"
              fill="var(--brand-primary)"
            />
            <circle cx="20" cy="32.5" r="1.5" fill="var(--brand-secondary)" />
          </svg>
        </span>
      )}

      <div className="flex flex-col leading-none">
        <div className="flex items-baseline gap-1.5">
          <span className="font-display text-lg sm:text-xl font-semibold tracking-tight text-stone-900 dark:text-stone-100">
            {name}
          </span>
          {suffix && (
            <span className="font-editorial italic text-base sm:text-lg font-medium brand-primary-text">
              {suffix}
            </span>
          )}
        </div>
        {showSubtag && subtag && (
          <span className="mt-0.5 text-[10px] sm:text-[11px] uppercase tracking-[0.2em] text-stone-600 dark:text-stone-400 font-medium">
            {t(subtag)}
          </span>
        )}
      </div>
    </div>
  );
}
