import SectionLabel from "./SectionLabel";

type SectionHeadingProps = {
  label: string;
  title: string;
};

function SectionHeading({ label, title }: SectionHeadingProps) {
  return (
    <div>
      <SectionLabel text={label} />
      <h2 className="mt-4 text-4xl font-bold tracking-tight text-balance md:text-6xl">
        {title}
      </h2>
    </div>
  );
}

export default SectionHeading;
