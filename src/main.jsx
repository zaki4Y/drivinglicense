import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import { MotionConfig } from "motion/react";
import { LangProvider } from "./i18n";
import { RouterProvider } from "./router";
import App from "./App.jsx";
import "./index.css";

const tree = (
  <StrictMode>
    <MotionConfig reducedMotion="never">
      <RouterProvider>
        <LangProvider>
          <App />
        </LangProvider>
      </RouterProvider>
    </MotionConfig>
  </StrictMode>
);

const rootEl = document.getElementById("root");
/* Prerendered pages have HTML inside #root: hydrate them. Dev server: mount fresh. */
if (rootEl.hasChildNodes()) hydrateRoot(rootEl, tree);
else createRoot(rootEl).render(tree);
