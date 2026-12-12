import { motion } from "motion/react";
import { SectionHead, fadeUp, stagger } from "./ui";
import { TRAINERS } from "../config";
import { useLang } from "../i18n";

const initials = (name) =>
  name.trim().split(/\s+/).slice(0, 2).map((w) => w[0]).join("");

export default function Formateurs() {
  const { t, lang } = useLang();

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
          variants={stagger(0.1)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.15 }}
          className="grid gap-6"
        >
          {TRAINERS.map((tr, i) => (
            <motion.article
              key={tr.id}
              variants={fadeUp}
              className="grid overflow-hidden border-2 border-paper/15 bg-paper/[.03] transition-colors hover:border-lime/50 lg:grid-cols-[minmax(0,320px)_minmax(0,1fr)]"
            >
              {/* الصورة */}
              <div className="relative border-b-2 border-paper/15 lg:border-b-0 lg:border-e-2">
                {tr.photo ? (
                  <img
                    src={tr.photo}
                    alt={tr.name}
                    loading="lazy"
                    className="aspect-[4/5] w-full object-cover object-top lg:h-full"
                  />
                ) : (
                  <div className="grid aspect-[4/5] place-items-center bg-navy">
                    <span className="font-mono text-5xl font-semibold text-lime">{initials(tr.name)}</span>
                  </div>
                )}
                <div className="hazard pointer-events-none absolute inset-x-0 top-0 h-2.5 text-lime/60" />
                <span className="absolute bottom-0 end-0 bg-lime px-3 py-1.5 font-mono text-[11px] font-bold text-ink tnum">
                  F/{String(i + 1).padStart(2, "0")}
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
          ))}
        </motion.div>
      </div>
    </section>
  );
}
