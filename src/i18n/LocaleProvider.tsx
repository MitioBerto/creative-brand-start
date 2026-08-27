import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { defaultLocale, type Locale } from "@/config/brand";
import { translations, type Dictionary } from "./translations";

const STORAGE_KEY = "brandlaunch.locale";

type Ctx = { locale: Locale; setLocale: (l: Locale) => void; t: Dictionary };

const LocaleContext = createContext<Ctx>({
  locale: defaultLocale,
  setLocale: () => {},
  t: translations[defaultLocale],
});

export function LocaleProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>(defaultLocale);

  useEffect(() => {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (stored === "es" || stored === "en") setLocaleState(stored);
  }, []);

  const setLocale = (l: Locale) => {
    setLocaleState(l);
    window.localStorage.setItem(STORAGE_KEY, l);
    document.documentElement.lang = l;
  };

  return (
    <LocaleContext.Provider value={{ locale, setLocale, t: translations[locale] }}>
      {children}
    </LocaleContext.Provider>
  );
}

export const useLocale = () => useContext(LocaleContext);
