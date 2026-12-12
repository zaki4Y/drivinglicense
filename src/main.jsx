import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { MotionConfig } from "motion/react";
import { LangProvider } from "./i18n";
import App from "./App.jsx";
import "./index.css";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <MotionConfig reducedMotion="never">
      <LangProvider>
        <App />
      </LangProvider>
    </MotionConfig>
  </StrictMode>
);
