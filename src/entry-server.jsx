import { renderToString } from "react-dom/server";
import { MotionConfig } from "motion/react";
import { RouterProvider, parseRoute } from "./router";
import { LangProvider } from "./i18n";
import { buildSeo, renderHeadTags } from "./seo";
import { BLOG_POSTS } from "./content/blog";
import App from "./App.jsx";

export const routes = [
  "/",
  "/fr",
  ...BLOG_POSTS.map((p) => `/blog/${p.slug}`),
  ...BLOG_POSTS.map((p) => `/fr/blog/${p.slug}`),
];

export function render(url) {
  const html = renderToString(
    <MotionConfig reducedMotion="never">
      <RouterProvider initialPath={url}>
        <LangProvider>
          <App />
        </LangProvider>
      </RouterProvider>
    </MotionConfig>
  );
  const head = renderHeadTags(buildSeo(parseRoute(url)));
  return { html, head };
}
