import { useRef } from "react";
import { motion, useScroll, useTransform, useMotionValue, useSpring } from "motion/react";
import icon from "../assets/icon-lime.webp";
import { WaButton, Svg, Icon } from "./ui";
import { SITE } from "../config";

const line1 = ["من", "أول", "درس"];
const line2 = ["حتى", "الرخصة", "فيدك"];

const badges = [
  { t: "دروس نظرية", c: "top-[4%] right-0", d: 0 },
  { t: "تطبيق فالطريق", c: "bottom-[10%] right-2", d: 1.2 },
  { t: "نجاح من أول مرة", c: "top-[45%] left-0", d: 0.6 },
];

export default function Hero() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const yImg = useTransform(scrollYProgress, [0, 1], [0, 130]);
  const yText = useTransform(scrollYProgress, [0, 1], [0, 60]);
  const fade = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rx = useSpring(useTransform(my, [-0.5, 0.5], [9, -9]), { stiffness: 120, damping: 14 });
  const ry = useSpring(useTransform(mx, [-0.5, 0.5], [-11, 11]), { stiffness: 120, damping: 14 });
  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  };

  return (
    <section id="top" ref={ref} className="relative overflow-hidden bg-navy pt-32 text-paper md:pt-32">
      {/* إسفلت + شبكة */}
      <div className="pointer-events-none absolute inset-0 grain opacity-[.28] mix-blend-overlay" />
      <div className="pointer-events-none absolute inset-0 opacity-[.05] [background-image:linear-gradient(rgba(255,255,255,.7)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.7)_1px,transparent_1px)] [background-size:64px_64px]" />
      <motion.div
        animate={{ scale: [1, 1.12, 1], opacity: [0.45, 0.7, 0.45] }}
        transition={{ duration: 10, repeat: Infinity }}
        className="pointer-events-none absolute -left-64 -top-64 size-[760px] rounded-full bg-[radial-gradient(circle,rgba(60,103,255,.65),transparent_66%)]"
      />

      <div className="container-x relative grid items-center gap-14 pb-14 lg:grid-cols-[1.18fr_.82fr] lg:gap-10">
        <motion.div style={{ y: yText, opacity: fade }}>
          {/* لافتة الحالة */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
            className="mb-7 inline-flex flex-wrap items-center gap-x-2.5 gap-y-1 border-2 border-paper/20 bg-paper/5 px-3.5 py-2 text-[13px] font-medium"
          >
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-lime opacity-75" />
              <span className="relative inline-flex size-2 rounded-full bg-lime" />
            </span>
            <span className="text-lime">التسجيل مفتوح</span>
            <span className="h-3 w-px bg-paper/25" />
            <span className="text-paper/65">{SITE.address}</span>
          </motion.div>

          <h1 className="text-[clamp(32px,5.2vw,66px)] font-extrabold leading-[1.12] tracking-tight">
            {[line1, line2].map((line, li) => (
              <span key={li} className="flex flex-wrap gap-x-4">
                {line.map((w, i) => (
                  <span key={w} className={`relative inline-block ${w === "الرخصة" ? "text-lime" : ""}`}>
                    <span className="block overflow-hidden pb-2">
                      <motion.span
                        initial={{ y: "118%" }}
                        animate={{ y: 0 }}
                        transition={{ delay: 0.26 + (li * 3 + i) * 0.07, duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
                        className="inline-block"
                      >
                        {w}
                      </motion.span>
                    </span>
                    {w === "الرخصة" && (
                      <svg viewBox="0 0 200 14" className="absolute -bottom-1 right-0 w-full" aria-hidden="true">
                        <motion.path
                          d="M2 10 Q 100 -2 198 8"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="4"
                          strokeLinecap="round"
                          initial={{ pathLength: 0 }}
                          animate={{ pathLength: 1 }}
                          transition={{ delay: 1.1, duration: 0.8, ease: "easeOut" }}
                        />
                      </svg>
                    )}
                  </span>
                ))}
              </span>
            ))}
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.85 }}
            className="mt-7 max-w-xl text-lg leading-relaxed text-paper/70"
          >
            {SITE.fullName} كترافقك خطوة بخطوة: دروس نظرية واضحة، تطبيق فالطريق مع مدربين صبورين، وتحضير جدّي باش تنجح من أول مرة.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.95 }}
            className="mt-9 flex flex-wrap gap-3"
          >
            <WaButton className="w-full justify-center sm:w-auto">احجز مكانك فواتساب</WaButton>
            <a
              href="#packs"
              className="inline-flex w-full items-center justify-center gap-2 rounded-[10px] border-2 border-paper/25 px-7 py-4 text-[15px] font-bold transition-colors hover:border-lime hover:text-lime sm:w-auto"
            >
              شوف العروض
              <Svg d={Icon.arrow} className="size-4" />
            </a>
          </motion.div>

          <motion.ul
            initial="hidden"
            animate="show"
            variants={{ show: { transition: { staggerChildren: 0.09, delayChildren: 1.05 } } }}
            className="mt-10 flex flex-wrap gap-x-6 gap-y-2.5 text-sm text-paper/65"
          >
            {["مدربين معتمدين", "سيارات بفرامل مزدوجة", "أوقات مرنة"].map((t) => (
              <motion.li
                key={t}
                variants={{ hidden: { opacity: 0, x: 10 }, show: { opacity: 1, x: 0 } }}
                className="flex items-center gap-2"
              >
                <span className="grid size-5 place-items-center border border-lime bg-lime text-ink">
                  <Svg d={Icon.check} className="size-3" />
                </span>
                {t}
              </motion.li>
            ))}
          </motion.ul>
        </motion.div>

        {/* الشعار: قرص إشارة */}
        <motion.div
          style={{ y: yImg }}
          onMouseMove={onMove}
          onMouseLeave={() => {
            mx.set(0);
            my.set(0);
          }}
          className="relative mx-auto grid aspect-square w-full max-w-[300px] place-items-center [perspective:900px] sm:max-w-[380px] lg:max-w-[420px]"
        >
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 70, repeat: Infinity, ease: "linear" }}
            className="absolute inset-0 rounded-full border-2 border-dashed border-lime/25"
          />
          <div className="absolute inset-[10%] rounded-full border border-paper/12" />
          <div className="absolute inset-[16%] rounded-full bg-[radial-gradient(circle,rgba(216,248,68,.16),transparent_70%)]" />
          <div className="absolute inset-[21%] rounded-full border-2 border-lime/25 bg-ink/70" />
          <motion.img
            src={icon}
            alt=""
            style={{ rotateX: rx, rotateY: ry }}
            initial={{ scale: 0.65, opacity: 0, rotate: -20 }}
            animate={{ scale: 1, opacity: 1, rotate: 0 }}
            transition={{ type: "spring", stiffness: 70, damping: 12, delay: 0.4 }}
            className="relative w-[45%] drop-shadow-[0_36px_50px_rgba(0,0,0,.45)]"
          />
          {badges.map((b) => (
            <motion.span
              key={b.t}
              initial={{ opacity: 0, scale: 0.7 }}
              animate={{ opacity: 1, scale: 1, y: [0, -8, 0] }}
              transition={{
                opacity: { delay: 1.2 + b.d / 3 },
                scale: { delay: 1.2 + b.d / 3 },
                y: { duration: 4.5, repeat: Infinity, delay: b.d },
              }}
              className={`absolute ${b.c} flex items-center gap-2 border-2 border-paper/20 bg-ink/85 px-3 py-2 text-[11px] font-semibold backdrop-blur-md md:text-xs`}
            >
              <span className="size-1.5 bg-lime" />
              {b.t}
            </motion.span>
          ))}
        </motion.div>
      </div>

      {/* شريط معلومات: لافتة */}
      <div className="container-x relative">
        <div className="grid grid-cols-3 border-y-2 border-paper/12">
          {[
            ["أصناف", "A · B · C", false],
            ["المراحل", "05", false],
            ["الأوقات", SITE.hours[0].time, true],
          ].map(([label, value, ltr], i) => (
            <div
              key={label}
              className={`px-2.5 py-4 sm:px-5 ${i > 0 ? "border-s-2 border-paper/12" : ""}`}
            >
              <p className="text-[11px] font-medium text-paper/55">{label}</p>
              <p
                dir={ltr ? "ltr" : undefined}
                className={`mt-1 whitespace-nowrap font-mono text-[11px] font-semibold text-lime tnum sm:text-sm md:text-base ${ltr ? "text-right" : ""}`}
              >
                {value}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* الطريق */}
      <div className="relative mt-10 h-20 overflow-hidden border-y border-paper/10 bg-ink md:h-24">
        <motion.div
          animate={{ x: [0, -128] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: "linear" }}
          className="road-dashes absolute top-[calc(50%-3px)] h-1.5 w-[200%]"
        />
        {/* السيارات: وحدة كتجي من اليمين، وحدة من اليسار */}
        <motion.div
          animate={{ x: [0, -2400] }}
          transition={{ duration: 12, repeat: Infinity, ease: "linear", reduceMotion: false }}
          className="absolute right-0 top-[calc(50%-38px)] z-10"
        >
          <svg width="74" height="34" viewBox="0 0 74 34" aria-hidden="true">
            <rect x="2" y="10" width="70" height="16" rx="7" fill="var(--color-blue)" />
            <path d="M16 10 L24 2 H48 L58 10Z" fill="var(--color-blue)" />
            <path d="M22 10 L27 4 H36 V10Z M39 10 V4 H46 L53 10Z" fill="var(--color-ink)" opacity=".55" />
            <circle cx="18" cy="27" r="6" fill="var(--color-ink)" stroke="var(--color-lime)" strokeWidth="2" />
            <circle cx="56" cy="27" r="6" fill="var(--color-ink)" stroke="var(--color-lime)" strokeWidth="2" />
            <rect x="4" y="13" width="5" height="4" rx="1" fill="var(--color-lime)" />
          </svg>
        </motion.div>

        <motion.div
          animate={{ x: [-2400, 0] }}
          transition={{ duration: 13, repeat: Infinity, ease: "linear", reduceMotion: false }}
          className="absolute right-0 top-[calc(50%+4px)] z-10"
        >
          <svg width="74" height="34" viewBox="0 0 74 34" aria-hidden="true">
            <rect x="2" y="10" width="70" height="16" rx="7" fill="var(--color-paper)" />
            <path d="M16 10 L24 2 H48 L58 10Z" fill="var(--color-paper)" />
            <path d="M22 10 L27 4 H36 V10Z M39 10 V4 H46 L53 10Z" fill="var(--color-ink)" opacity=".55" />
            <circle cx="18" cy="27" r="6" fill="var(--color-ink)" stroke="var(--color-lime)" strokeWidth="2" />
            <circle cx="56" cy="27" r="6" fill="var(--color-ink)" stroke="var(--color-lime)" strokeWidth="2" />
            <rect x="65" y="13" width="5" height="4" rx="1" fill="var(--color-lime)" />
          </svg>
        </motion.div>
      </div>
    </section>
  );
}
