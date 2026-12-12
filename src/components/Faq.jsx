import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { SectionHead, WaButton, Reveal } from "./ui";
import { useLang } from "../i18n";

export default function Faq() {
  const { t } = useLang();
  const faqs = t("faq.items");
  const [open, setOpen] = useState(0);
  return (
    <section id="faq" className="bg-mist py-24 md:py-32">
      <div className="container-x grid gap-12 lg:grid-cols-[.8fr_1.2fr]">
        <div>
          <SectionHead
            n="06"
            label={t("faq.label")}
            title={t("faq.title")}
            lead={t("faq.lead")}
            className="mb-8"
          />
          <Reveal>
            <WaButton variant="wa">{t("faq.cta")}</WaButton>
          </Reveal>
        </div>

        <div className="border-t-2 border-ink/10">
          {faqs.map((item, i) => {
            const isOpen = open === i;
            return (
              <Reveal key={item.q} delay={i * 0.04}>
                <div className={`border-b-2 transition-colors ${isOpen ? "border-ink/30" : "border-ink/10"}`}>
                  <button
                    onClick={() => setOpen(isOpen ? -1 : i)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center gap-4 py-5 text-start"
                  >
                    <span className={`font-mono text-[11px] tnum transition-colors ${isOpen ? "text-ink" : "text-muted"}`}>
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="flex-1 text-[17px] font-semibold leading-snug">{item.q}</span>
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
                        <p className="pb-6 pe-9 leading-relaxed text-muted">{item.a}</p>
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
