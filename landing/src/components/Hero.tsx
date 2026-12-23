import homeScreen from "../assets/screens/home.png";
import type {
  HeroContent,
  Language,
  NavigationContent,
  WaitlistFormContent,
} from "../content/landingContent";
import HeroFacts from "./HeroFacts";
import MainNavigation from "./MainNavigation";
import PhoneScreen from "./PhoneScreen";
import WaitlistForm from "./WaitlistForm";

type HeroProps = {
  content: HeroContent;
  navigationContent: NavigationContent;
  waitlistFormContent: WaitlistFormContent;
  language: Language;
};

function Hero({
  content,
  navigationContent,
  waitlistFormContent,
  language,
}: HeroProps) {
  return (
    <section className="opening-hero hero-background overflow-hidden rounded-4xl bg-brand px-6 pt-6 text-white">
      <MainNavigation content={navigationContent} language={language} />
      <div className="opening-copy language-change-text mx-auto max-w-203 py-14 text-center">
        <h1 className="text-5xl font-extrabold tracking-tight md:text-[5.25rem] md:leading-[1.02]">
          {content.titleStart}{" "}
          <span className="text-brand-subtle">{content.titleHighlight}</span>
        </h1>
        <p className="mx-auto mt-5.5 mb-5.5 max-w-155 text-lg text-white/85 md:text-xl md:leading-7.5">
          {content.description}
        </p>
        <WaitlistForm content={waitlistFormContent} language={language} />
        <HeroFacts facts={content.facts} />
      </div>
      <div className="opening-phone mx-auto h-96 w-64 md:h-150 md:w-96">
        <PhoneScreen
          imageSrc={homeScreen}
          alt={content.screenAlt}
          loading="eager"
        />
      </div>
    </section>
  );
}

export default Hero;
