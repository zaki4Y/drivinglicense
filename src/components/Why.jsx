import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import icon from "../assets/icon-navy.webp";
import { SectionHead, Reveal, Svg, Icon, fadeUp, stagger, WaButton } from "./ui";

const feats = [
  [Icon.star, "مدربين بخبرة وصبر", "كنتعاملو مع كل متعلم حسب المستوى ديالو، بلا ضغط."],
  [Icon.cal, "أوقات مرنة", "حصص الصباح، العشية، ونهاية الأسبوع، على حسب الوقت ديالك."],
  [Icon.car, "سيارات آمنة ومجهزة", "فرامل مزدوجة وصيانة منتظمة باش تتعلم فأمان."],
  [Icon.pin, "قريبين منك", "فقلب حي الرحمة، ساهل توصل لينا من أي بلاصة فالمنطقة."],
];

export default function Why() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const rotate = useTransform(scrollYProgress, [0, 1], [-16, 16]);

  return (
    <section ref={ref} className="relative py-24 md:py-32">
      <div className="container-x grid items-center gap-14 lg:grid-cols-[.95fr_1.05fr]">
        {/* لوحة الشعار */}
        <Reveal className="relative">
          <div className="sign-cut bg-ink p-[3px] shadow-[8px_8px_0_0_var(--color-navy)]">
            <div className="sign-cut relative aspect-square overflow-hidden bg-lime">
              <div className="absolute inset-x-0 top-0 h-3 text-ink/25 hazard" />
              <div className="halftone absolute inset-0 text-navy" />
              <motion.div style={{ rotate }} className="absolute inset-0 grid place-items-center">
                <img src={icon} alt="" className="w-[52%]" />
              </motion.div>
              <div className="absolute inset-x-4 bottom-4 border-2 border-ink bg-navy p-4 text-paper md:inset-x-5 md:bottom-5">
                <p className="text-[15px] leading-relaxed">
                  هدفنا واحد: <b className="text-lime">تنجح من أول محاولة</b> وتسوق بثقة طول حياتك.
                </p>
              </div>
            </div>
          </div>
        </Reveal>

        <div>
          <SectionHead n="03" label="علاش مربوح؟" title={<>كنعلموك تسوق،<br />ماشي غير تنجح</>} />

          <motion.div
            variants={stagger(0.09)}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            className="mt-10 border-t-2 border-dashed border-ink/15"
          >
            {feats.map(([ic, t, d], i) => (
              <motion.div
                key={t}
                variants={fadeUp}
                className="group flex items-start gap-4 border-b-2 border-dashed border-ink/15 px-2 py-5 transition-colors hover:bg-white"
              >
                <span className="mt-1 font-mono text-[11px] text-muted tnum">{String(i + 1).padStart(2, "0")}</span>
                <span className="grid size-11 shrink-0 place-items-center border-2 border-ink/15 bg-white text-navy transition-colors group-hover:border-ink group-hover:bg-lime group-hover:text-ink">
                  <Svg d={ic} className="size-5" />
                </span>
                <div>
                  <h3 className="font-bold">{t}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-muted">{d}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>

          <Reveal className="mt-8">
            <WaButton variant="dark">سول على أي حاجة فواتساب</WaButton>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
