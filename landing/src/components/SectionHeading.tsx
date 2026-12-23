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
    <div className="rise-on-scroll">
      <SectionLabel text={label} background={background} />
      <h2 className="mt-4 text-4xl font-bold tracking-tight text-balance md:text-6xl">
        {title}
      </h2>
    </div>
  );
}

export default SectionHeading;
