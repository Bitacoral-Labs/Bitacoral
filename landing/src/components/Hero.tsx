import homeScreen from "../assets/screens/home.png";
import type {
  HeroContent,
  Language,
  WaitlistFormContent,
} from "../content/landingContent";
import LanguageSwitch from "./LanguageSwitch";
import Logo from "./Logo";
import PhoneScreen from "./PhoneScreen";
import WaitlistForm from "./WaitlistForm";

type HeroProps = {
  content: HeroContent;
  waitlistFormContent: WaitlistFormContent;
  language: Language;
};

function Hero({ content, waitlistFormContent, language }: HeroProps) {
  return (
    <section className="overflow-hidden rounded-4xl bg-brand px-6 pt-6 text-white">
      <div className="flex items-center justify-between gap-4">
        <Logo background="brand" />
        <LanguageSwitch currentLanguage={language} />
      </div>
      <div className="mx-auto max-w-4xl animate-rise py-16 text-center">
        <h1 className="text-5xl font-extrabold tracking-tight text-balance md:text-7xl">
          {content.titleStart}{" "}
          <span className="text-brand-subtle">{content.titleHighlight}</span>
        </h1>
        <p className="mx-auto mt-6 mb-8 max-w-xl text-xl">
          {content.description}
        </p>
        <WaitlistForm content={waitlistFormContent} language={language} />
      </div>
      <div className="mx-auto h-96 w-64 animate-rise [animation-delay:250ms] md:h-150 md:w-96">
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
