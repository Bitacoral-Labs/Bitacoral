import projectDetailScreen from "../assets/screens/project-detail.webp";
import projectsScreen from "../assets/screens/projects.webp";
import type { ProjectsContent } from "../content/landingContent";
import { sectionIds } from "../content/sectionIds";
import PhoneScreen from "./PhoneScreen";
import SectionHeading from "./SectionHeading";
import StepNumber from "./StepNumber";

type ProjectsSectionProps = {
  content: ProjectsContent;
};

function ProjectsSection({ content }: ProjectsSectionProps) {
  return (
    <section
      id={sectionIds.projects}
      className="mx-auto grid max-w-6xl gap-12 px-5 py-20 md:grid-cols-2 md:items-center md:gap-16 md:py-28"
    >
      <div>
        <SectionHeading label={content.label} title={content.title} />
        <ol className="rise-on-scroll mt-8 delay-180 divide-y divide-line border-y border-line">
          {content.steps.map((step, index) => (
            <li key={step} className="flex items-start gap-3 py-4 text-lg">
              <StepNumber value={index + 1} />
              {step}
            </li>
          ))}
        </ol>
      </div>
      <div className="rise-on-scroll grid grid-cols-2 delay-90 items-start gap-4 md:gap-6">
        <PhoneScreen
          imageSrc={projectsScreen}
          alt={content.projectsScreenAlt}
          loading="lazy"
        />
        <div className="mt-12 rotate-3">
          <PhoneScreen
            imageSrc={projectDetailScreen}
            alt={content.projectDetailsScreenAlt}
            loading="lazy"
          />
        </div>
      </div>
    </section>
  );
}

export default ProjectsSection;
