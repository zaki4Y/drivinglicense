import { useEffect } from "react";
import { SITE } from "./config";
import { SITE_URL } from "./site";
import ar from "./locales/ar";
import fr from "./locales/fr";
import { CATEGORIES, getPost, homePath, postPath } from "./content/blog";

const DICT = { ar, fr };
const abs = (path) => `${SITE_URL}${path}`;

function schoolLd() {
  return {
    "@context": "https://schema.org",
    "@type": "DrivingSchool",
    "@id": `${SITE_URL}/#school`,
    name: SITE.fullName.fr,
    alternateName: SITE.fullName.ar,
    url: `${SITE_URL}/`,
    telephone: SITE.phoneLink,
    address: {
      "@type": "PostalAddress",
      streetAddress: SITE.address.fr,
      addressLocality: "Casablanca",
      addressCountry: "MA",
    },
    areaServed: "Casablanca",
    sameAs: [SITE.facebook, SITE.instagram].filter(Boolean),
  };
}

export function buildSeo(route) {
  if (route.name === "article") {
    const post = getPost(route.slug);
    if (post) {
      const lang = route.lang;
      const path = postPath(lang, post.slug);
      return {
        title: post.metaTitle[lang],
        description: post.metaDescription[lang],
        canonical: abs(path),
        alternates: {
          ar: abs(postPath("ar", post.slug)),
          fr: abs(postPath("fr", post.slug)),
          xDefault: abs(postPath("ar", post.slug)),
        },
        locale: lang === "fr" ? "fr_FR" : "ar_MA",
        type: "article",
        jsonLd: [
          {
            "@context": "https://schema.org",
            "@type": "BlogPosting",
            headline: post.title[lang],
            description: post.metaDescription[lang],
            inLanguage: lang === "fr" ? "fr" : "ar",
            datePublished: post.date,
            dateModified: post.date,
            mainEntityOfPage: { "@type": "WebPage", "@id": abs(path) },
            author: { "@type": "Organization", name: "Auto-école Marbouh", url: `${SITE_URL}/` },
            publisher: { "@type": "Organization", name: "Auto-école Marbouh", url: `${SITE_URL}/` },
            articleSection: CATEGORIES[post.category][lang],
            keywords: post.keywords[lang].join(", "),
          },
          {
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: lang === "fr" ? "Accueil" : "الرئيسية", item: abs(homePath(lang)) },
              { "@type": "ListItem", position: 2, name: lang === "fr" ? "Blog" : "المدونة", item: abs(homePath(lang)) + "#blog" },
              { "@type": "ListItem", position: 3, name: post.title[lang], item: abs(path) },
            ],
          },
          {
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: post.faq[lang].map(({ q, a }) => ({
              "@type": "Question",
              name: q,
              acceptedAnswer: { "@type": "Answer", text: a },
            })),
          },
        ],
      };
    }
  }

  if (route.name === "home") {
    const lang = route.lang;
    const dict = DICT[lang];
    return {
      title: dict.meta.title,
      description: dict.meta.description,
      canonical: abs(homePath(lang)),
      alternates: {
        ar: abs("/"),
        fr: abs("/fr"),
        xDefault: abs("/"),
      },
      locale: lang === "fr" ? "fr_FR" : "ar_MA",
      type: "website",
      jsonLd: [schoolLd()],
    };
  }

  const lang = route.path && route.path.startsWith("/fr") ? "fr" : "ar";
  const nf = DICT[lang].notFound;
  return {
    title: nf.seoTitle,
    description: nf.seoDescription,
    canonical: "",
    alternates: null,
    locale: lang === "fr" ? "fr_FR" : "ar_MA",
    type: "website",
    noindex: true,
    jsonLd: [],
  };
}

