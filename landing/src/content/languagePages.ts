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
    title: "Bitacoral · Tus gastos, como tú los dices",
  },
  en: {
    shortName: "EN",
    name: "English",
    path: "/en/",
    title: "Bitacoral · Your expenses, the way you say them",
  },
};

export const languages: Language[] = ["es", "en"];
