import projectDetailScreen from "../assets/screens/project-detail.png";
import projectsScreen from "../assets/screens/projects.png";
import type { ProjectsContent } from "../content/landingContent";
import PhoneScreen from "./PhoneScreen";
import SectionHeading from "./SectionHeading";

type ProjectsSectionProps = {
  content: ProjectsContent;
};

function ProjectsSection({ content }: ProjectsSectionProps) {
  return (
    <section className="mx-auto grid max-w-6xl gap-12 px-5 py-20 md:grid-cols-2 md:items-center md:gap-16 md:py-28">
      <div>
        <SectionHeading label={content.label} title={content.title} />
        <ol className="mt-8 divide-y divide-line border-y border-line">
          {content.steps.map((step, index) => (
            <li key={step} className="flex items-start gap-3 py-4 text-lg">
              <span
                aria-hidden="true"
                className="flex size-7 shrink-0 items-center justify-center rounded-full bg-brand-subtle text-sm font-bold text-brand"
              >
                {index + 1}
              </span>
              {step}
            </li>
          ))}
        </ol>
      </div>
      <div className="grid grid-cols-2 items-start gap-4 md:gap-6">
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
