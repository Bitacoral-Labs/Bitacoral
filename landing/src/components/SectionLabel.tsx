export type SectionBackground = "brand" | "light";
const textColorByBackground: Record<SectionBackground, string> = {
  brand: "text-brand-subtle",
  light: "text-brand",
};

type SectionLabelProps = {
  text: string;
  background: SectionBackground;
};

function SectionLabel({ text, background }: SectionLabelProps) {
  return (
    <p
      className={`inline-flex items-center gap-2 rounded-full border border-current px-3.5 py-1.5 text-sm font-medium ${textColorByBackground[background]}`}
    >
      <span aria-hidden="true" className="size-1.5 rounded-full bg-current" />
      {text}
    </p>
  );
}

export default SectionLabel;
