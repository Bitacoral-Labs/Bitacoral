import { StrictMode } from "react";
import { renderToString } from "react-dom/server";
import App from "./App";
import type { Language } from "./content/landingContent";

export function renderPage(language: Language): string {
  return renderToString(
    <StrictMode>
      <App initialLanguage={language} />
    </StrictMode>,
  );
}
