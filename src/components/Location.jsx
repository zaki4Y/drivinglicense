import { useState } from "react";
import { motion } from "motion/react";
import { SectionHead, Svg, Icon, WaIcon, Reveal } from "./ui";
import { SITE, waLink } from "../config";
import { useLang } from "../i18n";

export default function Location() {
  const { t, lang } = useLang();
  const services = t("location.services");
  const slots = t("location.slots");
  const [form, setForm] = useState({ name: "", service: 0, slot: 0 });
  const q = encodeURIComponent(SITE.mapQuery);
  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${q}`;

  const msg = t("location.wa", {
    name: form.name || "—",
    service: services[form.service],
    slot: slots[form.slot],
  });

  return (
    <section id="location" className="relative overflow-hidden bg-ink py-24 text-paper md:py-32">
      <div className="pointer-events-none absolute inset-0 grain opacity-[.2] mix-blend-overlay" />

      <div className="container-x relative">
        <SectionHead
          dark
          n="07"
          label={t("location.label")}
          title={
            <>
              {t("location.titleA")}
              <br />
              {t("location.titleB")}
            </>
          }
          className="mb-14"
        />

        <div className="grid gap-6 lg:grid-cols-[1fr_1.15fr]">
          {/* ورقة الحجز */}
          <Reveal className="plate-ring relative border-2 border-ink bg-paper p-7 text-ink md:p-9">
            <div className="mb-6 flex items-start justify-between gap-4">
              <div className="flex items-center gap-3">
                <span className="grid size-12 place-items-center border-2 border-ink bg-wa text-white">
                  <WaIcon className="size-6" />
                </span>
                <div>
                  <h3 className="text-xl font-bold">{t("location.formTitle")}</h3>
                  <p className="text-sm text-muted">{t("location.formHint")}</p>
                </div>
              </div>
              <span className="font-mono text-[10px] text-muted/70">FORM/01</span>
            </div>

            <label htmlFor="name" className="mb-2 block text-sm font-semibold">{t("location.nameLabel")}</label>
            <input
              id="name"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              placeholder={t("location.namePlaceholder")}
              className="mb-5 w-full border-2 border-ink/15 bg-white px-4 py-3.5 text-base outline-none transition-colors focus:border-ink"
            />

            <p className="mb-2 text-sm font-semibold">{t("location.serviceLabel")}</p>
            <div className="mb-5 grid grid-cols-2 gap-2">
              {services.map((s, i) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => setForm({ ...form, service: i })}
                  className={`min-h-12 border-2 px-3 py-2.5 text-sm font-medium transition-colors ${
                    form.service === i
                      ? "border-ink bg-ink text-paper"
                      : "border-ink/15 bg-white hover:border-ink/40"
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>

            <p className="mb-2 text-sm font-semibold">{t("location.slotLabel")}</p>
            <div className="mb-7 flex flex-wrap gap-2">
              {slots.map((s, i) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => setForm({ ...form, slot: i })}
                  className={`min-h-11 border-2 px-5 text-sm font-medium transition-colors ${
                    form.slot === i
                      ? "border-ink bg-lime text-ink"
                      : "border-ink/15 bg-white hover:border-ink/40"
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>

            <motion.a
              href={waLink(msg)}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ x: -2, y: -2 }}
              whileTap={{ x: 1, y: 1 }}
              className="flex w-full items-center justify-center gap-2.5 border-2 border-ink bg-wa px-7 py-4 font-bold text-white shadow-[5px_5px_0_0_var(--color-ink)] transition-shadow hover:shadow-[7px_7px_0_0_var(--color-ink)]"
            >
              <WaIcon />
              {t("location.submit")}
            </motion.a>
          </Reveal>

          {/* الخريطة والمعلومات */}
          <Reveal delay={0.1} className="flex flex-col gap-4">
            <div className="relative min-h-[340px] flex-1 border-2 border-paper/15 p-2">
              <div className="relative h-full min-h-[320px] overflow-hidden bg-navy">
                <iframe
                  title={t("location.mapTitle")}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  src={`https://www.google.com/maps?q=${q}&z=15&output=embed`}
                  className="absolute inset-0 size-full border-0 [filter:grayscale(.25)_contrast(1.05)]"
                />
              </div>
              <a
                href={mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="absolute bottom-5 start-5 inline-flex items-center gap-2 border-2 border-ink bg-ink px-4 py-2.5 text-sm font-semibold text-paper shadow-[4px_4px_0_0_var(--color-lime)] transition-colors hover:bg-navy"
              >
                <Svg d={Icon.pin} className="size-4 text-lime" />
                {t("location.mapCta")}
              </a>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <a
                href={`tel:${SITE.phoneLink}`}
                className="flex items-center gap-3 border-2 border-paper/12 bg-paper/[.04] p-4 transition-colors hover:border-lime/50"
              >
                <Svg d={Icon.phone} className="size-5 shrink-0 text-lime" />
                <span dir="ltr" className="whitespace-nowrap font-mono text-sm tnum">{SITE.phoneDisplay}</span>
              </a>

              <div className="flex items-center gap-3 border-2 border-paper/12 bg-paper/[.04] p-4">
                <Svg d={Icon.pin} className="size-5 shrink-0 text-lime" />
                {SITE.address[lang]}
              </div>

              <div className="border-2 border-paper/12 bg-paper/[.04] p-4 sm:col-span-2">
                <div className="mb-3 flex items-center gap-3 border-b border-paper/10 pb-2.5">
                  <Svg d={Icon.clock} className="size-5 text-lime" />
                  <span className="font-semibold">{t("location.hoursLabel")}</span>
                </div>
                <ul className="grid gap-1.5 text-sm text-paper/75">
                  {SITE.hours.map((h) => (
                    <li key={h.day.ar} className="flex justify-between gap-4">
                      <span>{h.day[lang]}</span>
                      <span dir="ltr" className="whitespace-nowrap font-mono text-[13px] tnum">{h.time[lang]}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
