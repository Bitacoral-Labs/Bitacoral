import pencilIcon from "../assets/icons/pencil.svg";
import type {
  ArchitectureContent,
  TourToggleContent,
} from "../content/landingContent";
import { sectionIds } from "../content/sectionIds";
import { useStepTour } from "../hooks/useStepTour";
import ArchitectureDiagram from "./ArchitectureDiagram";
import ArchitectureSteps from "./ArchitectureSteps";
import SectionHeading from "./SectionHeading";
import TourToggle from "./TourToggle";

type ArchitectureSectionProps = {
  content: ArchitectureContent;
  tourToggleContent: TourToggleContent;
};

function ArchitectureSection({
  content,
  tourToggleContent,
}: ArchitectureSectionProps) {
  const { tourRef, activeStepIndex, isPlaying, selectStep, togglePlaying } =
    useStepTour(content.steps.length);

  return (
    <section
      id={sectionIds.underTheHood}
      className="grid-background rounded-4xl bg-brand-strong px-5 py-20 text-white md:py-28"
    >
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-8 lg:grid-cols-2 lg:items-end lg:gap-16">
          <SectionHeading
            label={content.label}
            title={content.title}
            background="brand"
          />
          <div className="rise-on-scroll delay-180">
            <p className="text-lg text-white/85">{content.description}</p>
            <p className="mt-4 inline-flex items-center gap-2 rounded-full bg-warning px-3 py-1.5 text-sm font-semibold text-warning-strong">
              <img src={pencilIcon} alt="" className="size-4" />
              {content.draftNotice}
            </p>
          </div>
        </div>

        <div ref={tourRef} className="rise-on-scroll mt-16 delay-180 lg:mt-24">
          <ArchitectureDiagram
            nodes={content.nodes}
            activeStep={content.steps[activeStepIndex]}
            isPlaying={isPlaying}
          />
          <ArchitectureSteps
            steps={content.steps}
            activeStepIndex={activeStepIndex}
            onSelectStep={selectStep}
          />
          <TourToggle
            content={tourToggleContent}
            isPlaying={isPlaying}
            onToggle={togglePlaying}
          />
        </div>
      </div>
    </section>
  );
}

export default ArchitectureSection;
