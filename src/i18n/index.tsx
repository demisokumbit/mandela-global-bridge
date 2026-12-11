import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from "react";

import en from "./locales/en.json";
import om from "./locales/om.json";
import am from "./locales/am.json";

export type Messages = typeof en;

/**
 * Language registry. To add a language: create ./locales/<code>.json with the same keys
 * as en.json, import it, and append one entry here. Missing keys fall back to English.
 */
export const LANGUAGES: { code: string; label: string; name: string; messages: Record<string, unknown> }[] = [
  { code: "en", label: "EN", name: "English", messages: en },
  { code: "om", label: "ORO", name: "Afaan Oromoo", messages: om },
  { code: "am", label: "አማ", name: "አማርኛ", messages: am },
];

const STORAGE_KEY = "mandela.lang";

function lookup(messages: unknown, key: string): unknown {
  return key.split(".").reduce<unknown>((acc, part) => {
    if (acc && typeof acc === "object") return (acc as Record<string, unknown>)[part];
    return undefined;
  }, messages);
}

export function translateData(messages: unknown, value: string): string {
  const data = lookup(messages, "data");
  if (!data || typeof data !== "object") return value;
  const translated = (data as Record<string, unknown>)[value];
  return typeof translated === "string" ? translated : value;
}

interface I18nValue {
  lang: string;
  setLang: (code: string) => void;
  t: (key: string, vars?: Record<string, string | number>) => string;
  td: (value: string) => string;
  tl: <T = string>(key: string) => T[];
}

const I18nContext = createContext<I18nValue | null>(null);

export function I18nProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState("en");

  useEffect(() => {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (stored && LANGUAGES.some((l) => l.code === stored)) setLangState(stored);
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const setLang = useCallback((code: string) => {
    setLangState(code);
    window.localStorage.setItem(STORAGE_KEY, code);
  }, []);

  const current = LANGUAGES.find((l) => l.code === lang) ?? LANGUAGES[0]!;

  const t = useCallback(
    (key: string, vars?: Record<string, string | number>) => {
      let value = lookup(current.messages, key);
      if (typeof value !== "string") value = lookup(en, key);
      let out = typeof value === "string" ? value : key;
      if (vars) for (const [k, v] of Object.entries(vars)) out = out.replaceAll(`{${k}}`, String(v));
      return out;
    },
    [current],
  );

  const td = useCallback((value: string): string => translateData(current.messages, value), [current]);

  const tl = useCallback(
    <T,>(key: string): T[] => {
      const value = lookup(current.messages, key);
      if (Array.isArray(value)) return value as T[];
      const fallback = lookup(en, key);
      return Array.isArray(fallback) ? (fallback as T[]) : [];
    },
    [current],
  );

  return <I18nContext.Provider value={{ lang, setLang, t, td, tl }}>{children}</I18nContext.Provider>;
}

export function useI18n() {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error("useI18n must be used inside I18nProvider");
  return ctx;
}
