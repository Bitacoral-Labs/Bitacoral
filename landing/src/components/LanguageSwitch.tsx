import type { Language } from "../content/landingContent";

type LanguageSwitchProps = {
  currentLanguage: Language;
};

type LanguagePage = {
  language: Language;
  name: string;
  path: string;
};

const otherLanguagePage: Record<Language, LanguagePage> = {
  es: { language: "en", name: "English", path: "/en/" },
  en: { language: "es", name: "Español", path: "/" },
};

function LanguageSwitch({ currentLanguage }: LanguageSwitchProps) {
  const otherPage = otherLanguagePage[currentLanguage];

  return (
    <a
      href={otherPage.path}
      hrefLang={otherPage.language}
      lang={otherPage.language}
      className="inline-flex h-11 items-center rounded-full border border-white/40 px-5 font-medium"
    >
      {otherPage.name}
    </a>
  );
}

export default LanguageSwitch;
