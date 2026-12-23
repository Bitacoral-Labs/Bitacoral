import type { ArchitectureStep } from "../content/landingContent";
import StepNumber from "./StepNumber";

type ArchitectureStepsProps = {
  steps: ArchitectureStep[];
  activeStepIndex: number;
  onSelectStep: (stepIndex: number) => void;
};

function ArchitectureSteps({
  steps,
  activeStepIndex,
  onSelectStep,
}: ArchitectureStepsProps) {
  return (
    <ol className="mt-14 grid gap-3 md:grid-cols-2 lg:grid-cols-4">
      {steps.map((step, index) => {
        const isActive = index === activeStepIndex;

        return (
          <li key={step.id}>
            <button
              type="button"
              aria-current={isActive ? "step" : undefined}
              onClick={() => onSelectStep(index)}
              className={`flex h-full w-full cursor-pointer items-start gap-3 rounded-2xl border p-4 text-left transition duration-400 ${
                isActive
                  ? "border-brand-subtle/60 bg-brand-subtle/12"
                  : "border-white/15 hover:border-white/40"
              }`}
            >
              <StepNumber value={index + 1} isActive={isActive} />
              <span>
                <span className="block text-lg font-semibold">
                  {step.title}
                </span>
                <span className="mt-1 block text-white/80">
                  {step.description}
                </span>
              </span>
            </button>
          </li>
        );
      })}
    </ol>
  );
}

export default ArchitectureSteps;
