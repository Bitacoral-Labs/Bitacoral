import type { Language, WaitlistContent } from "../content/landingContent";
import { sectionIds } from "../content/sectionIds";
import LargeProductName from "./LargeProductName";
import WaitlistForm from "./WaitlistForm";

type WaitlistSectionProps = {
  content: WaitlistContent;
  language: Language;
};

function WaitlistSection({ content, language }: WaitlistSectionProps) {
  return (
    <section
      id={sectionIds.waitlist}
      className="overflow-hidden rounded-4xl bg-brand px-5 pt-16 text-center text-white md:pt-24"
    >
      <h2 className="rise-on-scroll text-4xl font-bold tracking-tight text-balance md:text-6xl">
        {content.title}
      </h2>
      <p className="rise-on-scroll mx-auto mt-5 mb-8 delay-90 max-w-xl text-lg text-white/85">
        {content.description}
      </p>
      <div className="rise-on-scroll delay-180">
        <WaitlistForm content={content.form} language={language} />
      </div>
      <LargeProductName />
    </section>
  );
}

export default WaitlistSection;
