import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import App from "./App";
import type { Language } from "./content/landingContent";
import "./index.css";

const pageLanguage: Language =
  document.documentElement.lang === "en" ? "en" : "es";

const rootElement = document.getElementById("root")!;

const page = (
  <StrictMode>
    <App initialLanguage={pageLanguage} />
  </StrictMode>
);

if (rootElement.hasChildNodes()) {
  hydrateRoot(rootElement, page);
} else {
  createRoot(rootElement).render(page);
}
