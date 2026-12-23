import { useEffect, useState } from "react";
import type { Language } from "../content/landingContent";
import { languagePages } from "../content/languagePages";

type TextPhase = "still" | "leaving" | "entering";

const leavingTimeInMilliseconds = 200;

export function useLanguageChange(initialLanguage: Language) {
  // The switch moves right away; the text waits until the old one has left.
  const [selectedLanguage, setSelectedLanguage] = useState(initialLanguage);
  const [textLanguage, setTextLanguage] = useState(initialLanguage);
  const [textPhase, setTextPhase] = useState<TextPhase>("still");

  useEffect(
    function replaceTextWhenItHasLeft() {
      if (textPhase !== "leaving") return;

      const timeoutId = setTimeout(() => {
        setTextLanguage(selectedLanguage);
        setTextPhase("entering");
        updatePageLanguage(selectedLanguage);
      }, leavingTimeInMilliseconds);

      return () => clearTimeout(timeoutId);
    },
    [textPhase, selectedLanguage],
  );

  function selectLanguage(language: Language) {
    if (language === selectedLanguage) return;
    setSelectedLanguage(language);
    setTextPhase("leaving");
  }

  return { selectedLanguage, textLanguage, textPhase, selectLanguage };
}

function updatePageLanguage(language: Language) {
  const { path, title } = languagePages[language];

  document.documentElement.lang = language;
  document.title = title;
  history.replaceState(null, "", path);
}
