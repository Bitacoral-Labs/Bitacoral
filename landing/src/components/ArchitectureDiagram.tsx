import amazonApiGatewayLogo from "../assets/technologies/amazon-api-gateway.svg";
import amazonAuroraLogo from "../assets/technologies/amazon-aurora.svg";
import amazonBedrockLogo from "../assets/technologies/amazon-bedrock.svg";
import reactLogo from "../assets/technologies/react-on-dark.svg";
import { architectureTour } from "../content/architectureTour";
import type {
  ArchitectureContent,
  ArchitectureNodeId,
  ArchitectureStep,
} from "../content/landingContent";
import ArchitectureConnections from "./ArchitectureConnections";
import ArchitectureNode from "./ArchitectureNode";

type NodeDesign = {
  id: ArchitectureNodeId;
  logo: string;
  technologies: string;
  position: string;
};

const nodeDesigns: NodeDesign[] = [
  {
    id: "mobileApp",
    logo: reactLogo,
    technologies: "React Native + Expo",
    position: "lg:top-37.5 lg:left-7.5",
  },
  {
    id: "api",
    logo: amazonApiGatewayLogo,
    technologies: "Amazon API Gateway · AWS Lambda",
    position: "lg:top-37.5 lg:left-107.5",
  },
  {
    id: "artificialIntelligence",
    logo: amazonBedrockLogo,
    technologies: "Amazon Bedrock",
    position: "lg:top-70 lg:left-212.5",
  },
  {
    id: "database",
    logo: amazonAuroraLogo,
    technologies: "Amazon Aurora · PostgreSQL",
    position: "lg:top-5 lg:left-212.5",
  },
];

type ArchitectureDiagramProps = {
  nodes: ArchitectureContent["nodes"];
  activeStep: ArchitectureStep;
  isPlaying: boolean;
};

function ArchitectureDiagram({
  nodes,
  activeStep,
  isPlaying,
}: ArchitectureDiagramProps) {
  const { activeNodes, activeConnections, dataPath } =
    architectureTour[activeStep.id];

  return (
    <div className="relative mx-auto lg:h-110 lg:w-270 lg:[zoom:0.85] xl:[zoom:1]">
      <div
        aria-hidden="true"
        className="absolute -top-6 left-100 hidden h-122 w-175 rounded-4xl border border-dashed border-brand-subtle/40 lg:block"
      >
        <span className="absolute -top-3 left-6 bg-brand-strong px-2.5 text-sm font-semibold text-brand-subtle">
          AWS
        </span>
      </div>
      <ArchitectureConnections
        key={activeStep.id}
        activeConnections={activeConnections}
      />
      {isPlaying && (
        <span
          key={activeStep.dataLabel}
          aria-hidden="true"
          style={{ offsetPath: `path("${dataPath}")` }}
          className="travel-connection absolute top-0 left-0 hidden rounded-full bg-brand-subtle px-3 py-1.5 text-sm font-semibold whitespace-nowrap text-brand shadow-lg lg:block"
        >
          {activeStep.dataLabel}
        </span>
      )}
      <ul className="grid gap-7 lg:block">
        {nodeDesigns.map(({ id, logo, technologies, position }) => (
          <ArchitectureNode
            key={id}
            logo={logo}
            name={nodes[id].name}
            technologies={technologies}
            note={nodes[id].note}
            position={position}
            isActive={activeNodes.includes(id)}
          />
        ))}
      </ul>
    </div>
  );
}

export default ArchitectureDiagram;
