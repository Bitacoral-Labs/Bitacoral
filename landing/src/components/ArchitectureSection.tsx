import type { ArchitectureContent } from "../content/landingContent";
import { useStepTour } from "../hooks/useStepTour";
import ArchitectureDiagram from "./ArchitectureDiagram";
import ArchitectureSteps from "./ArchitectureSteps";
import SectionHeading from "./SectionHeading";

type ArchitectureSectionProps = {
  content: ArchitectureContent;
};

function ArchitectureSection({ content }: ArchitectureSectionProps) {
  const { tourRef, activeStepIndex, isPlaying, selectStep, togglePlaying } =
    useStepTour(content.steps.length);

  return (
    <section className="rounded-4xl bg-brand-strong px-5 py-20 text-white md:py-28">
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-8 lg:grid-cols-2 lg:items-end lg:gap-16">
          <SectionHeading
            label={content.label}
            title={content.title}
            background="brand"
          />
          <div>
            <p className="text-lg text-white/85">{content.description}</p>
            <p className="mt-4 inline-block rounded-full bg-warning px-3 py-1.5 text-sm font-semibold text-warning-strong">
              {content.draftNotice}
            </p>
          </div>
        </div>

        <div ref={tourRef} className="mt-16">
          <ArchitectureDiagram
            nodes={content.nodes}
            activeStepId={content.steps[activeStepIndex].id}
            isPlaying={isPlaying}
          />
          <ArchitectureSteps
            steps={content.steps}
            activeStepIndex={activeStepIndex}
            onSelectStep={selectStep}
          />
          <button
            type="button"
            onClick={togglePlaying}
            className="mt-6 cursor-pointer rounded-full border border-white/40 px-5 py-3 font-medium"
          >
            {isPlaying ? content.pauseTourText : content.playTourText}
          </button>
        </div>
      </div>
    </section>
  );
}

export default ArchitectureSection;
