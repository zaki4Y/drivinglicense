import { createContext, useContext, useEffect, useMemo, useState } from "react";
import ar from "./locales/ar";
import fr from "./locales/fr";

const DICT = { ar, fr };
const STORAGE_KEY = "marbouh.lang";

const LangContext = createContext(null);

const getByPath = (obj, path) =>
  path.split(".").reduce((acc, key) => (acc == null ? acc : acc[key]), obj);

const format = (value, vars) =>
  typeof value === "string" && vars
    ? value.replace(/\{(\w+)\}/g, (match, key) => vars[key] ?? match)
    : value;

function initialLang() {
  if (typeof window === "undefined") return "ar";
  const fromUrl = new URLSearchParams(window.location.search).get("lang");
  if (fromUrl === "ar" || fromUrl === "fr") return fromUrl;
  try {
    return window.localStorage.getItem(STORAGE_KEY) === "fr" ? "fr" : "ar";
  } catch {
    return "ar";
  }
}

export function LangProvider({ children }) {
  const [lang, setLang] = useState(initialLang);

  useEffect(() => {
    const root = document.documentElement;
    root.lang = lang;
    root.dir = lang === "ar" ? "rtl" : "ltr";

    try {
      window.localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      /* stockage indisponible */
    }

    const url = new URL(window.location.href);
    if (lang === "fr") url.searchParams.set("lang", "fr");
    else url.searchParams.delete("lang");
    window.history.replaceState({}, "", url);

    const meta = DICT[lang].meta;
    document.title = meta.title;
    const desc = document.querySelector('meta[name="description"]');
    if (desc) desc.setAttribute("content", meta.description);
  }, [lang]);

  const value = useMemo(() => {
    const dict = DICT[lang];
    return {
      lang,
      isAr: lang === "ar",
      setLang,
      t: (path, vars) => {
        const found = getByPath(dict, path);
        return found === undefined ? path : format(found, vars);
      },
    };
  }, [lang]);

  return <LangContext.Provider value={value}>{children}</LangContext.Provider>;
}

export function useLang() {
  const ctx = useContext(LangContext);
  if (!ctx) throw new Error("useLang() khass ykoun dakhel <LangProvider>");
  return ctx;
}
