import { useState } from "react";
import { motion } from "motion/react";
import { SectionHead, Svg, Icon, fadeUp, stagger } from "./ui";
import BlogCover from "./BlogCover";
import { useLang } from "../i18n";
import { Link } from "../router";
import { BLOG_POSTS, CATEGORIES, formatPostDate, postPath } from "../content/blog";

export function PostMeta({ post, className = "" }) {
  const { t } = useLang();
  return (
    <div className={`flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[11px] tnum ${className}`}>
      <span>{formatPostDate(post.date, t("blog.months"))}</span>
      <span aria-hidden="true">·</span>
      <span>{t("blog.readTime", { n: post.readMinutes })}</span>
    </div>
  );
}

export function PostCard({ post }) {
  const { t, lang, isAr } = useLang();
  const number = String(BLOG_POSTS.indexOf(post) + 1).padStart(2, "0");
  return (
    <motion.div variants={fadeUp} className="h-full">
      <Link
        to={postPath(lang, post.slug)}
        className="group flex h-full flex-col border-2 border-ink/12 bg-white transition-all duration-200 hover:-translate-y-1 hover:border-ink hover:shadow-[6px_6px_0_0_var(--color-ink)]"
      >
        <BlogCover post={post} number={number} className="aspect-[16/10] w-full shrink-0" />
        <div className="flex flex-1 flex-col p-5 md:p-6">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <span className="border border-ink/20 bg-mist px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-ink">
              {t(`blog.categories.${post.category}`)}
            </span>
            <PostMeta post={post} className="text-muted" />
          </div>
          <h3 className="text-[19px] font-extrabold leading-snug tracking-tight transition-colors group-hover:text-navy">
            {post.title[lang]}
          </h3>
          <p className="mt-2.5 line-clamp-3 text-[15px] leading-relaxed text-muted">{post.excerpt[lang]}</p>
          <span className="mt-auto flex items-center gap-2 pt-5 text-sm font-bold text-navy">
            {t("blog.readMore")}
            <Svg
              d={Icon.arrow}
              className={`size-4 transition-transform duration-200 group-hover:translate-x-0.5 ${
                isAr ? "" : "rotate-180"
              }`}
            />
          </span>
        </div>
      </Link>
    </motion.div>
  );
}

function FeaturedCard({ post }) {
  const { t, lang } = useLang();
  const number = String(BLOG_POSTS.indexOf(post) + 1).padStart(2, "0");
  return (
    <motion.div variants={fadeUp}>
      <Link
        to={postPath(lang, post.slug)}
        className="group grid overflow-hidden border-2 border-ink bg-navy text-paper shadow-[8px_8px_0_0_var(--color-lime)] transition-shadow duration-200 hover:shadow-[10px_10px_0_0_var(--color-blue)] lg:grid-cols-[1.08fr_.92fr]"
      >
        <div className="flex flex-col justify-center p-7 md:p-10">
          <div className="mb-4 flex flex-wrap items-center gap-2">
            <span className="bg-lime px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-ink">
              {t("blog.featured")}
            </span>
            <span className="border border-paper/25 px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-paper/75">
              {t(`blog.categories.${post.category}`)}
            </span>
          </div>
          <h3 className="text-[clamp(24px,3vw,36px)] font-extrabold leading-[1.2] tracking-tight transition-colors group-hover:text-lime">
            {post.title[lang]}
          </h3>
          <p className="mt-4 max-w-xl leading-relaxed text-paper/65">{post.excerpt[lang]}</p>
          <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t-2 border-dashed border-paper/15 pt-5">
            <PostMeta post={post} className="text-paper/55" />
            <span className="flex items-center gap-2 text-sm font-bold text-lime">
              {t("blog.readMore")}
              <Svg d={Icon.arrow} className={`size-4 transition-transform duration-200 ${lang === "ar" ? "" : "rotate-180"}`} />
            </span>
          </div>
        </div>
        <BlogCover
          post={post}
          number={number}
          className="min-h-[220px] border-t-2 border-paper/10 lg:min-h-[360px] lg:border-s-2 lg:border-t-0"
        />
      </Link>
    </motion.div>
  );
}

export default function Blog() {
  const { t } = useLang();
  const [filter, setFilter] = useState("all");
  const categories = Object.keys(CATEGORIES).filter((key) => BLOG_POSTS.some((p) => p.category === key));
  const filtered = filter === "all" ? BLOG_POSTS : BLOG_POSTS.filter((p) => p.category === filter);
  const showFeatured = filter === "all";
  const post = filtered[0];
  const rest = showFeatured ? filtered.slice(1) : filtered;

  return (
    <section id="blog" className="relative bg-paper py-24 md:py-32">
      <div className="container-x">
        <div className="mb-10 flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHead n="06" label={t("blog.label")} title={t("blog.title")} lead={t("blog.lead")} className="mb-0" />
          <div className="flex flex-wrap gap-2" role="group" aria-label={t("blog.label")}>
            {[["all", t("blog.all")], ...categories.map((key) => [key, t(`blog.categories.${key}`)])].map(([key, label]) => {
              const active = filter === key;
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => setFilter(key)}
                  aria-pressed={active}
                  className={`min-h-10 border-2 px-4 py-2 text-sm font-semibold transition-colors ${
                    active
                      ? "border-ink bg-ink text-lime"
                      : "border-ink/15 bg-white text-ink hover:border-ink/50"
                  }`}
                >
                  {label}
                </button>
              );
            })}
          </div>
        </div>

        <motion.div key={filter} variants={stagger(0.08)} initial="hidden" animate="show" className="space-y-6">
          {showFeatured && post && <FeaturedCard post={post} />}
          {rest.length > 0 && (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {rest.map((item) => (
                <PostCard key={item.slug} post={item} />
              ))}
            </div>
          )}
        </motion.div>
      </div>
    </section>
  );
}
