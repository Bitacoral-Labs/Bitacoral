import type { ArchitectureNodeId, ArchitectureStepId } from "./landingContent";

// Routes over the diagram, which measures 1080 × 440.
// "M250 205 H430" reads: start at x 250, y 205 and go horizontally to x 430.
// "C" draws a curve that ends at its last two numbers.
export const connectionPaths = {
  appToApi: "M250 205 H430",
  apiToApp: "M430 235 H250",
  apiToArtificialIntelligence: "M650 245 C750 245 760 350 850 350",
  apiToDatabase: "M650 195 C750 195 760 90 850 90",
};

export type ConnectionId = keyof typeof connectionPaths;

type ArchitectureTourStep = {
  activeNodes: ArchitectureNodeId[];
  activeConnections: ConnectionId[];
  dataPath: string;
};

export const architectureTour: Record<
  ArchitectureStepId,
  ArchitectureTourStep
> = {
  write: {
    activeNodes: ["mobileApp", "api"],
    activeConnections: ["appToApi"],
    dataPath: connectionPaths.appToApi,
  },
  read: {
    activeNodes: ["api", "artificialIntelligence"],
    activeConnections: ["apiToArtificialIntelligence"],
    dataPath: "M850 350 C760 350 750 245 650 245",
  },
  review: {
    activeNodes: ["mobileApp"],
    activeConnections: ["apiToApp"],
    dataPath: connectionPaths.apiToApp,
  },
  save: {
    activeNodes: ["mobileApp", "api", "database"],
    activeConnections: ["appToApi", "apiToDatabase"],
    dataPath: "M250 205 H650 C750 195 760 90 850 90",
  },
};
