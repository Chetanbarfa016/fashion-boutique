import { Pause, Play, Sparkles } from 'lucide-react';
import { useState } from 'react';
import { useLanguage } from '../context/useLanguage';
import { useSiteSettings } from '../context/useSiteSettings';
import { UI_STRINGS } from '../i18n/translations';

export function EditorialMarquee() {
  const { settings } = useSiteSettings();
  const { t } = useLanguage();
  const [paused, setPaused] = useState(false);

  const items = settings.marqueeItems || [];
  if (items.length === 0) return null;

  const renderSequence = (keyPrefix) =>
    items.map((item, idx) => (
      <span key={`${keyPrefix}-${idx}`} className="inline-flex items-center gap-4 px-5 whitespace-nowrap">
        <Sparkles className="h-3 w-3 shrink-0 text-amber-400" aria-hidden="true" />
        <span className="text-[11px] sm:text-xs font-medium uppercase tracking-[0.22em] text-stone-100">
          {t(item)}
        </span>
      </span>
    ));

  return (
    <div className="relative z-40 bg-stone-950 text-stone-100 border-b border-stone-800/80">
      <div className="marquee-wrapper flex items-center">
        <div className="flex-1 overflow-hidden py-2">
          <div className="marquee-track" data-paused={paused ? 'true' : 'false'}>
            <div className="flex items-center">{renderSequence('a')}</div>
            <div className="flex items-center" aria-hidden="true">
              {renderSequence('b')}
            </div>
          </div>
        </div>
        <button
          type="button"
          onClick={() => setPaused((p) => !p)}
          aria-label={paused ? t(UI_STRINGS.marquee.play) : t(UI_STRINGS.marquee.pause)}
          className="shrink-0 px-3 py-2 text-stone-300 hover:text-amber-300 focus-visible:outline-2 focus-visible:outline-amber-400 transition-colors border-l border-stone-800"
        >
          {paused ? <Play className="h-3.5 w-3.5" aria-hidden="true" /> : <Pause className="h-3.5 w-3.5" aria-hidden="true" />}
        </button>
      </div>
    </div>
  );
}
