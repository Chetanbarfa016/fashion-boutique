import { createContext, useContext } from 'react';

export const LanguageContext = createContext({
  lang: 'en',
  setLang: () => {},
  toggleLang: () => {},
  t: (obj) => obj,
  isHindi: false,
});

export function useLanguage() {
  return useContext(LanguageContext);
}