const esc = (s) =>
  String(s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

/* Static head tags injected by the prerender script */
export function renderHeadTags(seo) {
  const tags = [];
  tags.push(`<title>${esc(seo.title)}</title>`);
  if (seo.description) tags.push(`<meta name="description" content="${esc(seo.description)}" />`);
  if (seo.noindex) tags.push(`<meta name="robots" content="noindex" />`);
  if (seo.canonical) tags.push(`<link rel="canonical" href="${esc(seo.canonical)}" />`);
  if (seo.alternates) {
    tags.push(`<link rel="alternate" hreflang="ar" href="${esc(seo.alternates.ar)}" />`);
    tags.push(`<link rel="alternate" hreflang="fr" href="${esc(seo.alternates.fr)}" />`);
    tags.push(`<link rel="alternate" hreflang="x-default" href="${esc(seo.alternates.xDefault)}" />`);
  }
  tags.push(`<meta property="og:type" content="${seo.type === "article" ? "article" : "website"}" />`);
  tags.push(`<meta property="og:site_name" content="Auto-école Marbouh" />`);
  tags.push(`<meta property="og:locale" content="${seo.locale}" />`);
  tags.push(`<meta property="og:title" content="${esc(seo.title)}" />`);
  if (seo.description) tags.push(`<meta property="og:description" content="${esc(seo.description)}" />`);
  if (seo.canonical) tags.push(`<meta property="og:url" content="${esc(seo.canonical)}" />`);
  tags.push(`<meta name="twitter:card" content="summary" />`);
  tags.push(`<meta name="twitter:title" content="${esc(seo.title)}" />`);
  if (seo.description) tags.push(`<meta name="twitter:description" content="${esc(seo.description)}" />`);
  if (seo.jsonLd?.length) {
    const json = JSON.stringify(seo.jsonLd).replace(/</g, "\\u003c");
    tags.push(`<script type="application/ld+json" data-seo-jsonld>${json}</script>`);
  }
  return tags.join("\n    ");
}

/* Client-side head updates on navigation / language switch */
function upsertMeta(attr, key, content) {
  let el = document.head.querySelector(`meta[${attr}="${key}"]`);
  if (content == null || content === "") {
    el?.remove();
    return;
  }
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
}

export function applySeo(seo) {
  if (typeof document === "undefined") return;
  document.title = seo.title;
  upsertMeta("name", "description", seo.description);
  upsertMeta("name", "robots", seo.noindex ? "noindex" : null);
  upsertMeta("property", "og:type", seo.type === "article" ? "article" : "website");
  upsertMeta("property", "og:site_name", "Auto-école Marbouh");
  upsertMeta("property", "og:locale", seo.locale);
  upsertMeta("property", "og:title", seo.title);
  upsertMeta("property", "og:description", seo.description);
  upsertMeta("property", "og:url", seo.canonical || null);
  upsertMeta("name", "twitter:card", "summary");
  upsertMeta("name", "twitter:title", seo.title);
  upsertMeta("name", "twitter:description", seo.description);

  let canonical = document.head.querySelector('link[rel="canonical"]');
  if (seo.canonical) {
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.setAttribute("rel", "canonical");
      document.head.appendChild(canonical);
    }
    canonical.setAttribute("href", seo.canonical);
  } else {
    canonical?.remove();
  }

  document.head.querySelectorAll('link[rel="alternate"][hreflang]').forEach((el) => el.remove());
  if (seo.alternates) {
    Object.entries(seo.alternates).forEach(([hreflang, href]) => {
      const link = document.createElement("link");
      link.setAttribute("rel", "alternate");
      link.setAttribute("hreflang", hreflang === "xDefault" ? "x-default" : hreflang);
      link.setAttribute("href", href);
      document.head.appendChild(link);
    });
  }

  document.head.querySelectorAll("script[data-seo-jsonld]").forEach((el) => el.remove());
  if (seo.jsonLd?.length) {
    const script = document.createElement("script");
    script.type = "application/ld+json";
    script.setAttribute("data-seo-jsonld", "");
    script.textContent = JSON.stringify(seo.jsonLd);
    document.head.appendChild(script);
  }
}

export function useSeo(route) {
  useEffect(() => {
    applySeo(buildSeo(route));
  }, [route.name, route.lang, route.slug, route.path]);
}
