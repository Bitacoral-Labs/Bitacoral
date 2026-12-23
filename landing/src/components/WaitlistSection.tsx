import type { Language, WaitlistContent } from "../content/landingContent";
import WaitlistForm from "./WaitlistForm";

type WaitlistSectionProps = {
  content: WaitlistContent;
  language: Language;
};

function WaitlistSection({ content, language }: WaitlistSectionProps) {
  return (
    <section
      id="waitlist"
      className="rounded-4xl bg-brand px-5 py-20 text-center text-white md:py-28"
    >
      <h2 className="text-4xl font-bold tracking-tight text-balance md:text-6xl">
        {content.title}
      </h2>
      <p className="mx-auto mt-5 mb-8 max-w-xl text-lg text-white/85">
        {content.description}
      </p>
      <WaitlistForm content={content.form} language={language} />
    </section>
  );
}

export default WaitlistSection;
