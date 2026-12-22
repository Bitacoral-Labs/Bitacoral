type SectionLabelProps = {
  text: string;
};

function SectionLabel({ text }: SectionLabelProps) {
  return (
    <p className="inline-flex items-center gap-2 rounded-full border border-current px-3.5 py-1.5 text-sm font-medium text-brand">
      <span aria-hidden="true" className="size-1.5 rounded-full bg-current" />
      {text}
    </p>
  );
}

export default SectionLabel;
