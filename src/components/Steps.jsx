import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { SectionHead, fadeUp, stagger } from "./ui";

const steps = [
  ["التسجيل والملف", "كتجي للوكالة، كنشرحو ليك الوثائق اللازمة وكنكملو الملف معاك."],
  ["الدروس النظرية", "قانون السير، الإشارات، والأولوية، مع تمارين على شكل الامتحان."],
  ["الامتحان النظري", "كتدوز الامتحان وانت واجد ومتمرن على نوع الأسئلة."],
  ["الدروس التطبيقية", "من أول تشغيل للمحرك حتى السياقة فالزحام والركن."],
  ["الامتحان والرخصة", "كنحضروك لمسار الامتحان التطبيقي وكنكونو معاك نهار الامتحان."],
];

export default function Steps() {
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
          label="الطريق نحو الرخصة"
          title="خمس مراحل واضحة"
          lead="ماكاين لا تعقيد لا مفاجآت. كنتكلفو بالملف ديالك ونتبعوك حتى تخرج بالرخصة."
        />

        <div ref={ref} className="relative mt-16">
          <div className="absolute inset-x-0 top-8 hidden h-0.5 bg-paper/12 lg:block" />
          <motion.div style={{ scaleX }} className="absolute inset-x-0 top-8 hidden h-0.5 origin-right bg-lime lg:block" />

          <motion.ol
            variants={stagger(0.11)}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            className="grid gap-10 sm:grid-cols-2 lg:grid-cols-5 lg:gap-6"
          >
            {steps.map(([t, d], i) => (
              <motion.li key={t} variants={fadeUp} className="relative">
                <div className="relative z-10 mb-6 grid size-16 place-items-center border-2 border-lime bg-ink font-mono text-xl font-semibold text-lime tnum">
                  {String(i + 1).padStart(2, "0")}
                </div>
                <h3 className="mb-2 text-lg font-bold">{t}</h3>
                <p className="text-sm leading-relaxed text-paper/60">{d}</p>
              </motion.li>
            ))}
          </motion.ol>
        </div>
      </div>
    </section>
  );
}
