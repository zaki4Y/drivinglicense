// =============================================================
//  الدومين الرسمي ديال الموقع (للـ canonical، hreflang، JSON-LD و sitemap).
//  بدلو هنا ولا حط VITE_SITE_URL فـ .env / فإعدادات Vercel قبل الـ build.
//  بلا / فالأخير.
// =============================================================

const fromVite =
  typeof import.meta !== "undefined" && import.meta.env ? import.meta.env.VITE_SITE_URL : "";
const fromNode =
  typeof process !== "undefined" && process.env ? process.env.VITE_SITE_URL : "";

export const SITE_URL = String(fromVite || fromNode || "https://autoecolemarbouh.org").replace(/\/+$/, "");
