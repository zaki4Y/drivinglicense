// =============================================================
//  Prerender: HTML ثابت لكل route (AR + FR) + sitemap + robots
//  كيتشغل من بعد build client و build SSR:
//    vite build
//    vite build --ssr src/entry-server.jsx --outDir dist-ssr
//    node scripts/prerender.mjs
// =============================================================

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { loadEnv } from "vite";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, "..");
const dist = path.join(root, "dist");
const ssrDir = path.join(root, "dist-ssr");

/* VITE_SITE_URL من .env / environment (خاصو يكون محطوط قبل build باش يدخل فالـ SSR bundle) */
const env = loadEnv("production", root, "VITE_");
if (!process.env.VITE_SITE_URL && env.VITE_SITE_URL) process.env.VITE_SITE_URL = env.VITE_SITE_URL;

const { render, routes } = await import("../dist-ssr/entry-server.js");
const { SITE_URL } = await import("../src/site.js");
const { BLOG_POSTS, postPath } = await import("../src/content/blog.js");

const template = fs.readFileSync(path.join(dist, "index.html"), "utf8");

/* Remove the dev fallback title/description so each page injects its own */
const base = template
  .replace(/<title>[\s\S]*?<\/title>\s*/i, "")
  .replace(/<meta\s+name="description"[\s\S]*?\/?>\s*/i, "");

function injectHead(html, head) {
  if (html.includes("<!--app-head-->")) return html.replace("<!--app-head-->", head);
  return html.replace("</head>", `${head}\n  </head>`);
}

const langOf = (route) => (route === "/fr" || route.startsWith("/fr/") ? "fr" : "ar");

function outputFile(route) {
  const clean = route.replace(/^\/+|\/+$/g, "");
  return clean ? path.join(dist, ...clean.split("/"), "index.html") : path.join(dist, "index.html");
}

for (const route of routes) {
  const { html, head } = render(route);
  const lang = langOf(route);
  let page = base.replace(
    /<html\s+lang="[^"]*"\s+dir="[^"]*">/i,
    `<html lang="${lang}" dir="${lang === "ar" ? "rtl" : "ltr"}">`
  );
  page = injectHead(page, head);
  page = page.replace(/<div id="root">\s*<\/div>/, () => `<div id="root">${html}</div>`);

  const file = outputFile(route);
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, page);
  console.log(`  prerendered ${route} -> ${path.relative(root, file)}`);
}

/* ---------- 404.html (Vercel custom 404, not in sitemap) ----------
   Vercel serves this same file for every unknown URL (/xyz and /fr/xyz alike),
   so #root stays empty and the client mounts the page in the right language
   (AR or FR) instead of hydrating a mismatched AR render on /fr/... paths. */
{
  const { head } = render("/404");
  let page = base.replace(
    /<html\s+lang="[^"]*"\s+dir="[^"]*">/i,
    `<html lang="ar" dir="rtl">`
  );
  page = injectHead(page, head);
  fs.writeFileSync(path.join(dist, "404.html"), page);
  console.log("  prerendered 404 -> dist/404.html (client-rendered, noindex)");
}

/* ---------- sitemap.xml ---------- */
const escXml = (s) =>
  String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

const abs = (route) => `${SITE_URL}${route}`;
const newest = [...BLOG_POSTS].sort((a, b) => (a.date < b.date ? 1 : -1))[0]?.date;

const pairs = [
  { ar: "/", fr: "/fr", lastmod: newest },
  ...BLOG_POSTS.map((post) => ({
    ar: postPath("ar", post.slug),
    fr: postPath("fr", post.slug),
    lastmod: post.date,
  })),
];

const urlEntries = [];
for (const pair of pairs) {
  for (const site of ["ar", "fr"]) {
    const loc = abs(pair[site]);
    urlEntries.push(
      [
        "  <url>",
        `    <loc>${escXml(loc)}</loc>`,
        ...(pair.lastmod ? [`    <lastmod>${pair.lastmod}</lastmod>`] : []),
        `    <xhtml:link rel="alternate" hreflang="ar" href="${escXml(abs(pair.ar))}" />`,
        `    <xhtml:link rel="alternate" hreflang="fr" href="${escXml(abs(pair.fr))}" />`,
        `    <xhtml:link rel="alternate" hreflang="x-default" href="${escXml(abs(pair.ar))}" />`,
        "  </url>",
      ].join("\n")
    );
  }
}

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urlEntries.join("\n")}
</urlset>
`;
fs.writeFileSync(path.join(dist, "sitemap.xml"), sitemap);

fs.writeFileSync(
  path.join(dist, "robots.txt"),
  `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`
);

console.log(`  sitemap.xml (${routes.length} pages) + robots.txt`);
console.log(`  SITE_URL = ${SITE_URL}`);

/* Clean the temporary SSR bundle */
if (fs.existsSync(ssrDir)) fs.rmSync(ssrDir, { recursive: true, force: true });
