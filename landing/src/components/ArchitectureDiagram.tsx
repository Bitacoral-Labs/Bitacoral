import amazonApiGatewayLogo from "../assets/technologies/amazon-api-gateway.svg";
import amazonAuroraLogo from "../assets/technologies/amazon-aurora.svg";
import amazonBedrockLogo from "../assets/technologies/amazon-bedrock.svg";
import reactLogo from "../assets/technologies/react.svg";
import { architectureTour } from "../content/architectureTour";
import type {
  ArchitectureContent,
  ArchitectureStepId,
} from "../content/landingContent";
import ArchitectureNode from "./ArchitectureNode";
import ConnectionLine from "./ConnectionLine";

type ArchitectureDiagramProps = {
  nodes: ArchitectureContent["nodes"];
  activeStepId: ArchitectureStepId;
  isPlaying: boolean;
};

function ArchitectureDiagram({
  nodes,
  activeStepId,
  isPlaying,
}: ArchitectureDiagramProps) {
  const { activeNodes, appToApi, apiToServices } =
    architectureTour[activeStepId];

  return (
    <div className="grid lg:grid-cols-[1fr_4rem_3fr] lg:items-center">
      <ArchitectureNode
        logo={reactLogo}
        name={nodes.mobileApp.name}
        technologies="React Native + Expo"
        note={nodes.mobileApp.note}
        isActive={activeNodes.includes("mobileApp")}
      />
      <ConnectionLine
        key={activeStepId}
        dataDirection={isPlaying ? appToApi : undefined}
      />
      <div className="rounded-4xl border-2 border-dashed border-brand-subtle/40 p-5">
        <p className="mb-4 text-sm font-semibold text-brand-subtle">AWS</p>
        <div className="grid lg:grid-cols-[1fr_4rem_1fr] lg:items-center">
          <ArchitectureNode
            logo={amazonApiGatewayLogo}
            name={nodes.api.name}
            technologies="Amazon API Gateway · AWS Lambda"
            note={nodes.api.note}
            isActive={activeNodes.includes("api")}
          />
          <ConnectionLine
            key={activeStepId}
            dataDirection={isPlaying ? apiToServices : undefined}
          />
          <div className="grid gap-5">
            <ArchitectureNode
              logo={amazonBedrockLogo}
              name={nodes.artificialIntelligence.name}
              technologies="Amazon Bedrock"
              isActive={activeNodes.includes("artificialIntelligence")}
            />
            <ArchitectureNode
              logo={amazonAuroraLogo}
              name={nodes.database.name}
              technologies="Amazon Aurora · PostgreSQL"
              isActive={activeNodes.includes("database")}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default ArchitectureDiagram;
