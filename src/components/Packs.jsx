import { motion } from "motion/react";
import { SectionHead, Svg, Icon, fadeUp, stagger, WaButton } from "./ui";
import { PACKS, waLink } from "../config";

export default function Packs() {
  return (
    <section id="packs" className="relative bg-mist py-24 md:py-32">
      <div className="container-x">
        <SectionHead
          center
          n="04"
          label="العروض"
          title="اختار العرض اللي يناسبك"
          lead="إمكانية الأداء على دفعات. صيفط لينا فواتساب ونعطيوك الثمن والتفاصيل فدقيقة."
          className="mb-16"
        />

        <motion.div
          variants={stagger(0.11)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.15 }}
          className="grid items-stretch gap-6 md:grid-cols-3"
        >
          {PACKS.map((p, i) => (
            <motion.div
              key={p.id}
              variants={fadeUp}
              whileHover={{ y: -6 }}
              className={`plate-ring relative flex flex-col border-2 p-8 md:p-9 ${
                p.hot
                  ? "border-ink bg-navy text-paper shadow-[8px_8px_0_0_var(--color-lime)] md:-my-3 md:py-11"
                  : "border-ink/15 bg-white hover:border-ink/40"
              }`}
            >
              {p.hot && (
                <motion.span
                  animate={{ y: [0, -3, 0] }}
                  transition={{ duration: 2.6, repeat: Infinity }}
                  className="absolute -top-3.5 right-7 border-2 border-ink bg-lime px-3 py-1 text-xs font-bold text-ink"
                >
                  الأكثر طلبا
                </motion.span>
              )}

              <div className="flex items-baseline justify-between gap-3">
                <h3 className="text-2xl font-bold">{p.name}</h3>
                <span className={`font-mono text-[10px] tnum ${p.hot ? "text-paper/50" : "text-muted"}`}>
                  P/{String(i + 1).padStart(2, "0")}
                </span>
              </div>
              <p className={`mt-1 text-sm ${p.hot ? "text-paper/65" : "text-muted"}`}>{p.sub}</p>

              <div className={`my-7 border-b-2 border-dashed pb-7 ${p.hot ? "border-paper/20" : "border-ink/15"}`}>
                {p.price ? (
                  <p className="whitespace-nowrap">
                    <span className="font-mono text-4xl font-semibold tnum">{p.price}</span>{" "}
                    <span className="text-sm">{p.unit}</span>
                  </p>
                ) : (
                  <p className={`text-sm leading-relaxed ${p.hot ? "text-paper/70" : "text-muted"}`}>
                    الثمن كيتعطى فواتساب حسب الحصص اللي محتاج
                  </p>
                )}
              </div>

              <ul className="mb-9 grid flex-1 gap-3.5">
                {p.features.map((f) => (
                  <li key={f} className="flex items-center gap-3 text-[15px]">
                    <span
                      className={`grid size-5 shrink-0 place-items-center border ${
                        p.hot ? "border-lime bg-lime text-ink" : "border-ink/20 bg-mist text-navy"
                      }`}
                    >
                      <Svg d={Icon.check} className="size-3.5" />
                    </span>
                    {f}
                  </li>
                ))}
              </ul>

              <WaButton
                href={waLink(`السلام عليكم، بغيت نحجز فـ «العرض ${p.name}» ونعرف الثمن.`)}
                variant={p.hot ? "lime" : "dark"}
                className="w-full"
              >
                احجز هاد العرض
              </WaButton>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
