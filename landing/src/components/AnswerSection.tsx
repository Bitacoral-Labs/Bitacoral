import type { AnswerContent } from "../content/landingContent";

const daysUntilPayday = [19, 20, 21, 22, 23, 24, 25];
const lastCoveredDay = 24;

type AnswerSectionProps = {
  content: AnswerContent;
};

function AnswerSection({ content }: AnswerSectionProps) {
  return (
    <section className="mt-4 rounded-4xl bg-brand-subtle px-5 py-14 md:py-24">
      <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-2 md:items-end md:gap-16">
        <div>
          <h2 className="rise-on-scroll font-bold tracking-tight">
            <span className="block text-xl font-medium tracking-normal text-brand">
              {content.intro}
            </span>{" "}
            <span className="mt-2 block text-6xl font-extrabold text-brand lg:text-8xl">
              {content.lastCoveredDay}
            </span>{" "}
            <span className="mt-3 block text-3xl">{content.payday}</span>
          </h2>
          <div aria-hidden className="grow-on-scroll mt-10 flex gap-1">
            {daysUntilPayday.map((day, index) => (
              <span
                key={day}
                style={{ transitionDelay: `${100 + index * 60}ms` }}
                className={`h-10 flex-1 first:rounded-l-xl last:rounded-r-xl ${
                  day <= lastCoveredDay
                    ? "bg-brand"
                    : "border-3 border-dashed border-warning-strong bg-warning"
                }`}
              />
            ))}
          </div>
        </div>
        <div className="rise-on-scroll delay-180">
          <p className="text-lg text-brand">{content.explanation}</p>
          <dl className="mt-7 grid grid-cols-2 gap-3">
            {content.amounts.map((amount) => (
              <div key={amount.name} className="rounded-2xl bg-white/60 p-4">
                <dt className="text-sm text-brand">{amount.name}</dt>
                <dd className="text-xl font-bold tabular-nums md:text-2xl">
                  {amount.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
export default AnswerSection;
