import type { Language, NavigationContent } from "../content/landingContent";
import { sectionIds } from "../content/sectionIds";
import LanguageSwitch from "./LanguageSwitch";
import OpeningLogo from "./OpeningLogo";

type MainNavigationProps = {
  content: NavigationContent;
  language: Language;
};

function MainNavigation({ content, language }: MainNavigationProps) {
  const sectionLinks = [
    { sectionId: sectionIds.howItWorks, text: content.howItWorksText },
    { sectionId: sectionIds.projects, text: content.projectsText },
    { sectionId: sectionIds.underTheHood, text: content.underTheHoodText },
    { sectionId: sectionIds.questions, text: content.questionsText },
  ];

  return (
    <nav
      aria-label={content.label}
      className="flex items-center gap-4 lg:gap-14"
    >
      <OpeningLogo />
      <ul className="opening-navigation hidden gap-7 lg:flex">
        {sectionLinks.map(({ sectionId, text }) => (
          <li key={sectionId}>
            <a
              href={`#${sectionId}`}
              className="block py-3 font-medium text-white/85 hover:text-white"
            >
              {text}
            </a>
          </li>
        ))}
      </ul>
      <div className="opening-navigation ml-auto flex items-center gap-3">
        <LanguageSwitch currentLanguage={language} />
        <a
          href={`#${sectionIds.waitlist}`}
          className="hidden h-12 items-center rounded-full bg-brand-subtle px-5.5 font-semibold text-brand transition active:scale-97 md:flex"
        >
          {content.waitlistText}
        </a>
      </div>
    </nav>
  );
}

export default MainNavigation;
