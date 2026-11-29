"use client";

import { MotionConfig } from "motion/react";
import { createContext, useContext, useEffect, useState } from "react";
import { SmoothScrollProvider } from "@/components/providers/smooth-scroll";
import { getDictionary, type Locale, type SiteDictionary } from "@/lib/i18n";

const LOCALE_STORAGE_KEY = "dolphin-web-locale";

interface LocaleContextValue {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  dict: SiteDictionary;
}

const LocaleContext = createContext<LocaleContextValue | null>(null);

export function AppProviders({ children }: { children: React.ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>("en");

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(LOCALE_STORAGE_KEY);
      if (saved === "en" || saved === "id") {
        setLocaleState(saved);
        document.documentElement.lang = saved;
      } else {
        document.documentElement.lang = "en";
      }
    } catch {
      document.documentElement.lang = "en";
    }
  }, []);

  const setLocale = (nextLocale: Locale) => {
    setLocaleState(nextLocale);
    document.documentElement.lang = nextLocale;
    try {
      window.localStorage.setItem(LOCALE_STORAGE_KEY, nextLocale);
    } catch {
      // Ignore storage errors in restricted browsing contexts.
    }
  };

  const dict = getDictionary(locale);

  return (
    <MotionConfig reducedMotion="user">
      <SmoothScrollProvider>
        <LocaleContext.Provider value={{ locale, setLocale, dict }}>
          {children}
        </LocaleContext.Provider>
      </SmoothScrollProvider>
    </MotionConfig>
  );
}

export function useLocale(): LocaleContextValue {
  const ctx = useContext(LocaleContext);
  if (!ctx) {
    throw new Error("useLocale must be used within AppProviders");
  }
  return ctx;
}
