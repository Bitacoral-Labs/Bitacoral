import type { HeroContent, Language } from "../content/landingContent";
import LanguageSwitch from "./LanguageSwitch";
import Logo from "./Logo";

type HeroProps = {
  content: HeroContent;
  language: Language;
};

function Hero({ content, language }: HeroProps) {
  return (
    <section className="rounded-4xl bg-brand p-6 text-white">
      <div className="flex items-center justify-between gap-4">
        <Logo background="brand" />
        <LanguageSwitch currentLanguage={language} />
      </div>
      <div className="mx-auto max-w-4xl py-16 text-center">
        <h1 className="text-5xl font-extrabold tracking-tight text-balance md:text-7xl">
          {content.titleStart}{" "}
          <span className="text-brand-subtle">{content.titleHighlight}</span>
        </h1>
        <p className="mx-auto mt-6 max-w-xl text-xl">{content.description}</p>
      </div>
    </section>
  );
}

export default Hero;
