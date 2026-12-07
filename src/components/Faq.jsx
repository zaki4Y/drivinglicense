import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { SectionHead, WaButton, Reveal } from "./ui";

const faqs = [
  ["شنو هي الوثائق اللازمة للتسجيل؟", "البطاقة الوطنية، الصور، والشهادة الطبية. غادي نعطيوك اللائحة الكاملة والمحدثة نهار تجي للوكالة ونساعدوك فتكميل الملف."],
  ["شحال كتاخد المدة باش نخرج بالرخصة؟", "كتختلف على حسب مواعيد الامتحان والوقت اللي عندك للحصص. غادي نعطيوك تقدير واضح نهار التسجيل."],
  ["واش يمكن نخلص على دفعات؟", "نعم، كاينة إمكانية الأداء على دفعات. صيفط لينا فواتساب ونشرحو ليك الطريقة."],
  ["ما عمري سقت، واش غادي نقدر؟", "أغلب المتعلمين ديالنا كيبداو من الصفر. المدرب كيبدا معاك خطوة بخطوة فبلاصة هادئة قبل ما تخرج للزحام."],
  ["كيفاش نحجز؟", "ساهلة: ضغط على زر واتساب، صيفط لينا الاسم والخدمة والوقت اللي كيناسبك، ونردو عليك ونأكدو الحجز."],
];

export default function Faq() {
  const [open, setOpen] = useState(0);
  return (
    <section id="faq" className="bg-mist py-24 md:py-32">
      <div className="container-x grid gap-12 lg:grid-cols-[.8fr_1.2fr]">
        <div>
          <SectionHead
            n="06"
            label="أسئلة متكررة"
            title="عندك سؤال؟"
            lead="هادي أكثر الأسئلة اللي كتوصلنا. ما لقيتيش الجواب؟ صيفط لينا مباشرة."
            className="mb-8"
          />
          <Reveal>
            <WaButton variant="wa">سول فواتساب</WaButton>
          </Reveal>
        </div>

        <div className="border-t-2 border-ink/10">
          {faqs.map(([q, a], i) => {
            const isOpen = open === i;
            return (
              <Reveal key={q} delay={i * 0.04}>
                <div className={`border-b-2 transition-colors ${isOpen ? "border-ink/30" : "border-ink/10"}`}>
                  <button
                    onClick={() => setOpen(isOpen ? -1 : i)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center gap-4 py-5 text-right"
                  >
                    <span className={`font-mono text-[11px] tnum transition-colors ${isOpen ? "text-ink" : "text-muted"}`}>
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="flex-1 text-[17px] font-semibold leading-snug">{q}</span>
                    <span
                      className={`relative grid size-8 shrink-0 place-items-center border-2 transition-colors ${
                        isOpen ? "border-ink bg-lime text-ink" : "border-ink/20 bg-white text-ink"
                      }`}
                    >
                      <span className="absolute h-[2px] w-3.5 bg-current" />
                      <motion.span animate={{ rotate: isOpen ? 0 : 90 }} className="absolute h-[2px] w-3.5 bg-current" />
                    </span>
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.28 }}
                        className="overflow-hidden"
                      >
                        <p className="pb-6 pr-9 leading-relaxed text-muted">{a}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
