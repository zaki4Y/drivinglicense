import { useState, useEffect } from "react";
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from "motion/react";
import logo from "../assets/logo-white.webp";
import { WaButton } from "./ui";
import { useLang } from "../i18n";
import { useRouter } from "../router";

const links = [
  ["#services", "nav.services"],
  ["#steps", "nav.steps"],
  ["#formateurs", "nav.trainers"],
  ["#packs", "nav.packs"],
  ["#quiz", "nav.quiz"],
  ["#blog", "nav.blog"],
  ["#location", "nav.location"],
];

/* تبديل اللغة: AR | FR */
export function LangSwitch({ className = "" }) {
  const { lang, setLang, t } = useLang();
  return (
    <div
      role="group"
      aria-label={t("nav.langAria")}
      className={`flex items-center border-2 border-paper/25 ${className}`}
    >
      {["ar", "fr"].map((code) => (
        <button
          key={code}
          type="button"
          onClick={() => setLang(code)}
          aria-pressed={lang === code}
          className={`px-2.5 py-1 font-mono text-[11px] font-bold uppercase tracking-wider transition-colors ${
            lang === code ? "bg-lime text-ink" : "text-paper/60 hover:text-paper"
          }`}
        >
          {code}
        </button>
      ))}
    </div>
  );
}

export default function Navbar() {
  const { t, lang, isAr } = useLang();
  const { route, navigate } = useRouter();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");
  const { scrollY, scrollYProgress } = useScroll();
  useMotionValueEvent(scrollY, "change", (v) => setScrolled(v > 30));

  /* سكرول بالجافاسكريبت: href الناتيف ما كيديرش والو ملي الـhash كيبقى هو هو (Chrome/Android) */
  const go = (e, href) => {
    e.preventDefault();
    setOpen(false);
    /* من صفحة مقال: رجع للصفحة الرئيسية ومن بعد سكرولي للقسم */
    if (route.name !== "home") {
      navigate((lang === "fr" ? "/fr" : "/") + (href === "#top" ? "" : href));
      return;
    }
    if (href === "#top") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      history.replaceState(null, "", window.location.pathname + window.location.search);
      return;
    }
    const id = href.slice(1);
    requestAnimationFrame(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
      history.replaceState(null, "", href);
    });
  };

  useEffect(() => {
    if (route.name !== "home") {
      setActive("");
      return;
    }
    const ids = links.map(([href]) => href.slice(1));
    const onScroll = () => {
      if (window.scrollY < 120) {
        setActive("");
        return;
      }
      let current = "";
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= window.innerHeight * 0.4) current = `#${id}`;
      }
      setActive(current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [route.name]);

  return (
    <motion.header
      initial={{ y: -90 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="fixed inset-x-0 top-0 z-50"
    >
      <div className={`transition-colors duration-300 ${scrolled || open ? "bg-ink" : "bg-transparent"}`}>
        <div className="container-x flex h-20 items-center justify-between gap-6">
          <a href="#top" onClick={(e) => go(e, "#top")} aria-label="مربوح" className="shrink-0">
            <img src={logo} alt="مربوح – مؤسسة تعليم السياقة" className="h-9 w-auto md:h-10" />
          </a>

          <nav aria-label={t("nav.menuAria")} className="hidden lg:block">
            <ul className={`flex items-center ${isAr ? "gap-5 xl:gap-6" : "gap-3.5 xl:gap-5"}`}>
              {links.map(([href, key], i) => {
                const isActive = active === href;
                return (
                  <li key={href}>
                    <a
                      href={href}
                      onClick={(e) => go(e, href)}
                      aria-current={isActive ? "true" : undefined}
                      className={`group relative flex items-center gap-2 py-2 font-semibold transition-colors ${
                        isAr ? "text-[15px]" : "text-[14px] xl:text-[15px]"
                      } ${isActive ? "text-lime" : "text-paper/70 hover:text-paper"}`}
                    >
                      {/* فـ FR الكلمات أطول: الأرقام كتبان غير من xl */}
                      <span
                        className={`tnum font-mono text-[10px] transition-colors ${
                          isAr ? "" : "hidden xl:inline"
                        } ${isActive ? "text-lime" : "text-paper/35 group-hover:text-lime"}`}
                      >
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      {t(key)}
                      <span
                        className={`absolute inset-x-0 -bottom-0.5 h-[3px] bg-lime transition-transform duration-300 ${
                          isAr ? "origin-right" : "origin-left"
                        } ${isActive ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"}`}
                      />
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="hidden items-center gap-3 lg:flex">
            <LangSwitch />
            <WaButton size="sm">{t("nav.book")}</WaButton>
          </div>

          <div className="flex items-center gap-3 lg:hidden">
            <LangSwitch />
            <button
              onClick={() => setOpen((o) => !o)}
              className="grid size-11 place-items-center border-2 border-paper/25 text-paper transition-colors hover:border-lime hover:text-lime"
              aria-label={t("nav.menu")}
              aria-expanded={open}
            >
              <div className="relative h-3.5 w-5">
                <motion.span animate={open ? { rotate: 45, y: 6 } : { rotate: 0, y: 0 }} className="absolute top-0 h-0.5 w-5 rounded bg-current" />
                <motion.span animate={{ opacity: open ? 0 : 1 }} className="absolute top-1.5 h-0.5 w-5 rounded bg-current" />
                <motion.span animate={open ? { rotate: -45, y: -6 } : { rotate: 0, y: 0 }} className="absolute top-3 h-0.5 w-5 rounded bg-current" />
              </div>
            </button>
          </div>
        </div>

        {/* شريط التقدم: خط الطريق */}
        <div className="h-[3px] bg-paper/10">
          <motion.div style={{ scaleX: scrollYProgress }} className={`h-full bg-lime ${isAr ? "origin-right" : "origin-left"}`} />
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            aria-label={t("nav.mobileMenuAria")}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden border-t-2 border-paper/10 bg-ink lg:hidden"
          >
            <ul className="container-x flex flex-col py-2">
              {links.map(([href, key], i) => (
                <motion.li
                  key={href}
                  initial={{ x: 24, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: 0.04 * i }}
                >
                  <a
                    onClick={(e) => go(e, href)}
                    href={href}
                    className="flex items-center gap-3 border-b-2 border-paper/10 py-4 text-lg font-semibold text-paper transition-colors hover:text-lime"
                  >
                    <span className="font-mono text-[11px] tnum text-lime/70">{String(i + 1).padStart(2, "0")}</span>
                    {t(key)}
                  </a>
                </motion.li>
              ))}
            </ul>
            <div className="container-x pb-5 pt-3">
              <WaButton className="w-full">{t("nav.bookWa")}</WaButton>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
