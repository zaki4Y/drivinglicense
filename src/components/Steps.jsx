import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { SectionHead, fadeUp, stagger } from "./ui";
import { useLang } from "../i18n";

export default function Steps() {
  const { t, isAr } = useLang();
  const steps = t("steps.items");
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 80%", "end 60%"] });
  const scaleX = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section id="steps" className="relative overflow-hidden bg-ink py-24 text-paper md:py-32">
      <div className="pointer-events-none absolute inset-0 grain opacity-[.22] mix-blend-overlay" />
      <div className="pointer-events-none absolute inset-0 opacity-[.05] [background-image:linear-gradient(90deg,rgba(255,255,255,.6)_1px,transparent_1px)] [background-size:96px_100%]" />

      <div className="container-x relative">
        <SectionHead
          dark
          n="02"
          label={t("steps.label")}
          title={t("steps.title")}
          lead={t("steps.lead")}
        />

        <div ref={ref} className="relative mt-16">
          <div className="absolute inset-x-0 top-8 hidden h-0.5 bg-paper/12 lg:block" />
          <motion.div
            style={{ scaleX }}
            className={`absolute inset-x-0 top-8 hidden h-0.5 bg-lime lg:block ${isAr ? "origin-right" : "origin-left"}`}
          />

          <motion.ol
            variants={stagger(0.11)}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            className="grid gap-10 sm:grid-cols-2 lg:grid-cols-5 lg:gap-6"
          >
            {steps.map((s, i) => (
              <motion.li key={s.title} variants={fadeUp} className="relative">
                <div className="relative z-10 mb-6 grid size-16 place-items-center border-2 border-lime bg-ink font-mono text-xl font-semibold text-lime tnum">
                  {String(i + 1).padStart(2, "0")}
                </div>
                <h3 className="mb-2 text-lg font-bold">{s.title}</h3>
                <p className="text-sm leading-relaxed text-paper/60">{s.text}</p>
              </motion.li>
            ))}
          </motion.ol>
        </div>
      </div>
    </section>
  );
}
