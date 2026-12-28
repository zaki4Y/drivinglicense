import { motion, useReducedMotion } from "motion/react";
import Navbar from "./Navbar";
import { Footer, WhatsAppCTA } from "./Footer";
import { PostCard } from "./Blog";
import { Svg, Icon, WaIcon, stagger, fadeUp } from "./ui";
import { waLink } from "../config";
import { useLang } from "../i18n";
import { Link } from "../router";
import { BLOG_POSTS, homePath } from "../content/blog";

const QUICK = [
  ["#services", "nav.services", "01"],
  ["#steps", "nav.steps", "02"],
  ["#packs", "nav.packs", "04"],
  ["#quiz", "nav.quiz", "05"],
  ["#blog", "nav.blog", "06"],
  ["#location", "nav.location", "08"],
];

const EASE = [0.22, 1, 0.36, 1];

/* Scène décorative « route barrée » : panneau 404, barrière, voiture */
function RoadScene() {
  const { t, isAr } = useLang();
  const reduce = useReducedMotion();

  const badges = [
    { label: t("notFound.sign"), cls: "top-[7%] end-0", delay: 0 },
    { label: t("notFound.barrier"), cls: "top-[46%] end-[2%]", delay: 1.1 },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.94 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 0.2, duration: 0.7, ease: EASE }}
      className="relative mx-auto w-full max-w-[520px]"
      aria-hidden="true"
    >
      <div className="relative aspect-[5/4]">
        {/* هالة + دائرة متقطعة */}
        <div className="absolute left-1/2 top-1/2 aspect-square w-[92%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(60,103,255,.38),transparent_65%)]" />
        <motion.div
          animate={reduce ? undefined : { rotate: 360 }}
          transition={{ duration: 55, repeat: Infinity, ease: "linear" }}
          className="absolute left-1/2 top-1/2 aspect-square w-[92%] -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-dashed border-lime/20"
        />

        {/* الطريق بمنظور */}
        <div className="absolute inset-x-0 bottom-0 h-[44%] overflow-hidden">
          <div className="absolute inset-0 bg-[linear-gradient(180deg,var(--color-ink),#05070c)] [clip-path:polygon(36%_0,64%_0,100%_100%,0_100%)]" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(60,103,255,.28),transparent_62%)] [clip-path:polygon(36%_0,64%_0,100%_100%,0_100%)]" />
          <div className="absolute inset-0 [clip-path:polygon(36%_0,64%_0,100%_100%,0_100%)]">
            <motion.div
              animate={reduce ? undefined : { backgroundPositionY: ["0px", "56px"] }}
              transition={{ duration: 0.8, repeat: Infinity, ease: "linear" }}
              className="absolute bottom-0 start-1/2 top-0 w-2 -translate-x-1/2"
              style={{
                backgroundImage:
                  "repeating-linear-gradient(180deg, var(--color-lime) 0 26px, transparent 26px 56px)",
              }}
            />
          </div>
          <div className="absolute inset-x-0 top-0 h-1 bg-lime/15" />
        </div>

        {/* لوحة 404 على عامود */}
        <motion.div
          initial={{ opacity: 0, y: -50, rotate: -10 }}
          animate={{ opacity: 1, y: 0, rotate: reduce ? -5 : [-5, 3, -5] }}
          transition={
            reduce
              ? { duration: 0.3 }
              : {
                  y: { type: "spring", stiffness: 80, damping: 11, delay: 0.3 },
                  opacity: { delay: 0.3, duration: 0.4 },
                  rotate: { duration: 5.5, repeat: Infinity, ease: "easeInOut", delay: 0.8 },
                }
          }
          className="absolute start-[13%] top-[2%] z-30 flex flex-col items-center"
        >
          <div className="relative grid size-28 place-items-center rounded-full border-[6px] border-lime bg-ink shadow-[0_22px_40px_rgba(0,0,0,.45)] sm:size-36">
            <div className="absolute inset-2.5 rounded-full border border-paper/15" />
            <span className="font-mono text-4xl font-bold tracking-tight text-lime tnum sm:text-5xl">
              404
            </span>
          </div>
          <div className="-mt-1 h-16 w-3 border-x-2 border-ink bg-paper/85 sm:h-20" />
        </motion.div>

        {/* حاجز hazard */}
        <motion.div
          initial={{ opacity: 0, y: 40, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={
            reduce ? { duration: 0.3 } : { type: "spring", stiffness: 90, damping: 12, delay: 0.55 }
          }
          className="absolute bottom-[9%] left-1/2 z-20 w-[58%] -translate-x-1/2"
        >
          <div className="relative">
            <div className="absolute inset-x-3 top-5 flex justify-between">
              <span className="h-10 w-3.5 border-2 border-ink bg-paper/85 sm:h-14" />
              <span className="h-10 w-3.5 border-2 border-ink bg-paper/85 sm:h-14" />
            </div>
            <div className="relative z-10 h-8 overflow-hidden rounded-[3px] border-[3px] border-ink bg-lime shadow-[0_12px_24px_rgba(0,0,0,.45)] sm:h-10">
              <div className="hazard absolute inset-0 text-ink" />
              <div className="absolute inset-x-0 top-1/2 h-[3px] -translate-y-1/2 bg-ink/80" />
            </div>
          </div>
        </motion.div>

        {/* الطوموبيل كتجي وتبركي */}
        <motion.div
          initial={{ opacity: 0, x: isAr ? 170 : -170, rotate: 0 }}
          animate={{ opacity: 1, x: 0, rotate: reduce ? 0 : [0, -3, 2, 0] }}
          transition={
            reduce
              ? { duration: 0.3 }
              : {
                  opacity: { delay: 0.75, duration: 0.3 },
                  x: { type: "spring", stiffness: 48, damping: 11, delay: 0.75 },
                  rotate: { delay: 1.5, duration: 0.5, ease: "easeOut" },
                }
          }
          className={`absolute bottom-[15%] start-[3%] z-10 w-[32%] max-w-[120px] ${
            isAr ? "" : "-scale-x-100"
          }`}
        >
          <svg viewBox="0 0 84 40" className="w-full drop-shadow-[0_10px_14px_rgba(0,0,0,.5)]">
            <ellipse cx="42" cy="36.5" rx="34" ry="3" fill="#000" opacity=".35" />
            <rect x="2" y="14" width="80" height="16" rx="7" fill="var(--color-blue)" />
            <path d="M18 14 L27 4 H56 L68 14Z" fill="var(--color-blue)" />
            <path d="M24 13 L30 6 H41 V13Z M44 13 V6 H54 L61 13Z" fill="var(--color-ink)" opacity=".6" />
            <circle cx="22" cy="30" r="6.5" fill="var(--color-ink)" stroke="var(--color-lime)" strokeWidth="2.2" />
            <circle cx="62" cy="30" r="6.5" fill="var(--color-ink)" stroke="var(--color-lime)" strokeWidth="2.2" />
            <rect x="2" y="17" width="5" height="5" rx="1.5" fill="var(--color-lime)" />
            <rect x="77" y="17" width="5" height="4" rx="1.5" fill="#ff5a4f" opacity=".9" />
          </svg>
        </motion.div>

        {/* لافتات عائمة */}
        {badges.map((b) => (
          <motion.span
            key={b.label}
            initial={{ opacity: 0, scale: 0.7 }}
            animate={{ opacity: 1, scale: 1, y: reduce ? 0 : [0, -8, 0] }}
            transition={
              reduce
                ? { duration: 0.3 }
                : {
                    opacity: { delay: 1.15 + b.delay * 0.25, duration: 0.4 },
                    scale: { delay: 1.15 + b.delay * 0.25, type: "spring", stiffness: 200, damping: 15 },
                    y: { duration: 4.5, repeat: Infinity, delay: b.delay },
                  }
            }
            className={`absolute ${b.cls} z-40 flex items-center gap-2 border-2 border-paper/20 bg-ink/85 px-3 py-2 text-[11px] font-semibold backdrop-blur-md md:text-xs`}
          >
            <span className="size-1.5 bg-lime" />
            {b.label}
          </motion.span>
        ))}
      </div>
    </motion.div>
  );
}

