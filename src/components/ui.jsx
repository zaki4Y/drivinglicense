import { motion } from "motion/react";
import { waLink } from "../config";
import { useLang } from "../i18n";

const EASE = [0.22, 1, 0.36, 1];

export const fadeUp = {
  hidden: { opacity: 0, y: 28, rotate: 1 },
  show: { opacity: 1, y: 0, rotate: 0, transition: { duration: 0.65, ease: EASE } },
};

export const stagger = (s = 0.08) => ({
  hidden: {},
  show: { transition: { staggerChildren: s } },
});

export function Reveal({ children, className = "", delay = 0, as = "div" }) {
  const M = motion[as];
  return (
    <M
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.2 }}
      variants={fadeUp}
      transition={{ delay }}
    >
      {children}
    </M>
  );
}

/* لافتة صغيرة: رقم المقطع + العنوان */
export function Tag({ children, n, dark = false, className = "" }) {
  return (
    <span
      className={`mb-6 inline-flex items-stretch overflow-hidden border-2 align-middle text-[13px] font-semibold ${
        dark ? "border-paper/25 bg-paper/5 text-paper" : "border-ink/15 bg-white text-ink"
      } ${className}`}
    >
      {n && (
        <span
          className={`grid place-items-center px-2.5 font-mono text-[11px] tnum ${
            dark ? "bg-lime text-ink" : "bg-ink text-lime"
          }`}
        >
          {n}
        </span>
      )}
      <span className="px-3.5 py-1.5">{children}</span>
    </span>
  );
}

export function SectionHead({ n, label, title, lead, dark = false, center = false, className = "" }) {
  return (
    <Reveal className={`${center ? "mx-auto max-w-2xl text-center" : "max-w-2xl"} ${className}`}>
      <Tag n={n} dark={dark}>{label}</Tag>
      <h2 className="text-[clamp(30px,4.4vw,48px)] font-extrabold leading-[1.14] tracking-tight">{title}</h2>
      {lead && (
        <p className={`mt-4 text-lg leading-relaxed ${dark ? "text-paper/65" : "text-muted"}`}>{lead}</p>
      )}
    </Reveal>
  );
}

export function WaIcon({ className = "size-5" }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
      <path d="M17.5 14.4c-.3-.1-1.8-.9-2-1s-.5-.1-.7.1-.8 1-1 1.2-.4.2-.6.1a8.2 8.2 0 01-4-3.5c-.3-.5.3-.5.9-1.6.1-.2 0-.4 0-.5l-.9-2.2c-.2-.6-.5-.5-.7-.5h-.6a1.1 1.1 0 00-.8.4 3.4 3.4 0 00-1 2.5 5.9 5.9 0 001.2 3.1 13.5 13.5 0 005.2 4.6c1.9.8 2.7.9 3.6.7a3.1 3.1 0 002-1.4 2.5 2.5 0 00.2-1.4c-.1-.1-.3-.2-.6-.3zM12 21.8a9.8 9.8 0 01-5-1.4l-.4-.2-3.7 1 1-3.6-.2-.4A9.8 9.8 0 1112 21.8zM12 0a12 12 0 00-10.3 18L0 24l6.2-1.6A12 12 0 1012 0z" />
    </svg>
  );
}

export function WaButton({ href, children, variant = "lime", size = "md", className = "" }) {
  const { t } = useLang();
  const to = href || waLink(t("wa.default"));
  const styles = {
    lime: "border-ink bg-lime text-ink shadow-[5px_5px_0_0_var(--color-ink)] hover:shadow-[7px_7px_0_0_var(--color-ink)]",
    wa: "border-ink bg-wa text-white shadow-[5px_5px_0_0_var(--color-ink)] hover:shadow-[7px_7px_0_0_var(--color-ink)]",
    dark: "border-ink bg-ink text-paper shadow-[5px_5px_0_0_var(--color-navy)] hover:shadow-[7px_7px_0_0_var(--color-navy)]",
  };
  const sizes = {
    md: "px-7 py-4 text-[15px]",
    sm: "px-5 py-2.5 text-sm",
  };
  return (
    <motion.a
      href={to}
      target="_blank"
      rel="noopener noreferrer"
      whileHover={{ x: -2, y: -2 }}
      whileTap={{ x: 1, y: 1 }}
      className={`inline-flex items-center justify-center gap-2.5 rounded-[10px] border-2 font-bold transition-shadow ${styles[variant]} ${sizes[size]} ${className}`}
    >
      <WaIcon />
      {children ?? t("common.book")}
    </motion.a>
  );
}

export const Icon = {
  book: <path d="M4 19.5A2.5 2.5 0 016.5 17H20V3H6.5A2.5 2.5 0 004 5.5zM4 19.5A2.5 2.5 0 006.5 22H20v-5" />,
  road: <path d="M7 21L10 3M17 21L14 3M12 6v2M12 12v2M12 18v2" />,
  refresh: <path d="M17 1l4 4-4 4M3 11V9a4 4 0 014-4h14M7 23l-4-4 4-4M21 13v2a4 4 0 01-4 4H3" />,
  star: <path d="M12 2l3 7h7l-5.5 4.5L18.5 21 12 16.5 5.5 21l2-7.5L2 9h7z" />,
  cal: <path d="M5 4h14a2 2 0 012 2v14a2 2 0 01-2 2H5a2 2 0 01-2-2V6a2 2 0 012-2zM16 2v4M8 2v4M3 10h18" />,
  car: <path d="M5 17h14l-1.5-6.5A2 2 0 0015.6 9H8.4a2 2 0 00-1.9 1.5zM7.5 19a1.5 1.5 0 100-3 1.5 1.5 0 000 3zM16.5 19a1.5 1.5 0 100-3 1.5 1.5 0 000 3z" />,
  pin: <path d="M12 21s-7-4.4-7-11a7 7 0 0114 0c0 6.6-7 11-7 11zM12 12.5a2.5 2.5 0 100-5 2.5 2.5 0 000 5z" />,
  phone: <path d="M22 16.9v3a2 2 0 01-2.2 2 19.8 19.8 0 01-8.6-3.1 19.5 19.5 0 01-6-6A19.8 19.8 0 012.1 4.2 2 2 0 014.1 2h3a2 2 0 012 1.7c.1.9.4 1.8.7 2.7a2 2 0 01-.5 2.1L8 9.8a16 16 0 006 6l1.3-1.3a2 2 0 012.1-.4c.9.3 1.8.6 2.7.7a2 2 0 011.7 2z" />,
  clock: <path d="M12 21a9 9 0 100-18 9 9 0 000 18zM12 7v5l3 2" />,
  arrow: <path d="M19 12H5M11 6l-6 6 6 6" />,
  check: <path d="M20 6L9 17l-5-5" />,
};

export function Svg({ d, className = "size-6" }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {d}
    </svg>
  );
}
