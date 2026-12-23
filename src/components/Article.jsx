import { useState } from "react";
import { motion } from "motion/react";
import Navbar from "./Navbar";
import { Footer, WhatsAppCTA } from "./Footer";
import BlogCover from "./BlogCover";
import { PostCard, PostMeta } from "./Blog";
import { Svg, Icon, WaButton, stagger } from "./ui";
import { waLink } from "../config";
import { useLang } from "../i18n";
import { Link } from "../router";
import { BLOG_POSTS, formatPostDate, getPost, homePath } from "../content/blog";

const LETTERS = ["A", "B", "C", "D"];

function BodyBlock({ block }) {
  const { t } = useLang();
  switch (block.type) {
    case "p":
      return <p className="mt-5 text-[17px] leading-[1.95] text-ink/80">{block.text}</p>;
    case "h2":
      return (
        <h2 className="mb-1 mt-12 flex items-start gap-3 text-[clamp(22px,2.6vw,28px)] font-extrabold leading-snug tracking-tight text-ink">
          <span aria-hidden="true" className="mt-1.5 h-5 w-2 shrink-0 border-2 border-ink bg-lime" />
          <span>{block.text}</span>
        </h2>
      );
    case "ul":
      return (
        <ul className="mt-5 space-y-3">
          {block.items.map((item) => (
            <li key={item} className="flex items-start gap-3 text-[16px] leading-relaxed text-ink/80">
              <span aria-hidden="true" className="mt-2 size-2 shrink-0 border border-ink bg-lime" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      );
    case "steps":
      return (
        <ol className="mt-6 space-y-4">
          {block.items.map((item, i) => (
            <li
              key={item.title}
              className="flex gap-4 border-2 border-ink/10 bg-white p-5 transition-colors hover:border-ink/30"
            >
              <span className="grid size-10 shrink-0 place-items-center border-2 border-ink bg-ink font-mono text-sm font-bold text-lime tnum">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div>
                <h3 className="text-[17px] font-bold leading-snug">{item.title}</h3>
                <p className="mt-1.5 text-[15px] leading-relaxed text-muted">{item.text}</p>
              </div>
            </li>
          ))}
        </ol>
      );
    case "callout":
      return (
        <aside className="mt-8 border-2 border-ink bg-mist p-5 shadow-[5px_5px_0_0_var(--color-lime)] md:p-6">
          <p className="mb-2 font-mono text-[11px] font-bold uppercase tracking-widest text-navy">{block.title}</p>
          <p className="leading-relaxed text-ink/80">{block.text}</p>
        </aside>
      );
    case "table":
      return (
        <div className="mt-6 overflow-x-auto border-2 border-ink">
          <table className="w-full min-w-[560px] border-collapse text-[15px]">
            <thead>
              <tr className="bg-ink text-paper">
                {block.head.map((h) => (
                  <th key={h} scope="col" className="px-4 py-3 text-start font-bold">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {block.rows.map((row) => (
                <tr key={row[0]} className="border-t-2 border-ink/10 even:bg-mist/60">
                  {row.map((cell, ci) => (
                    <td
                      key={ci}
                      className={`px-4 py-3 align-top leading-relaxed ${
                        ci === 0 ? "font-bold text-ink" : "text-ink/75"
                      }`}
                    >
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    case "qa":
      return (
        <div className="mt-6 space-y-4">
          {block.items.map((item, qi) => (
            <div key={item.q} className="border-2 border-ink bg-white p-5 md:p-6">
              <div className="flex items-start gap-3">
                <span className="mt-0.5 shrink-0 font-mono text-[11px] font-bold text-muted tnum">
                  {t("blog.qaLabel")} {String(qi + 1).padStart(2, "0")}
                </span>
                <p className="text-[17px] font-bold leading-snug">{item.q}</p>
              </div>
              <ul className="mt-4 space-y-2">
                {item.options.map((opt, oi) => {
                  const ok = oi === item.answer;
                  return (
                    <li
                      key={opt}
                      className={`flex items-start gap-3 border-2 px-3 py-2.5 text-[15px] leading-relaxed ${
                        ok ? "border-ink bg-lime font-semibold text-ink" : "border-ink/10 text-ink/70"
                      }`}
                    >
                      <span
                        className={`grid size-6 shrink-0 place-items-center border font-mono text-[11px] font-bold ${
                          ok ? "border-ink bg-ink text-lime" : "border-ink/20"
                        }`}
                      >
                        {LETTERS[oi]}
                      </span>
                      <span className="flex-1">
                        {opt}
                        {ok && (
                          <span className="ms-2 inline-block border border-ink bg-paper px-1.5 py-0.5 font-mono text-[9px] font-bold uppercase tracking-wider">
                            ✓
                          </span>
                        )}
                      </span>
                    </li>
                  );
                })}
              </ul>
              <p className="mt-4 border-t-2 border-dashed border-ink/15 pt-3 text-[15px] leading-relaxed text-muted">
                <span className="font-bold text-ink">{t("blog.qaAnswer")} </span>
                {item.explain}
              </p>
            </div>
          ))}
        </div>
      );
    default:
      return null;
  }
}

function ArticleFaq({ items }) {
  const { t } = useLang();
  const [open, setOpen] = useState(0);
  if (!items?.length) return null;
  return (
    <section className="mt-14 border-t-2 border-ink/10 pt-10" aria-labelledby="article-faq-title">
      <h2 id="article-faq-title" className="flex items-start gap-3 text-[clamp(22px,2.6vw,28px)] font-extrabold leading-snug tracking-tight">
        <span aria-hidden="true" className="mt-1.5 h-5 w-2 shrink-0 border-2 border-ink bg-lime" />
        <span>{t("blog.faqTitle")}</span>
      </h2>
      <div className="mt-6 border-t-2 border-ink/10">
        {items.map((item, i) => {
          const isOpen = open === i;
          return (
            <div key={item.q} className={`border-b-2 transition-colors ${isOpen ? "border-ink/30" : "border-ink/10"}`}>
              <button
                id={`faq-btn-${i}`}
                type="button"
                onClick={() => setOpen(isOpen ? -1 : i)}
                aria-expanded={isOpen}
                aria-controls={`faq-panel-${i}`}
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
              {/* كل الأجوبة موجودة فـ DOM (للسيو) والارتفاع كيتحكم فيه motion */}
              <motion.div
                id={`faq-panel-${i}`}
                role="region"
                aria-labelledby={`faq-btn-${i}`}
                initial={false}
                animate={{ height: isOpen ? "auto" : 0, opacity: isOpen ? 1 : 0 }}
                transition={{ duration: 0.28 }}
                className="overflow-hidden"
              >
                <p className="pb-6 pe-9 leading-relaxed text-muted">{item.a}</p>
              </motion.div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

export function NotFoundPage() {
  const { t, lang, isAr } = useLang();
  return (
    <>
      <Navbar />
      <main className="flex min-h-[70vh] items-center bg-paper py-32">
        <div className="container-x text-center">
          <span className="font-mono text-6xl font-bold text-ink/15 tnum">404</span>
          <h1 className="mt-4 text-[clamp(28px,4vw,42px)] font-extrabold tracking-tight">{t("blog.notFoundTitle")}</h1>
          <p className="mx-auto mt-4 max-w-md leading-relaxed text-muted">{t("blog.notFoundText")}</p>
          <Link
            to={homePath(lang)}
            className="mt-8 inline-flex items-center gap-2 rounded-[10px] border-2 border-ink bg-lime px-6 py-3.5 font-bold text-ink shadow-[5px_5px_0_0_var(--color-ink)] transition-shadow hover:shadow-[7px_7px_0_0_var(--color-ink)]"
          >
            <Svg d={Icon.arrow} className={`size-4 ${isAr ? "" : "rotate-180"}`} />
            {t("blog.back")}
          </Link>
        </div>
      </main>
      <Footer />
      <WhatsAppCTA />
    </>
  );
}

export default function ArticlePage({ slug }) {
  const { t, lang, isAr } = useLang();
  const post = getPost(slug);
  if (!post) return <NotFoundPage />;

  const number = String(BLOG_POSTS.findIndex((p) => p.slug === post.slug) + 1).padStart(2, "0");
  const blocks = post.body[lang];
  const faq = post.faq[lang];
  const related = BLOG_POSTS.filter((p) => p.slug !== post.slug)
    .sort((a, b) => Number(b.category === post.category) - Number(a.category === post.category))
    .slice(0, 3);
  const date = formatPostDate(post.date, t("blog.months"));
  const home = homePath(lang);

  return (
    <>
      <Navbar />
      <main>
        <article>
          {/* Header */}
          <header className="relative overflow-hidden bg-navy pb-14 pt-32 text-paper">
            <div className="pointer-events-none absolute inset-0 grain opacity-[.22] mix-blend-overlay" />
            <div className="pointer-events-none absolute -end-40 -top-40 size-[560px] rounded-full bg-[radial-gradient(circle,rgba(60,103,255,.55),transparent_68%)]" />

            <div className="container-x relative">
              <nav aria-label="Breadcrumb" className="mb-7 flex flex-wrap items-center gap-2 font-mono text-[11px] text-paper/50">
                <Link to={home} className="transition-colors hover:text-lime">
                  {t("blog.home")}
                </Link>
                <span aria-hidden="true">/</span>
                <Link to={`${home}#blog`} className="transition-colors hover:text-lime">
                  {t("blog.label")}
                </Link>
                <span aria-hidden="true">/</span>
                <span className="max-w-[36ch] truncate text-lime">{post.title[lang]}</span>
              </nav>

              <div className="grid gap-10 lg:grid-cols-[1.05fr_.95fr] lg:items-center">
                <div>
                  <div className="mb-5 flex flex-wrap items-center gap-2.5">
                    <span className="bg-lime px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-ink">
                      {t(`blog.categories.${post.category}`)}
                    </span>
                    <span className="border border-paper/20 px-2.5 py-1 font-mono text-[10px] text-paper/65 tnum">
                      {date}
                    </span>
                    <span className="border border-paper/20 px-2.5 py-1 font-mono text-[10px] text-paper/65 tnum">
                      {t("blog.readTime", { n: post.readMinutes })}
                    </span>
                  </div>
                  <h1 className="text-[clamp(30px,4.4vw,52px)] font-extrabold leading-[1.14] tracking-tight">
                    {post.title[lang]}
                  </h1>
                  <p className="mt-5 max-w-xl text-lg leading-relaxed text-paper/65">{post.excerpt[lang]}</p>
                </div>

                <BlogCover
                  post={post}
                  number={number}
                  className="aspect-[16/10] w-full border-2 border-paper/15 shadow-[8px_8px_0_0_var(--color-lime)]"
                />
              </div>
            </div>
          </header>

          {/* Body */}
          <div className="bg-paper py-14 md:py-20">
            <div className="container-x grid gap-12 lg:grid-cols-[minmax(0,1fr)_300px]">
              <div className="min-w-0 max-w-[780px]">
                <div>
                  {blocks.map((block, i) => (
                    <BodyBlock key={`${block.type}-${i}`} block={block} />
                  ))}
                </div>

                <ArticleFaq items={faq} />
              </div>

              <aside className="lg:sticky lg:top-28 lg:self-start">
                <div className="border-2 border-ink bg-ink p-6 text-paper shadow-[6px_6px_0_0_var(--color-lime)]">
                  <span className="font-mono text-[10px] tracking-[0.2em] text-lime/70">MARBOUH / AUTO-ÉCOLE</span>
                  <h2 className="mt-3 text-2xl font-extrabold leading-snug">{t("blog.ctaTitle")}</h2>
                  <p className="mt-3 text-sm leading-relaxed text-paper/65">{t("blog.ctaText")}</p>
                  <WaButton
                    href={waLink(t("blog.wa", { title: post.title[lang] }))}
                    variant="lime"
                    size="sm"
                    className="mt-6 w-full"
                  >
                    {t("blog.ctaBook")}
                  </WaButton>
                  <Link
                    to={`${home}#blog`}
                    className="mt-4 flex items-center justify-center gap-2 text-sm font-semibold text-paper/60 transition-colors hover:text-lime"
                  >
                    <Svg d={Icon.arrow} className={`size-4 ${isAr ? "" : "rotate-180"}`} />
                    {t("blog.back")}
                  </Link>
                </div>
              </aside>
            </div>
          </div>

          {/* Related */}
          <section className="bg-mist py-20" aria-labelledby="related-title">
            <div className="container-x">
              <div className="mb-9 flex items-end justify-between gap-4">
                <h2 id="related-title" className="text-[clamp(24px,3vw,34px)] font-extrabold tracking-tight">
                  {t("blog.relatedTitle")}
                </h2>
                <span className="mb-1 hidden font-mono text-[10px] tracking-[0.22em] text-muted sm:inline">
                  MARBOUH · BLOG
                </span>
              </div>
              <motion.div variants={stagger(0.08)} initial="hidden" animate="show" className="grid gap-6 md:grid-cols-3">
                {related.map((item) => (
                  <PostCard key={item.slug} post={item} />
                ))}
              </motion.div>
            </div>
          </section>
        </article>
      </main>
      <Footer />
      <WhatsAppCTA />
    </>
  );
}
