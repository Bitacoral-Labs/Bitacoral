import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import type { Language } from "./content/landingContent";
import "./index.css";

const pageLanguage: Language = document.documentElement.lang === "en" ? "en" : "es";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App language={pageLanguage} />
  </StrictMode>,
);
