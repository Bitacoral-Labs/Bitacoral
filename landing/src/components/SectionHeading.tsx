import SectionLabel, { type SectionBackground } from "./SectionLabel";

type SectionHeadingProps = {
  label: string;
  title: string;
  background?: SectionBackground;
};

function SectionHeading({
  label,
  title,
  background = "light",
}: SectionHeadingProps) {
  return (
    <div>
      <div className="rise-on-scroll">
        <SectionLabel text={label} background={background} />
      </div>
      <h2 className="rise-on-scroll mt-4 delay-90 text-4xl font-bold tracking-tight text-balance md:text-6xl">
        {title}
      </h2>
    </div>
  );
}

export default SectionHeading;
