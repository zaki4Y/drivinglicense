import { motion } from "motion/react";
import { SectionHead, Svg, Icon, fadeUp, stagger } from "./ui";
import { waLink } from "../config";

const items = [
  { k: "B", title: "رخصة السيارة", text: "الصنف الأكثر طلبا. تكوين نظري وتطبيقي كامل حتى نهار الامتحان، فسيارات حديثة ومريحة.", feature: true },
  { k: "A", title: "رخصة الدراجة النارية", text: "التحكم، التوازن، والسياقة الآمنة فالمدينة مع مدرب مختص." },
  { k: "C", title: "الوزن الثقيل", text: "تكوين للأصناف المهنية حسب الشروط القانونية لكل صنف." },
  { i: Icon.book, title: "تعليم قانون السير", text: "حصص منظمة وسلاسل تمارين على نفس طريقة الامتحان النظري، مع شرح كل جواب." },
  { i: Icon.road, title: "الطريق السيار", text: "للي عندو الرخصة وبغا يتعلم الدخول، التجاوز والخروج بلا خوف." },
  { i: Icon.refresh, title: "حصص التقوية", text: "بعدتي على السياقة؟ حصص مرنة باش ترجع الثقة: الركن، الزحام، والمدارات." },
];

const spans = ["sm:col-span-2", "", "", "", "", "sm:col-span-2"];

export default function Services() {
  return (
    <section id="services" className="relative py-24 md:py-32">
      <div className="container-x">
        <SectionHead
          n="01"
          label="الخدمات ديالنا"
          title="رخصة لكل حاجة"
          lead="سواء بغيتي رخصة السيارة، الدراجة النارية، ولا غير ترجع الثقة فراسك فالطريق، عندنا التكوين اللي يناسبك."
          className="mb-14"
        />

        <motion.div
          variants={stagger(0.07)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.15 }}
          className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4"
        >
          {items.map((s, i) => (
            <motion.a
              key={s.title}
              href={waLink(`السلام عليكم، بغيت معلومات على: ${s.title}`)}
              target="_blank"
              rel="noopener noreferrer"
              variants={fadeUp}
              whileHover={{ y: -5 }}
              className={`group relative flex flex-col overflow-hidden border-2 p-7 transition-shadow duration-300 md:p-8 ${spans[i]} ${
                s.feature
                  ? "border-ink bg-navy text-paper shadow-[6px_6px_0_0_var(--color-lime)] hover:shadow-[9px_9px_0_0_var(--color-lime)]"
                  : "border-ink/15 bg-white hover:border-ink hover:shadow-[6px_6px_0_0_var(--color-navy)]"
              }`}
            >
              <span
                aria-hidden="true"
                className={`pointer-events-none absolute -bottom-9 -left-2 font-mono text-[120px] font-semibold leading-none opacity-[.055] ${
                  s.feature ? "text-paper" : "text-navy"
                }`}
              >
                {s.k || String(i + 1).padStart(2, "0")}
              </span>

              <div className="mb-7 flex items-start justify-between gap-4">
                <span
                  className={`grid size-14 place-items-center border-2 text-2xl font-black ${
                    s.feature ? "border-ink bg-lime text-ink" : "border-ink bg-ink text-lime"
                  }`}
                >
                  {s.k ? s.k : <Svg d={s.i} className="size-6" />}
                </span>
                <span className={`font-mono text-[10px] tnum ${s.feature ? "text-paper/40" : "text-muted"}`}>
                  SVC/{String(i + 1).padStart(2, "0")}
                </span>
              </div>

              <h3 className="mb-2 text-xl font-bold">{s.title}</h3>
              <p className={`flex-1 text-[15px] leading-relaxed ${s.feature ? "text-paper/70" : "text-muted"}`}>{s.text}</p>

              <span className={`mt-6 inline-flex items-center gap-2 text-sm font-bold ${s.feature ? "text-lime" : "text-navy"}`}>
                سول فواتساب
                <Svg d={Icon.arrow} className="size-4 transition-transform duration-300 group-hover:-translate-x-1.5" />
              </span>
            </motion.a>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
