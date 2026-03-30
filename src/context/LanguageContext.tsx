"use client";

import React, { createContext, useContext, useState, useEffect, ReactNode } from "react";
import en from "@/locales/en.json";
import id from "@/locales/id.json";

// Type definitions
export type Language = "en" | "id";
type Translations = typeof en;

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
  getTranslation: <T = any>(key: string) => T;
}

// Map the imported JSON files to our languages
const dictionaries: Record<Language, Translations> = { en, id };

// Create Context
const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider = ({ children }: { children: ReactNode }) => {
  const [language, setLanguageState] = useState<Language>("en");
  const [mounted, setMounted] = useState(false);

  // Initialize on client side from localStorage
  useEffect(() => {
    setMounted(true);
    const storedLang = localStorage.getItem("app_lang") as Language;
    if (storedLang && (storedLang === "en" || storedLang === "id")) {
      setLanguageState(storedLang);
    }
  }, []);

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    localStorage.setItem("app_lang", lang);
  };

  // Helper function to navigate dictionary
  const navigateDict = (path: string): any => {
    const currentDict = mounted ? dictionaries[language] : dictionaries["en"];
    const keys = path.split(".");
    let value: any = currentDict;

    for (const key of keys) {
      if (value && typeof value === "object" && key in value) {
        value = value[key];
      } else {
        return undefined;
      }
    }
    return value;
  };

  // Simple string translation
  const t = (path: string): string => {
    const value = navigateDict(path);
    return typeof value === "string" ? value : path;
  };

  // Flexible translation (for arrays/objects)
  const getTranslation = <T = any,>(path: string): T => {
    const value = navigateDict(path);
    return (value !== undefined ? value : path) as unknown as T;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t, getTranslation }}>
      {children}
    </LanguageContext.Provider>
  );
};

// Custom hook to use the language context
export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
};
