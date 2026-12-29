import { createContext, useContext } from 'react';

export const ThemeContext = createContext({
  theme: 'light',
  override: null,
  systemScheme: 'light',
  isDark: false,
  toggleTheme: () => {},
});

export function useTheme() {
  return useContext(ThemeContext);
}
