import gitHubLogo from "../assets/icons/github-on-brand.svg";
import { licenseUrl, repositoryUrl } from "../content/externalLinks";
import type { TechnologyContent } from "../content/landingContent";
import { sectionIds } from "../content/sectionIds";
import { technologyGroups } from "../content/technologyGroups";
import SectionHeading from "./SectionHeading";

type TechnologySectionProps = {
  content: TechnologyContent;
};

function TechnologySection({ content }: TechnologySectionProps) {
  return (
    <section
      id={sectionIds.technology}
      className="mx-auto max-w-6xl px-5 py-20 md:py-28"
    >
      <SectionHeading label={content.label} title={content.title} />
      <p className="mt-6 max-w-3xl text-lg text-ink-muted">
        {content.description}
      </p>
      <ul className="rise-on-scroll mt-12 grid delay-180 grid-cols-2 gap-x-6 md:grid-cols-3 md:gap-x-12">
        {technologyGroups.map((group) => (
          <li key={group.id} className="border-t border-line py-8">
            <h3 className="text-ink-muted">{content.groupNames[group.id]}</h3>
            <ul className="mt-5 grid gap-4">
              {group.technologies.map((technology) => (
                <li
                  key={technology.name}
                  className="flex items-center gap-3 text-lg font-medium md:text-xl"
                >
                  <img src={technology.logo} alt="" className="size-7" />
                  {technology.name}
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
      <div className="grid gap-4 border-y border-line py-8 md:grid-cols-[auto_1fr_auto] md:items-center md:gap-12">
        <h3 className="text-2xl font-bold">GNU GPL v3</h3>
        <p className="text-ink-muted">{content.licenseSummary}</p>
        <a
          href={licenseUrl}
          className="py-3 font-semibold text-brand underline underline-offset-4"
        >
          {content.licenseLinkText}
        </a>
      </div>
      <a
        href={repositoryUrl}
        className="mt-8 inline-flex items-center gap-3 rounded-full bg-brand px-6 py-3.5 font-semibold text-white"
      >
        <img src={gitHubLogo} alt="" className="size-5" />
        {content.repositoryLinkText}
      </a>
    </section>
  );
}
export default TechnologySection;
