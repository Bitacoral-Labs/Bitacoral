import type { ReactNode } from "react";
import type { NavigationContent } from "../content/landingContent";
import { sectionIds } from "../content/sectionIds";
import OpeningLogo from "./OpeningLogo";

type MainNavigationProps = {
  content: NavigationContent;
  languageSwitch: ReactNode;
};

function MainNavigation({ content, languageSwitch }: MainNavigationProps) {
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
      <ul className="opening-navigation language-change-text hidden gap-7 lg:flex">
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
        {languageSwitch}
        <a
          href={`#${sectionIds.waitlist}`}
          className="hidden h-12 min-w-40 items-center justify-center rounded-full bg-brand-subtle px-5.5 font-semibold text-brand transition active:scale-97 md:flex"
        >
          <span className="language-change-text">{content.waitlistText}</span>
        </a>
      </div>
    </nav>
  );
}

export default MainNavigation;
