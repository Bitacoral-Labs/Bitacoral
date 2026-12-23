import type { HeroFact } from "../content/landingContent";

type HeroFactsProps = {
  facts: HeroFact[];
};

function HeroFacts({ facts }: HeroFactsProps) {
  return (
    <ul className="mt-8 flex justify-center divide-x divide-white/20 text-left">
      {facts.map((fact) => (
        <li
          key={fact.description}
          className="flex flex-col gap-1 px-3.5 py-1 md:flex-row md:items-center md:gap-3 md:px-7"
        >
          <span className="text-3xl font-bold text-brand-subtle tabular-nums md:text-[2.5rem] md:leading-11">
            {fact.value}
          </span>{" "}
          <span className="max-w-28 text-sm leading-4.5 text-white/80">
            {fact.description}
          </span>
        </li>
      ))}
    </ul>
  );
}

export default HeroFacts;
