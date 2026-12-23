import type { MouseEvent } from "react";
import type { Language } from "../content/landingContent";
import { languagePages, languages } from "../content/languagePages";

type LanguageSwitchProps = {
  selectedLanguage: Language;
  onSelect: (language: Language) => void;
};

function LanguageSwitch({ selectedLanguage, onSelect }: LanguageSwitchProps) {
  function handleClick(event: MouseEvent, language: Language) {
    const opensInNewTab = event.metaKey || event.ctrlKey || event.shiftKey;
    if (opensInNewTab) return;

    event.preventDefault();
    onSelect(language);
  }

  return (
    <div className="relative rounded-full border border-white/35 p-0.75 text-sm font-semibold">
      <span
        aria-hidden="true"
        className={`language-thumb absolute h-9 w-11 rounded-full bg-white shadow-md ${
          selectedLanguage === "en" ? "translate-x-full" : ""
        }`}
      />
      <ul className="relative flex">
        {languages.map((language) => {
          const { path, name, shortName } = languagePages[language];
          const isSelected = language === selectedLanguage;

          return (
            <li key={language}>
              <a
                href={path}
                hrefLang={language}
                lang={language}
                aria-label={`${shortName} (${name})`}
                aria-current={isSelected ? "page" : undefined}
                onClick={(event) => handleClick(event, language)}
                className={`flex h-9 w-11 items-center justify-center rounded-full transition-colors duration-300 ${
                  isSelected ? "text-brand" : "text-white/75"
                }`}
              >
                {shortName}
              </a>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export default LanguageSwitch;
