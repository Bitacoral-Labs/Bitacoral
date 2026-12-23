type StepNumberProps = {
  value: number;
};

function StepNumber({ value }: StepNumberProps) {
  return (
    <span
      aria-hidden="true"
      className="flex size-7 shrink-0 items-center justify-center rounded-full bg-brand-subtle text-sm
        font-bold text-brand"
    >
      {value}
    </span>
  );
}

export default StepNumber;
