import type { Language } from "../content/landingContent";

type LanguagePage = {
  language: Language;
  shortName: string;
  name: string;
  path: string;
};

const languagePages: LanguagePage[] = [
  { language: "es", shortName: "ES", name: "Español", path: "/" },
  { language: "en", shortName: "EN", name: "English", path: "/en/" },
];

type LanguageSwitchProps = {
  currentLanguage: Language;
};

function LanguageSwitch({ currentLanguage }: LanguageSwitchProps) {
  return (
    <ul className="flex rounded-full border border-white/35 p-0.75 text-sm font-semibold">
      {languagePages.map(({ language, shortName, name, path }) => {
        const isCurrent = language === currentLanguage;

        return (
          <li key={language} className="relative">
            {isCurrent && (
              <span
                aria-hidden="true"
                className="language-thumb absolute inset-0 rounded-full bg-white shadow-md"
              />
            )}
            <a
              href={path}
              hrefLang={language}
              lang={language}
              aria-label={name}
              style={{ viewTransitionName: `language-${language}` }}
              aria-current={isCurrent ? "page" : undefined}
              className={`relative flex h-9 w-11 items-center justify-center ${
                isCurrent ? "text-brand" : "text-white/75"
              }`}
            >
              {shortName}
            </a>
          </li>
        );
      })}
    </ul>
  );
}

export default LanguageSwitch;
