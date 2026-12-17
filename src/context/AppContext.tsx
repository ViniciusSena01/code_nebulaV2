import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import type { Locale, LocalizedText, Theme } from '../types/portfolio';

interface AppContextValue {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  toggleLocale: () => void;
  theme: Theme;
  toggleTheme: () => void;
  t: (text: LocalizedText) => string;
}

const AppContext = createContext<AppContextValue | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const [locale, setLocale] = useState<Locale>(() => {
    const saved = localStorage.getItem('vs-locale');
    return saved === 'en' ? 'en' : 'pt';
  });

  const [theme, setTheme] = useState<Theme>(() => {
    const saved = localStorage.getItem('vs-theme');
    return saved === 'light' ? 'light' : 'dark';
  });

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('vs-theme', theme);
  }, [theme]);

  useEffect(() => {
    document.documentElement.lang = locale === 'pt' ? 'pt-BR' : 'en';
    localStorage.setItem('vs-locale', locale);
  }, [locale]);

  const toggleLocale = () => setLocale((prev) => (prev === 'pt' ? 'en' : 'pt'));
  const toggleTheme = () => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  const t = (text: LocalizedText) => text[locale];

  return (
    <AppContext.Provider value={{ locale, setLocale, toggleLocale, theme, toggleTheme, t }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) {
    throw new Error('useApp must be used inside AppProvider');
  }
  return ctx;
}
