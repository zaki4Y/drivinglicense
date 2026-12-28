import { createContext, useCallback, useContext, useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";

const RouterContext = createContext(null);

/* Routes: / (AR home), /fr (FR home), /blog/:slug (AR), /fr/blog/:slug (FR) */
export function parseRoute(pathname) {
  const path =
    (pathname || "/").replace(/\/+$/, "").replace(/\/index\.html$/, "").replace(/^\/index\.html$/, "") || "/";
  if (path === "/") return { name: "home", lang: "ar", slug: null, path: "/" };
  if (path === "/fr") return { name: "home", lang: "fr", slug: null, path: "/fr" };
  let m = path.match(/^\/blog\/([^/]+)$/);
  if (m) return { name: "article", lang: "ar", slug: m[1], path };
  m = path.match(/^\/fr\/blog\/([^/]+)$/);
  if (m) return { name: "article", lang: "fr", slug: m[1], path };
  const lang = path === "/fr" || path.startsWith("/fr/") ? "fr" : "ar";
  return { name: "notFound", lang, slug: null, path };
}

/* Anchor under the viewport top (a section id + offset) so a language switch keeps the same spot */
function captureScrollAnchor() {
  const y = window.scrollY || 0;
  const sections = [...document.querySelectorAll("main section[id]")]
    .map((el) => ({ id: el.id, top: el.getBoundingClientRect().top + y }))
    .filter((s) => s.top <= y + 140)
    .sort((a, b) => b.top - a.top);
  if (sections[0]) return { id: sections[0].id, offset: y - sections[0].top };
  return { y };
}

function setScrollTop(top) {
  const root = document.documentElement;
  const prev = root.style.scrollBehavior;
  root.style.scrollBehavior = "auto";
  window.scrollTo({ top: Math.max(0, Math.round(top)), behavior: "instant" });
  root.style.scrollBehavior = prev;
}

function restoreScrollAnchor(anchor) {
  if (!anchor) return;
  const y = window.scrollY || 0;
  if (anchor.id) {
    const el = document.getElementById(anchor.id);
    if (el) {
      const top = el.getBoundingClientRect().top + y;
      setScrollTop(top + anchor.offset);
      return;
    }
  }
  setScrollTop(anchor.y || 0);
}

const useIsoLayoutEffect = typeof window !== "undefined" ? useLayoutEffect : useEffect;

export function RouterProvider({ initialPath, children }) {
  const [loc, setLoc] = useState(() => {
    if (typeof window === "undefined") {
      return { pathname: initialPath || "/", search: "", hash: "", key: "ssr" };
    }
    return {
      pathname: window.location.pathname || "/",
      search: window.location.search,
      hash: window.location.hash,
      key: "initial",
    };
  });
  const currentPath = useRef(loc.pathname);
  const pendingAnchor = useRef(null);

  const goTo = useCallback((to, { replace = false, pop = false, keepScroll = false } = {}) => {
    if (typeof window === "undefined") return;
    const url = new URL(to, window.location.origin);
    if (!pop) {
      const nextUrl = url.pathname + url.search + url.hash;
      if (replace) window.history.replaceState(null, "", nextUrl);
      else window.history.pushState(null, "", nextUrl);
    }
    const pathChanged = url.pathname !== currentPath.current;
    currentPath.current = url.pathname;
    /* Capture before the new language renders so positions can be mapped to the new layout */
    const anchor = keepScroll && !pop && !url.hash ? captureScrollAnchor() : null;
    pendingAnchor.current = anchor;
    setLoc({
      pathname: url.pathname,
      search: url.search,
      hash: url.hash,
      key: `${url.pathname}${url.search}${url.hash}:${pop ? "pop" : "push"}:${Date.now()}`,
    });

    requestAnimationFrame(() => {
      if (url.hash) {
        const id = decodeURIComponent(url.hash.slice(1));
        requestAnimationFrame(() => {
          document.getElementById(id)?.scrollIntoView({ behavior: pop ? "auto" : "smooth", block: "start" });
        });
      } else if (!anchor && (pathChanged || pop)) {
        window.scrollTo(0, 0);
      }
    });
  }, []);
  const navigate = useCallback((to, opts) => goTo(to, opts), [goTo]);

  /* Runs after the new language has been committed to the DOM */
  useIsoLayoutEffect(() => {
    const anchor = pendingAnchor.current;
    if (!anchor) return;
    pendingAnchor.current = null;
    restoreScrollAnchor(anchor);
  }, [loc.key]);

  useEffect(() => {
    const onPop = () => {
      goTo(window.location.pathname + window.location.search + window.location.hash, { pop: true });
    };
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, [goTo]);

  const route = useMemo(() => parseRoute(loc.pathname), [loc.pathname]);
  const value = useMemo(() => ({ ...loc, route, navigate }), [loc, route, navigate]);

  return <RouterContext.Provider value={value}>{children}</RouterContext.Provider>;
}

export function useRouter() {
  const ctx = useContext(RouterContext);
  if (!ctx) throw new Error("useRouter() khass ykoun dakhel <RouterProvider>");
  return ctx;
}

/* Internal link: real <a href> for crawling, client navigation when clicked */
export function Link({ to, replace = false, onClick, children, ...rest }) {
  const { navigate } = useRouter();
  const handleClick = (e) => {
    onClick?.(e);
    if (e.defaultPrevented) return;
    if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    if (rest.target && rest.target !== "_self") return;
    e.preventDefault();
    navigate(to, { replace });
  };
  return (
    <a href={to} {...rest} onClick={handleClick}>
      {children}
    </a>
  );
}
