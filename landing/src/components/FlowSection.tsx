import homeScreen from "../assets/screens/home.webp";
import reviewExpenseScreen from "../assets/screens/review-expense.webp";
import writeExpenseScreen from "../assets/screens/write-expense.webp";
import type {
  FlowContent,
  FlowStepId,
  TourToggleContent,
} from "../content/landingContent";
import { sectionIds } from "../content/sectionIds";
import { useStepTour } from "../hooks/useStepTour";
import PhoneScreen from "./PhoneScreen";
import SectionLabel from "./SectionLabel";
import TourToggle from "./TourToggle";

const screenByStep: Record<FlowStepId, string> = {
  write: writeExpenseScreen,
  review: reviewExpenseScreen,
  save: homeScreen,
};

type FlowSectionProps = {
  content: FlowContent;
  tourToggleContent: TourToggleContent;
};

function FlowSection({ content, tourToggleContent }: FlowSectionProps) {
  const { tourRef, activeStepIndex, isPlaying, togglePlaying } = useStepTour(
    content.steps.length,
  );

  return (
    <section
      id={sectionIds.howItWorks}
      className="mx-auto max-w-6xl px-5 pt-20 text-center md:pt-28"
    >
      <div className="rise-on-scroll">
        <SectionLabel text={content.label} background="light" />
      </div>
      <h2 className="rise-on-scroll mt-4 text-5xl font-extrabold tracking-tight delay-90 md:text-8xl">
        {content.steps.map((step, index) => (
          <span
            key={step.id}
            className={`transition-colors duration-700 ${
              index === activeStepIndex ? "text-brand" : "text-ink-faint"
            }`}
          >
            {step.title}.{" "}
          </span>
        ))}
      </h2>
      <div ref={tourRef}>
        <ol className="mt-12 grid gap-12 md:mt-16 md:grid-cols-3 md:gap-10">
          {content.steps.map((step, index) => (
            <li key={step.id} className="rise-on-scroll delay-180">
              <div
                className={`transition duration-700 ${
                  index === activeStepIndex ? "md:-translate-y-2" : ""
                }`}
              >
                <div
                  className={`mx-auto max-w-75 transition-opacity duration-700 ${
                    index === activeStepIndex ? "" : "md:opacity-80"
                  }`}
                >
                  <PhoneScreen
                    imageSrc={screenByStep[step.id]}
                    alt={step.screenAlt}
                    loading="lazy"
                  />
                </div>
                <h3 className="mt-6 text-2xl font-semibold">{step.title}</h3>
                <p className="mt-1 text-ink-muted">{step.description}</p>
              </div>
            </li>
          ))}
        </ol>
        <TourToggle
          content={tourToggleContent}
          isPlaying={isPlaying}
          onToggle={togglePlaying}
        />
      </div>
    </section>
  );
}

export default FlowSection;
