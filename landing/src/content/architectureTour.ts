import type { ArchitectureStepId } from "./landingContent";

type ArchitectureNodeId =
  "mobileApp" | "api" | "artificialIntelligence" | "database";

export type DataDirection = "forward" | "backward";

type ArchitectureTourStep = {
  activeNodes: ArchitectureNodeId[];
  appToApi?: DataDirection;
  apiToServices?: DataDirection;
};

export const architectureTour: Record<
  ArchitectureStepId,
  ArchitectureTourStep
> = {
  write: {
    activeNodes: ["mobileApp", "api"],
    appToApi: "forward",
  },
  read: {
    activeNodes: ["api", "artificialIntelligence"],
    apiToServices: "backward",
  },
  review: {
    activeNodes: ["mobileApp"],
    appToApi: "backward",
  },
  save: {
    activeNodes: ["mobileApp", "api", "database"],
    appToApi: "forward",
    apiToServices: "forward",
  },
};
