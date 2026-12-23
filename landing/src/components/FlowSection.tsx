import homeScreen from "../assets/screens/home.png";
import reviewExpenseScreen from "../assets/screens/review-expense.png";
import writeExpenseScreen from "../assets/screens/write-expense.png";
import type { FlowContent, FlowStepId } from "../content/landingContent";
import PhoneScreen from "./PhoneScreen";
import SectionHeading from "./SectionHeading";

const screenByStep: Record<FlowStepId, string> = {
  write: writeExpenseScreen,
  review: reviewExpenseScreen,
  save: homeScreen,
};

type FlowSectionProps = {
  content: FlowContent;
};

function FlowSection({ content }: FlowSectionProps) {
  return (
    <section className="mx-auto max-w-6xl px-5 pt-20 text-center md:pt-28">
      <SectionHeading label={content.label} title={content.title} />
      <ol className="mt-12 grid gap-12 md:grid-cols-3 md:gap-10">
        {content.steps.map((step) => (
          <li key={step.id} className="rise-on-scroll">
            <div className="mx-auto max-w-64">
              <PhoneScreen
                imageSrc={screenByStep[step.id]}
                alt={step.screenAlt}
                loading="lazy"
              />
            </div>
            <h3 className="mt-6 text-2xl font-semibold">{step.title}</h3>
            <p className="mt-1 text-ink-muted">{step.description}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}

export default FlowSection;
