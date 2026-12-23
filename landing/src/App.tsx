import AnswerSection from "./components/AnswerSection";
import ArchitectureSection from "./components/ArchitectureSection";
import FlowSection from "./components/FlowSection";
import Footer from "./components/Footer";
import Hero from "./components/Hero";
import PrivacySection from "./components/PrivacySection";
import ProjectsSection from "./components/ProjectsSection";
import QuestionsSection from "./components/QuestionsSection";
import TechnologySection from "./components/TechnologySection";
import WaitlistSection from "./components/WaitlistSection";
import { landingContent, type Language } from "./content/landingContent";
import { useRevealOnScroll } from "./hooks/useRevealOnScroll";

type AppProps = {
  language: Language;
};

function App({ language }: AppProps) {
  const content = landingContent[language];

  useRevealOnScroll();

  return (
    <div className="min-h-screen bg-canvas p-4 text-ink">
      <main>
        <Hero
          content={content.hero}
          navigationContent={content.navigation}
          waitlistFormContent={content.waitlist.form}
          language={language}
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
        <WaitlistSection content={content.waitlist} language={language} />
      </main>
      <Footer content={content.footer} />
    </div>
  );
}

export default App;
