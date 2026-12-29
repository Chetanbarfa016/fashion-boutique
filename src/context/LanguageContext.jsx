import { useEffect, useState } from 'react';
import { LanguageContext } from './useLanguage';

const LANG_KEY = 'atelier-boutique-lang';

function getInitialLang() {
  try {
    const saved = window.localStorage.getItem(LANG_KEY);
    if (saved === 'en' || saved === 'hi') return saved;
  } catch {
    // Ignore storage errors
  }
  return 'en';
}

export function LanguageProvider({ children }) {
  const [lang, setLangState] = useState(() => getInitialLang());

  const setLang = (next) => {
    const normalized = next === 'hi' ? 'hi' : 'en';
    setLangState(normalized);
    try {
      window.localStorage.setItem(LANG_KEY, normalized);
    } catch {
      // Ignore storage errors
    }
  };

  const toggleLang = () => {
    setLang(lang === 'en' ? 'hi' : 'en');
  };

  useEffect(() => {
    if (typeof document !== 'undefined') {
      document.documentElement.lang = lang === 'hi' ? 'hi' : 'en';
    }
  }, [lang]);

  const t = (val) => {
    if (val == null) return '';
    if (typeof val === 'string' || typeof val === 'number') return String(val);
    if (typeof val === 'object') {
      return val[lang] ?? val.en ?? val.hi ?? '';
    }
    return '';
  };

  return (
    <LanguageContext.Provider
      value={{
        lang,
        setLang,
        toggleLang,
        t,
        isHindi: lang === 'hi',
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
}
