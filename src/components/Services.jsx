import { motion } from "motion/react";
import { SectionHead, Svg, Icon, fadeUp, stagger } from "./ui";
import { waLink } from "../config";
import { useLang } from "../i18n";

// الأيقونة/الرمز/اللون ديال كل خدمة — النصوص كتجي من locales
const meta = [
  { k: "B", feature: true, span: "sm:col-span-2" },
  { k: "A" },
  { k: "C" },
  { i: Icon.book },
  { i: Icon.road },
  { i: Icon.refresh, span: "sm:col-span-2" },
];

export default function Services() {
  const { t, isAr } = useLang();
  const items = t("services.items");

  return (
    <section id="services" className="relative py-24 md:py-32">
      <div className="container-x">
        <SectionHead
          n="01"
          label={t("services.label")}
          title={t("services.title")}
          lead={t("services.lead")}
          className="mb-14"
        />

        <motion.div
          variants={stagger(0.07)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.15 }}
          className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4"
        >
          {items.map((s, i) => {
            const m = meta[i];
            return (
              <motion.a
                /* key = index: العنوان كيتبدل مع اللغة، وkey بالنص كيعاود يركّب العنصر مخبّي */
                key={i}
                href={waLink(t("services.wa", { title: s.title }))}
                target="_blank"
                rel="noopener noreferrer"
                variants={fadeUp}
                whileHover={{ y: -5 }}
                className={`group relative flex flex-col overflow-hidden border-2 p-7 transition-shadow duration-300 md:p-8 ${m.span || ""} ${
                  m.feature
                    ? "border-ink bg-navy text-paper shadow-[6px_6px_0_0_var(--color-lime)] hover:shadow-[9px_9px_0_0_var(--color-lime)]"
                    : "border-ink/15 bg-white hover:border-ink hover:shadow-[6px_6px_0_0_var(--color-navy)]"
                }`}
              >
                <span
                  aria-hidden="true"
                  className={`pointer-events-none absolute -bottom-9 -start-2 font-mono text-[120px] font-semibold leading-none opacity-[.055] ${
                    m.feature ? "text-paper" : "text-navy"
                  }`}
                >
                  {m.k || String(i + 1).padStart(2, "0")}
                </span>

                <div className="mb-7 flex items-start justify-between gap-4">
                  <span
                    className={`grid size-14 place-items-center border-2 text-2xl font-black ${
                      m.feature ? "border-ink bg-lime text-ink" : "border-ink bg-ink text-lime"
                    }`}
                  >
                    {m.k ? m.k : <Svg d={m.i} className="size-6" />}
                  </span>
                  <span className={`font-mono text-[10px] tnum ${m.feature ? "text-paper/40" : "text-muted"}`}>
                    SVC/{String(i + 1).padStart(2, "0")}
                  </span>
                </div>

                <h3 className="mb-2 text-xl font-bold">{s.title}</h3>
                <p className={`flex-1 text-[15px] leading-relaxed ${m.feature ? "text-paper/70" : "text-muted"}`}>{s.text}</p>

                <span className={`mt-6 inline-flex items-center gap-2 text-sm font-bold ${m.feature ? "text-lime" : "text-navy"}`}>
                  {t("services.cta")}
                  <Svg
                    d={Icon.arrow}
                    className={`size-4 transition-transform duration-300 ${
                      isAr ? "group-hover:-translate-x-1.5" : "rotate-180 group-hover:translate-x-1.5"
                    }`}
                  />
                </span>
              </motion.a>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
