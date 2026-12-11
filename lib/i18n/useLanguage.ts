"use client";

import { useSyncExternalStore } from "react";
import { TRANSLATIONS, type Locale } from "./translations";

const STORAGE_KEY = "sagara_lang";
const LANG_EVENT = "sagara:lang-change";

function subscribe(callback: () => void): () => void {
  if (typeof window === "undefined") {
    return () => {};
  }

  const onStorage = (e: StorageEvent) => {
    if (e.key === STORAGE_KEY) callback();
  };

  window.addEventListener(LANG_EVENT, callback);
  window.addEventListener("storage", onStorage);

  return () => {
    window.removeEventListener(LANG_EVENT, callback);
    window.removeEventListener("storage", onStorage);
  };
}

function getSnapshot(): Locale {
  if (typeof window === "undefined") return "en";
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    return stored === "id" ? "id" : "en";
  } catch {
    return "en";
  }
}

function getServerSnapshot(): Locale {
  return "en";
}

export function setSiteLocale(locale: Locale): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(STORAGE_KEY, locale);
  } catch {
    // Ignore storage restriction errors
  }
  window.dispatchEvent(new Event(LANG_EVENT));
}

export function useLanguage() {
  const locale = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot
  );

  return {
    locale,
    setLocale: setSiteLocale,
    t: TRANSLATIONS[locale],
  };
}

