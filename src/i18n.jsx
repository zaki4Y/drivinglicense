import { createContext, useContext, useEffect, useMemo, useState } from "react";
import ar from "./locales/ar";
import fr from "./locales/fr";
import { parseRoute, useRouter } from "./router";

const DICT = { ar, fr };
const STORAGE_KEY = "marbouh.lang";

const LangContext = createContext(null);

const getByPath = (obj, path) =>
  path.split(".").reduce((acc, key) => (acc == null ? acc : acc[key]), obj);

const format = (value, vars) =>
  typeof value === "string" && vars
    ? value.replace(/\{(\w+)\}/g, (match, key) => vars[key] ?? match)
    : value;

/* Language from URL: /fr prefix, then /blog (AR), then ?lang=, then localStorage */
export function detectLang(pathname, search) {
  const path = (pathname || "/").replace(/\/+$/, "") || "/";
  if (path === "/fr" || path.startsWith("/fr/")) return "fr";
  if (path === "/blog" || path.startsWith("/blog/")) return "ar";
  if (typeof window !== "undefined") {
    const q = new URLSearchParams(search ?? window.location.search).get("lang");
    if (q === "ar" || q === "fr") return q;
    try {
      if (window.localStorage.getItem(STORAGE_KEY) === "fr") return "fr";
    } catch {
      /* stockage indisponible */
    }
  }
  return "ar";
}

export function LangProvider({ children }) {
  const { route, navigate } = useRouter();
  /* Every route carries its language (/fr... -> fr, else ar) so SSR and client agree */
  const routeLang = route.lang;
  const [langState, setLangState] = useState(() =>
    typeof window === "undefined" ? "ar" : detectLang(window.location.pathname, window.location.search)
  );
  const lang = routeLang || langState;
  const isAr = lang === "ar";

  useEffect(() => {
    const root = document.documentElement;
    root.lang = lang;
    root.dir = isAr ? "rtl" : "ltr";
    try {
      window.localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      /* stockage indisponible */
    }
  }, [lang, isAr]);

  const value = useMemo(() => {
    const dict = DICT[lang];
    return {
      lang,
      isAr,
      /* Switch language and go to the matching URL (keeps the current article) */
      setLang: (code) => {
        if (code === lang) return;
        setLangState(code);
        try {
          window.localStorage.setItem(STORAGE_KEY, code);
        } catch {
          /* stockage indisponible */
        }
        if (typeof window === "undefined") return;
        const current = parseRoute(window.location.pathname);
        let to = null;
        if (current.name === "home") to = code === "fr" ? "/fr" : "/";
        else if (current.name === "article") {
          to = code === "fr" ? `/fr/blog/${current.slug}` : `/blog/${current.slug}`;
        } else if (current.name === "notFound") {
          const bare = current.path.replace(/^\/fr(?=\/|$)/, "") || "/";
          to = code === "fr" ? (bare === "/" ? "/fr" : `/fr${bare}`) : bare;
        }
        if (to && to !== window.location.pathname) navigate(to + window.location.hash, { keepScroll: true });
      },
      t: (path, vars) => {
        const found = getByPath(dict, path);
        return found === undefined ? path : format(found, vars);
      },
    };
  }, [lang, isAr, navigate]);

  return <LangContext.Provider value={value}>{children}</LangContext.Provider>;
}

export function useLang() {
  const ctx = useContext(LangContext);
  if (!ctx) throw new Error("useLang() khass ykoun dakhel <LangProvider>");
  return ctx;
}
