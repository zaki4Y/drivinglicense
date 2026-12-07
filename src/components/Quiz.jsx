import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Tag, WaButton } from "./ui";
import { waLink } from "../config";

const Q = [
  { q: "الضوء البرتقالي الثابت فالضوء ثلاثي الألوان كيعني:", o: ["زيد بسرعة قبل ما يولي حمر", "خاصك توقف، إلا إذا كان التوقف غادي يشكل خطر", "عندك الأولوية"], a: 1 },
  { q: "السرعة القصوى داخل المدينة فالمغرب، إلا ما كانتش علامة أخرى:", o: ["40 كلم/س", "60 كلم/س", "80 كلم/س"], a: 1 },
  { q: "استعمال الهاتف فاليد وانت كتسوق:", o: ["مسموح فالضوء الأحمر", "مسموح إلا كانت المكالمة قصيرة", "ممنوع"], a: 2 },
];

const LETTERS = ["A", "B", "C"];

export default function Quiz() {
  const [i, setI] = useState(0);
  const [score, setScore] = useState(0);
  const [picked, setPicked] = useState(null);
  const done = i >= Q.length;
  const correct = picked !== null && picked === Q[Math.min(i, Q.length - 1)].a;

  const pick = (k) => {
    if (picked !== null) return;
    setPicked(k);
    if (k === Q[i].a) setScore((s) => s + 1);
    setTimeout(() => { setPicked(null); setI((n) => n + 1); }, 1200);
  };
  const reset = () => { setI(0); setScore(0); setPicked(null); };

  return (
    <section id="quiz" className="relative overflow-hidden bg-ink py-24 text-paper md:py-32">
      <div className="pointer-events-none absolute inset-0 grain opacity-[.22] mix-blend-overlay" />
      <div className="pointer-events-none absolute -bottom-56 -left-40 size-[520px] rounded-full bg-[radial-gradient(circle,rgba(60,103,255,.5),transparent_70%)]" />

      <div className="container-x relative grid items-center gap-12 lg:grid-cols-[.85fr_1.15fr]">
        <div>
          <Tag dark n="05">اختبر راسك</Tag>
          <h2 className="text-[clamp(28px,4vw,44px)] font-extrabold leading-[1.14] tracking-tight">واش واجد للامتحان النظري؟</h2>
          <p className="mt-4 max-w-md text-lg leading-relaxed text-paper/65">
            جاوب على 3 أسئلة سريعة من قانون السير. وإلا بغيتي تتمرن على أسئلة بحال هادي، المكان ديالك عندنا.
          </p>
        </div>

        {/* ورقة الامتحان */}
        <div className="relative border-2 border-ink bg-paper p-6 text-ink shadow-[8px_8px_0_0_var(--color-lime)] md:p-8">
          <AnimatePresence>
            {picked !== null && !done && (
              <motion.span
                key={`${i}-${picked}`}
                initial={{ scale: 1.5, opacity: 0, rotate: -20 }}
                animate={{ scale: 1, opacity: 1, rotate: -8 }}
                exit={{ scale: 1.2, opacity: 0 }}
                transition={{ type: "spring", stiffness: 400, damping: 18 }}
                className={`absolute -top-4 left-6 z-10 border-[3px] px-3 py-1 text-sm font-black ${
                  correct ? "border-ink bg-lime text-ink" : "border-red-600 bg-paper text-red-600"
                }`}
              >
                {correct ? "صحيح" : "خطأ"}
              </motion.span>
            )}
          </AnimatePresence>

          <div className="mb-4 flex items-center justify-between gap-4 border-b-2 border-dashed border-ink/15 pb-3">
            <span className="font-mono text-[10px] tnum tracking-widest text-muted">
              EXAM / {String(Math.min(i + 1, Q.length)).padStart(2, "0")}
            </span>
            <span className="text-xs font-semibold text-muted">
              النقطة: <span className="font-mono text-ink tnum">{score}</span>
            </span>
          </div>

          <div className="mb-6 flex gap-1.5">
            {Q.map((_, k) => (
              <span key={k} className={`h-1.5 flex-1 ${k < i || done ? "bg-ink" : k === i ? "bg-lime" : "bg-ink/10"}`} />
            ))}
          </div>

          <AnimatePresence mode="wait">
            {!done ? (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -24 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 24 }}
                transition={{ duration: 0.3 }}
              >
                <p className="mb-5 text-xl font-bold leading-snug">{Q[i].q}</p>
                <div className="grid gap-2.5">
                  {Q[i].o.map((t, k) => {
                    const state = picked === null ? "" : k === Q[i].a ? "ok" : k === picked ? "no" : "dim";
                    return (
                      <motion.button
                        key={t}
                        onClick={() => pick(k)}
                        whileHover={picked === null ? { x: -3 } : {}}
                        animate={state === "no" ? { x: [0, -7, 7, -4, 4, 0] } : {}}
                        className={`flex min-h-12 items-center gap-3 border-2 px-4 py-3 text-right text-[15px] transition-colors ${
                          state === "ok"
                            ? "border-ink bg-lime font-semibold text-ink"
                            : state === "no"
                              ? "border-red-600 bg-red-600 text-white"
                              : state === "dim"
                                ? "border-ink/10 bg-transparent opacity-40"
                                : "border-ink/15 bg-white hover:border-ink hover:bg-mist"
                        }`}
                      >
                        <span className="grid size-7 shrink-0 place-items-center border border-current font-mono text-[11px]">
                          {LETTERS[k]}
                        </span>
                        {t}
                      </motion.button>
                    );
                  })}
                </div>
              </motion.div>
            ) : (
              <motion.div key="done" initial={{ opacity: 0, scale: 0.92 }} animate={{ opacity: 1, scale: 1 }} className="py-2 text-center">
                <motion.p
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", delay: 0.15 }}
                  className="font-mono text-6xl font-semibold leading-none tnum"
                >
                  {score}
                  <span className="text-muted">/{Q.length}</span>
                </motion.p>
                <p className="mt-4 text-lg">{score === Q.length ? "ممتاز! باقي غير الرخصة" : "خاصك شوية تمرين، واحنا هنا لهادشي."}</p>
                <div className="mt-7 flex flex-wrap justify-center gap-3">
                  <WaButton href={waLink(`السلام عليكم، جاوبت فاختبار الموقع وجبت ${score}/${Q.length}. بغيت نسجل.`)}>سجل معانا</WaButton>
                  <button
                    onClick={reset}
                    className="rounded-[10px] border-2 border-ink/20 px-6 py-4 text-sm font-bold text-ink transition-colors hover:border-ink"
                  >
                    عاود
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
