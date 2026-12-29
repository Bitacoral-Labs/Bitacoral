import type { Language } from "./landingContent";

type LanguagePage = {
  shortName: string;
  name: string;
  path: string;
  title: string;
};

// Each title is the same as the <title> of its HTML file.
export const languagePages: Record<Language, LanguagePage> = {
  es: {
    shortName: "ES",
    name: "Español",
    path: "/",
    title: "Bitacoral · Anota tus gastos y ve si te alcanza",
  },
  en: {
    shortName: "EN",
    name: "English",
    path: "/en/",
    title: "Bitacoral · Write what you spend and see if it lasts",
  },
};

export const languages: Language[] = ["es", "en"];
