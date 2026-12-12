import { motion, useScroll, useMotionValueEvent, AnimatePresence } from "motion/react";
import { useState } from "react";
import logo from "../assets/logo-white.webp";
import { SITE, waLink } from "../config";
import { WaIcon } from "./ui";
import { useLang } from "../i18n";

export function Footer() {
  const { t, lang } = useLang();
  const wa = waLink(t("wa.default"));

  return (
    <footer className="border-t-2 border-lime/70 bg-ink pb-28 pt-12 text-sm text-paper/60 md:pb-12">
      <div className="container-x">
        <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-5">
            <img src={logo} alt="مربوح" className="h-9 w-auto" />
            <span className="hidden h-9 w-px bg-paper/15 md:block" />
            <p className="hidden max-w-[26ch] text-xs leading-relaxed md:block">{SITE.fullName[lang]} — {SITE.address[lang]}</p>
          </div>

          <nav className="flex flex-wrap items-center gap-x-6 gap-y-2">
            {SITE.facebook && (
              <a href={SITE.facebook} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-lime">{t("footer.facebook")}</a>
            )}
            {SITE.instagram && (
              <a href={SITE.instagram} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-lime">{t("footer.instagram")}</a>
            )}
            <a href={wa} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-lime">{t("footer.whatsapp")}</a>
            <a href={`tel:${SITE.phoneLink}`} dir="ltr" className="font-mono text-[13px] tnum transition-colors hover:text-lime">{SITE.phoneDisplay}</a>
          </nav>
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-paper/10 pt-6 text-xs">
          <p>{t("footer.rights", { year: new Date().getFullYear(), name: SITE.fullName[lang] })}</p>
          <p className="font-mono text-[10px] tracking-widest text-paper/30">MARBOUH / CASABLANCA</p>
        </div>
      </div>
    </footer>
  );
}

/* زر واتساب: عائم فالحاسوب، وشريط تحت فالتيليفون */
export function WhatsAppCTA() {
  const { t } = useLang();
  const wa = waLink(t("wa.default"));
  const { scrollY } = useScroll();
  const [show, setShow] = useState(false);
  useMotionValueEvent(scrollY, "change", (v) => setShow(v > 500));

  return (
    <AnimatePresence>
      {show && (
        <>
          <motion.a
            href={wa}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={t("footer.aria")}
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            whileHover={{ x: -2, y: -2 }}
            className="fixed bottom-6 start-6 z-50 hidden items-center gap-3 rounded-[10px] border-2 border-ink bg-wa py-3 ps-5 pe-3 font-bold text-white shadow-[5px_5px_0_0_var(--color-ink)] md:flex"
          >
            <span className="relative grid size-9 place-items-center">
              <span className="absolute inset-0 animate-ping rounded-full bg-white/40" />
              <WaIcon className="relative size-7" />
            </span>
            {t("footer.floating")}
          </motion.a>

          <motion.div
            initial={{ y: 100 }}
            animate={{ y: 0 }}
            exit={{ y: 100 }}
            transition={{ type: "spring", damping: 20 }}
            className="fixed inset-x-0 bottom-0 z-50 border-t-2 border-lime/60 bg-ink/95 p-3 backdrop-blur md:hidden"
          >
            <a
              href={wa}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2.5 rounded-[10px] bg-wa py-4 font-bold text-white"
            >
              <WaIcon className="size-6" />
              {t("footer.mobile")}
            </a>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
