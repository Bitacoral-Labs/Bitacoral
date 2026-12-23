import amazonApiGatewayLogo from "../assets/technologies/amazon-api-gateway.svg";
import amazonAuroraLogo from "../assets/technologies/amazon-aurora.svg";
import amazonBedrockLogo from "../assets/technologies/amazon-bedrock.svg";
import reactLogo from "../assets/technologies/react.svg";
import type { ArchitectureContent } from "../content/landingContent";
import ArchitectureNode from "./ArchitectureNode";
import ConnectionLine from "./ConnectionLine";
import SectionHeading from "./SectionHeading";
import StepNumber from "./StepNumber";

type ArchitectureSectionProps = {
  content: ArchitectureContent;
};

function ArchitectureSection({ content }: ArchitectureSectionProps) {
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

        <div className="mt-16 grid lg:grid-cols-[1fr_4rem_3fr] lg:items-center">
          <ArchitectureNode
            logo={reactLogo}
            name={content.nodes.mobileApp.name}
            technologies="React Native + Expo"
            note={content.nodes.mobileApp.note}
          />
          <ConnectionLine />
          <div className="rounded-4xl border-2 border-dashed border-brand-subtle/40 p-5">
            <p className="mb-4 text-sm font-semibold text-brand-subtle">AWS</p>
            <div className="grid lg:grid-cols-[1fr_4rem_1fr] lg:items-center">
              <ArchitectureNode
                logo={amazonApiGatewayLogo}
                name={content.nodes.api.name}
                technologies="Amazon API Gateway · AWS Lambda"
                note={content.nodes.api.note}
              />
              <ConnectionLine />
              <div className="grid gap-5">
                <ArchitectureNode
                  logo={amazonBedrockLogo}
                  name={content.nodes.artificialIntelligence.name}
                  technologies="Amazon Bedrock"
                />
                <ArchitectureNode
                  logo={amazonAuroraLogo}
                  name={content.nodes.database.name}
                  technologies="Amazon Aurora · PostgreSQL"
                />
              </div>
            </div>
          </div>
        </div>

        <ol className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {content.steps.map((step, index) => (
            <li key={step.title} className="flex items-start gap-3">
              <StepNumber value={index + 1} />
              <div>
                <h3 className="text-lg font-semibold">{step.title}</h3>
                <p className="mt-1 text-white/80">{step.description}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export default ArchitectureSection;