export default function NotFoundPage() {
  const { t, lang, isAr } = useLang();
  const reduce = useReducedMotion();
  const home = homePath(lang);
  const words = t("notFound.title").split(" ");
  const latest = [...BLOG_POSTS].sort((a, b) => (a.date < b.date ? 1 : -1)).slice(0, 3);

  return (
    <>
      <Navbar />
      <main>
        {/* Hero 404 */}
        <section className="relative overflow-hidden bg-navy text-paper">
          <div className="pointer-events-none absolute inset-0 grain opacity-[.28] mix-blend-overlay" />
          <div className="pointer-events-none absolute inset-0 opacity-[.05] [background-image:linear-gradient(rgba(255,255,255,.7)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.7)_1px,transparent_1px)] [background-size:64px_64px]" />
          <div className="pointer-events-none absolute -end-40 -top-56 size-[640px] rounded-full bg-[radial-gradient(circle,rgba(60,103,255,.6),transparent_66%)]" />
          <div className="pointer-events-none absolute -bottom-40 -start-40 size-[520px] rounded-full bg-[radial-gradient(circle,rgba(216,248,68,.16),transparent_66%)]" />

          <div className="container-x relative grid items-center gap-12 pb-16 pt-32 lg:grid-cols-[1.05fr_.95fr] lg:gap-8">
            <div>
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="mb-7 inline-flex flex-wrap items-center gap-x-2.5 gap-y-1 border-2 border-paper/20 bg-paper/5 px-3.5 py-2 text-[13px] font-medium"
              >
                <span className="relative flex size-2">
                  {!reduce && (
                    <span className="absolute inline-flex size-full animate-ping rounded-full bg-lime opacity-75" />
                  )}
                  <span className="relative inline-flex size-2 rounded-full bg-lime" />
                </span>
                <span className="text-lime">{t("notFound.tag")}</span>
                <span className="h-3 w-px bg-paper/25" />
                <span className="text-paper/65">{t("notFound.barrier")}</span>
              </motion.div>

              <h1 className="text-[clamp(36px,5.4vw,68px)] font-extrabold leading-[1.1] tracking-tight">
                <span className="flex flex-wrap gap-x-4">
                  {words.map((w, i) => {
                    const last = i === words.length - 1;
                    return (
                      <span key={i} className={`relative inline-block ${last ? "text-lime" : ""}`}>
                        <span className="block overflow-hidden pb-2">
                          <motion.span
                            initial={{ y: "118%" }}
                            animate={{ y: 0 }}
                            transition={{ delay: 0.12 + i * 0.08, duration: 0.8, ease: EASE }}
                            className="inline-block"
                          >
                            {w}
                          </motion.span>
                        </span>
                        {last && (
                          <svg
                            viewBox="0 0 200 14"
                            preserveAspectRatio="none"
                            className="absolute -bottom-1 start-0 w-full"
                            aria-hidden="true"
                          >
                            <motion.path
                              d="M2 10 Q 100 -2 198 8"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="4"
                              strokeLinecap="round"
                              initial={{ pathLength: 0 }}
                              animate={{ pathLength: 1 }}
                              transition={{ delay: 0.75, duration: 0.8, ease: "easeOut" }}
                            />
                          </svg>
                        )}
                      </span>
                    );
                  })}
                </span>
              </h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.55 }}
                className="mt-7 max-w-xl text-lg leading-relaxed text-paper/70"
              >
                {t("notFound.text")}
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.68 }}
                className="mt-9 flex flex-wrap items-center gap-3"
              >
                <Link
                  to={home}
                  className="group inline-flex items-center justify-center gap-2.5 rounded-[10px] border-2 border-ink bg-lime px-7 py-4 text-[15px] font-bold text-ink shadow-[5px_5px_0_0_var(--color-ink)] transition-all hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[7px_7px_0_0_var(--color-ink)]"
                >
                  <Svg
                    d={Icon.arrow}
                    className={`size-4 transition-transform ${isAr ? "rotate-180 group-hover:translate-x-1" : "group-hover:-translate-x-1"}`}
                  />
                  {t("notFound.home")}
                </Link>
                <Link
                  to={`${home}#blog`}
                  className="inline-flex items-center justify-center gap-2 rounded-[10px] border-2 border-paper/25 px-7 py-4 text-[15px] font-bold transition-colors hover:border-lime hover:text-lime"
                >
                  {t("notFound.blog")}
                </Link>
              </motion.div>

              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.85 }}
                className="mt-6 text-sm text-paper/55"
              >
                <a
                  href={waLink(t("wa.default"))}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 font-semibold text-wa transition-colors hover:text-lime"
                >
                  <WaIcon className="size-4" />
                  {t("notFound.wa")}
                </a>
              </motion.p>
            </div>

            <RoadScene />
          </div>

          {/* شريط hazard متحرك */}
          <div
            aria-hidden="true"
            className="relative overflow-hidden border-y-2 border-ink bg-lime py-2.5 text-ink [mask-image:linear-gradient(90deg,transparent,black_7%,black_93%,transparent)]"
          >
            <motion.div
              animate={reduce ? undefined : { x: ["0%", "-50%"] }}
              transition={{ duration: 22, repeat: Infinity, ease: "linear" }}
              className="flex w-max"
            >
              {[0, 1].map((copy) => (
                <div key={copy} className="flex shrink-0">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <span
                      key={i}
                      className="flex items-center gap-3 whitespace-nowrap px-4 font-mono text-[11px] font-bold uppercase tracking-[.22em]"
                    >
                      {t("notFound.barrier")}
                      <span className="inline-block size-2 rotate-45 bg-ink" />
                      404
                      <span className="inline-block size-2 rotate-45 bg-ink" />
                    </span>
                  ))}
                </div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* روابط سريعة + مقالات */}
        <section className="bg-paper py-16 md:py-20">
          <div className="container-x">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[.2em] text-muted">
              {t("notFound.quickTitle")}
            </p>
            <div className="mt-4 flex flex-wrap gap-2.5">
              {QUICK.map(([href, key, n]) => (
                <Link
                  key={href}
                  to={`${home}${href}`}
                  className="group inline-flex items-center gap-2.5 border-2 border-ink/12 bg-white px-4 py-2.5 text-sm font-semibold transition-all hover:-translate-y-0.5 hover:border-ink hover:bg-ink hover:text-lime hover:shadow-[4px_4px_0_0_var(--color-ink)]"
                >
                  <span className="font-mono text-[10px] font-bold text-muted group-hover:text-lime tnum">
                    {n}
                  </span>
                  {t(key)}
                </Link>
              ))}
            </div>

            <div className="mt-16 flex flex-wrap items-end justify-between gap-4">
              <h2 className="text-[clamp(24px,3vw,34px)] font-extrabold leading-tight tracking-tight">
                {t("notFound.articlesTitle")}
              </h2>
              <Link
                to={`${home}#blog`}
                className="group inline-flex items-center gap-2 text-sm font-bold text-navy transition-colors hover:text-blue"
              >
                {t("notFound.blog")}
                <Svg
                  d={Icon.arrow}
                  className={`size-4 transition-transform ${isAr ? "" : "rotate-180"}`}
                />
              </Link>
            </div>

            <motion.div
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.15 }}
              variants={stagger(0.09)}
              className="mt-7 grid gap-6 md:grid-cols-3"
            >
              {latest.map((post) => (
                <PostCard key={post.slug} post={post} />
              ))}
            </motion.div>
          </div>
        </section>
      </main>
      <Footer />
      <WhatsAppCTA />
    </>
  );
}
