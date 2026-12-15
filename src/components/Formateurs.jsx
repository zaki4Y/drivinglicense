import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { SectionHead, Svg, fadeUp } from "./ui";
import { TRAINERS } from "../config";
import { useLang } from "../i18n";

const AUTOPLAY_MS = 5000;
const EASE = [0.22, 1, 0.36, 1];

const initials = (name) =>
  name.trim().split(/\s+/).slice(0, 2).map((w) => w[0]).join("");

const chevron = {
  left: <path d="M19 12H5M11 6l-6 6 6 6" />,
  right: <path d="M5 12h14M13 6l6 6-6 6" />,
};

function useReducedMotion() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);
  return reduced;
}

export default function Formateurs() {
  const { t, lang, isAr } = useLang();
  const count = TRAINERS.length;
  const reduced = useReducedMotion();
  /* f RTL l-itijah dyal l-haraka kayn3eks */
  const rtl = isAr ? -1 : 1;

  const [[index, direction], setSlide] = useState([0, 1]);
  const [dragging, setDragging] = useState(false);
  const [cardHeight, setCardHeight] = useState(null);

  const cardRef = useRef(null);

  const go = useCallback(
    (dir) => {
      setSlide(([i]) => [(i + dir + count) % count, dir]);
    },
    [count]
  );

  /* autoplay: kay7bes ghir mlli l-user kaydrag wla l-tab mkhebbi, w kay3awd ybda mn l-awwel m3a kol tabdila */
  useEffect(() => {
    if (dragging || count < 2) return;
    const id = setInterval(() => {
      if (document.visibilityState === "visible") {
        setSlide(([i]) => [(i + 1) % count, 1]);
      }
    }, AUTOPLAY_MS);
    return () => clearInterval(id);
  }, [dragging, count, index]);

  /* hauteur dyal l-card l-7ali bach l-container ybqa m9adas */
  useLayoutEffect(() => {
    const el = cardRef.current;
    if (!el) return;
    const update = () => setCardHeight(el.offsetHeight);
    update();
    if (typeof ResizeObserver === "undefined") return;
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, [index, lang]);

  const onKeyDown = (e) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      go(isAr ? 1 : -1);
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      go(isAr ? -1 : 1);
    }
  };

  const onDragEnd = (_e, info) => {
    setDragging(false);
    const power = (info.offset.x + info.velocity.x * 0.2) * rtl;
    if (power < -60) go(1);
    else if (power > 60) go(-1);
  };

  const tr = TRAINERS[index];
  const dur = reduced ? 0 : 0.55;

  const slide = {
    enter: (dir) => ({ x: `${dir * rtl * 100}%`, opacity: 0, zIndex: 1 }),
    center: {
      x: 0,
      opacity: 1,
      zIndex: 1,
      transition: { duration: dur, ease: EASE },
    },
    exit: (dir) => ({
      x: `${-dir * rtl * 100}%`,
      opacity: 0,
      zIndex: 0,
      transition: { duration: dur, ease: EASE },
    }),
  };

  const arrowBtn =
    "grid size-11 place-items-center border-2 border-paper/25 bg-paper/[.03] text-paper transition-colors hover:border-lime hover:bg-lime hover:text-ink";

  return (
    <section id="formateurs" className="relative overflow-hidden bg-ink py-24 text-paper md:py-32">
      <div className="pointer-events-none absolute inset-0 grain opacity-[.22] mix-blend-overlay" />

      <div className="container-x relative">
        <SectionHead
          dark
          label={t("trainers.label")}
          title={t("trainers.title")}
          lead={t("trainers.lead")}
          className="mb-14"
        />

        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.15 }}
        >
          <div>
            {/* Carousel horizontal */}
            <div
              role="region"
              aria-roledescription="carousel"
              aria-label={t("trainers.label")}
              tabIndex={0}
              onKeyDown={onKeyDown}
              className="min-w-0"
            >
              <motion.div
                className="relative overflow-hidden"
                animate={{ height: cardHeight ?? "auto" }}
                transition={{ duration: dur, ease: EASE }}
              >
                <AnimatePresence initial={false} custom={direction}>
                  <motion.article
                    key={tr.id}
                    ref={cardRef}
                    custom={direction}
                    variants={slide}
                    initial="enter"
                    animate="center"
                    exit="exit"
                    drag="x"
                    dragConstraints={{ left: 0, right: 0 }}
                    dragElastic={0.15}
                    onDragStart={() => setDragging(true)}
                    onDragEnd={onDragEnd}
                    role="group"
                    aria-roledescription="slide"
                    aria-label={`${tr.name} (${index + 1}/${count})`}
                    className="absolute inset-x-0 top-0 grid cursor-grab select-none overflow-hidden border-2 border-paper/15 bg-paper/[.03] transition-colors hover:border-lime/50 active:cursor-grabbing lg:grid-cols-[minmax(0,320px)_minmax(0,1fr)]"
                  >
                    {/* الصورة */}
                    <div className="relative border-b-2 border-paper/15 lg:border-b-0 lg:border-e-2">
                      {tr.photo ? (
                        <img
                          src={tr.photo}
                          alt={tr.name}
                          loading="lazy"
                          draggable={false}
                          className="aspect-[4/5] w-full object-cover object-top lg:h-full"
                        />
                      ) : (
                        <div className="grid aspect-[4/5] place-items-center bg-navy">
                          <span className="font-mono text-5xl font-semibold text-lime">{initials(tr.name)}</span>
                        </div>
                      )}
                      <div className="hazard pointer-events-none absolute inset-x-0 top-0 h-2.5 text-lime/60" />
                      <span className="absolute bottom-0 end-0 bg-lime px-3 py-1.5 font-mono text-[11px] font-bold text-ink tnum">
                        F/{String(index + 1).padStart(2, "0")}
                      </span>
                    </div>

                    {/* المعلومات */}
                    <div className="flex flex-col justify-center p-7 md:p-10">
                      <h3 className="text-[clamp(26px,3.2vw,36px)] font-extrabold leading-tight tracking-tight">
                        {tr.name}
                      </h3>
                      <div className="mt-3 flex flex-wrap items-center gap-2">
                        <span className="bg-lime px-2.5 py-1 text-sm font-bold text-ink">{tr.role[lang]}</span>
                        <span dir="ltr" className="border-2 border-lime px-2.5 py-1 text-sm font-bold text-lime">{tr.category}</span>
                      </div>

                      <p className="mt-4 max-w-xl leading-relaxed text-paper/65">{tr.bio[lang]}</p>

                      <div className="mt-7 flex flex-wrap items-center gap-2 border-t-2 border-dashed border-paper/15 pt-6">
                        <span className="border-2 border-lime px-3 py-1.5 text-sm font-semibold text-lime">
                          {t("trainers.exp", { years: tr.years[lang] })}
                        </span>
                        {tr.tags[lang].map((tag) => (
                          <span key={tag} className="border border-paper/20 px-3 py-1.5 text-sm text-paper/75">
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </motion.article>
                </AnimatePresence>
              </motion.div>
            </div>

            {/* Contrôles: ta7t l-card, horizontaux */}
            <div className="mt-6 flex items-center justify-center gap-5">
              <button type="button" aria-label={t("trainers.prev")} onClick={() => go(-1)} className={arrowBtn}>
                <Svg d={isAr ? chevron.right : chevron.left} className="size-5" />
              </button>

              <div className="flex items-center gap-1">
                {TRAINERS.map((item, i) => (
                  <button
                    key={item.id}
                    type="button"
                    aria-label={t("trainers.goto", { name: item.name })}
                    aria-current={i === index ? "true" : undefined}
                    onClick={() => i !== index && setSlide([i, i > index ? 1 : -1])}
                    className="group grid h-7 w-7 place-items-center"
                  >
                    <span
                      className={`block h-2.5 rounded-full transition-all duration-300 ${
                        i === index ? "w-5 bg-lime" : "w-2.5 bg-paper/30 group-hover:bg-paper/60"
                      }`}
                    />
                  </button>
                ))}
              </div>

              <button type="button" aria-label={t("trainers.next")} onClick={() => go(1)} className={arrowBtn}>
                <Svg d={isAr ? chevron.left : chevron.right} className="size-5" />
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
