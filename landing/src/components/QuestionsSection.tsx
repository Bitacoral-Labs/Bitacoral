import type { QuestionsContent } from "../content/landingContent";
import { sectionIds } from "../content/sectionIds";
import SectionHeading from "./SectionHeading";

type QuestionsSectionProps = {
  content: QuestionsContent;
};

function QuestionsSection({ content }: QuestionsSectionProps) {
  return (
    <section
      id={sectionIds.questions}
      className="mx-auto max-w-3xl px-5 pb-20 md:pb-28"
    >
      <div className="text-center">
        <SectionHeading label={content.label} title={content.title} />
      </div>
      <div className="rise-on-scroll mt-12 grid gap-3 delay-180">
        {content.items.map((item) => (
          <details
            key={item.question}
            className="smooth-details group rounded-3xl border border-line bg-white"
          >
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-6 text-lg font-semibold [&::-webkit-details-marker]:hidden">
              {item.question}
              <span
                aria-hidden="true"
                className="flex size-8 shrink-0 items-center justify-center rounded-full bg-canvas transition duration-300 group-open:rotate-45 group-open:bg-brand-subtle"
              >
                +
              </span>
            </summary>
            <div className="overflow-hidden">
              <p className="px-6 pb-6 text-lg text-ink-muted">{item.answer}</p>
            </div>
          </details>
        ))}
      </div>
    </section>
  );
}

export default QuestionsSection;
