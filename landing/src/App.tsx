import AnswerSection from "./components/AnswerSection";
import ArchitectureSection from "./components/ArchitectureSection";
import FlowSection from "./components/FlowSection";
import Hero from "./components/Hero";
import Logo from "./components/Logo";
import PrivacySection from "./components/PrivacySection";
import ProjectsSection from "./components/ProjectsSection";
import TechnologySection from "./components/TechnologySection";
import { landingContent, type Language } from "./content/landingContent";

type AppProps = {
  language: Language;
};

function App({ language }: AppProps) {
  const content = landingContent[language];

  return (
    <div className="min-h-screen bg-canvas p-4 text-ink">
      <main>
        <Hero content={content.hero} language={language} />
        <AnswerSection content={content.answer} />
        <FlowSection content={content.flow} />
        <ProjectsSection content={content.projects} />
        <PrivacySection content={content.privacy} />
        <ArchitectureSection content={content.architecture} />
        <TechnologySection content={content.technology} />
      </main>
      <footer className="px-6 py-10">
        <Logo background="light" />
      </footer>
    </div>
  );
}

export default App;
