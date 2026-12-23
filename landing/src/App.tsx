import AnswerSection from "./components/AnswerSection";
import ArchitectureSection from "./components/ArchitectureSection";
import FlowSection from "./components/FlowSection";
import Footer from "./components/Footer";
import Hero from "./components/Hero";
import LanguageSwitch from "./components/LanguageSwitch";
import MainNavigation from "./components/MainNavigation";
import PrivacySection from "./components/PrivacySection";
import ProjectsSection from "./components/ProjectsSection";
import QuestionsSection from "./components/QuestionsSection";
import TechnologySection from "./components/TechnologySection";
import WaitlistSection from "./components/WaitlistSection";
import { landingContent, type Language } from "./content/landingContent";
import { useLanguageChange } from "./hooks/useLanguageChange";
import { useRevealOnScroll } from "./hooks/useRevealOnScroll";

type AppProps = {
  initialLanguage: Language;
};

function App({ initialLanguage }: AppProps) {
  const { selectedLanguage, textLanguage, textPhase, selectLanguage } =
    useLanguageChange(initialLanguage);
  const content = landingContent[textLanguage];

  useRevealOnScroll();

  return (
    <div
      data-text-phase={textPhase}
      className="min-h-screen bg-canvas p-4 text-ink"
    >
      <main>
        <Hero
          content={content.hero}
          navigation={
            <MainNavigation
              content={content.navigation}
              languageSwitch={
                <LanguageSwitch
                  selectedLanguage={selectedLanguage}
                  onSelect={selectLanguage}
                />
              }
            />
          }
          waitlistFormContent={content.waitlist.form}
          language={textLanguage}
        />
        <AnswerSection content={content.answer} />
        <FlowSection
          content={content.flow}
          tourToggleContent={content.tourToggle}
        />
        <ProjectsSection content={content.projects} />
        <PrivacySection content={content.privacy} />
        <ArchitectureSection
          content={content.architecture}
          tourToggleContent={content.tourToggle}
        />
        <TechnologySection content={content.technology} />
        <QuestionsSection content={content.questions} />
        <WaitlistSection content={content.waitlist} language={textLanguage} />
      </main>
      <Footer content={content.footer} />
    </div>
  );
}

export default App;
