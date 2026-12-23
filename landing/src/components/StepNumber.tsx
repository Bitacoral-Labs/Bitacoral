type StepNumberProps = {
  value: number;
  isActive?: boolean;
};

function StepNumber({ value, isActive = true }: StepNumberProps) {
  return (
    <span
      aria-hidden="true"
      className={`flex size-7 shrink-0 items-center justify-center rounded-full text-sm font-bold transition duration-400 ${
        isActive ? "bg-brand-subtle text-brand" : "bg-white/10"
      }`}
    >
      {value}
    </span>
  );
}

export default StepNumber;
