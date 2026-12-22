import type { ProjectsContent } from "../content/landingContent";
import SectionLabel from "./SectionLabel";

type ProjectsSectionProps = {
  content: ProjectsContent;
};

function ProjectsSection({ content }: ProjectsSectionProps) {
  return (
    <section className="mx-auto max-w-6xl px-5 py-20 md:py-28">
      <SectionLabel text={content.label} />
      <h2 className="mt-4 text-4xl font-bold tracking-tight md:text-6xl">
        {content.title}
      </h2>
      <ol className="mt-8 max-w-xl divide-y divide-line border-y border-line">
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
    </section>
  );
}

export default ProjectsSection;
