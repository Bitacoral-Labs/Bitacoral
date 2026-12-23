import amazonAuroraLogo from "../assets/technologies/amazon-aurora.svg";
import amazonBedrockLogo from "../assets/technologies/amazon-bedrock.svg";
import awsLambdaLogo from "../assets/technologies/aws-lambda.svg";
import expoLogo from "../assets/technologies/expo.svg";
import fastApiLogo from "../assets/technologies/fastapi.svg";
import gitHubActionsLogo from "../assets/technologies/github-actions.svg";
import openTofuLogo from "../assets/technologies/opentofu.svg";
import postgreSqlLogo from "../assets/technologies/postgresql.svg";
import pythonLogo from "../assets/technologies/python.svg";
import reactLogo from "../assets/technologies/react.svg";
import sqliteLogo from "../assets/technologies/sqlite.svg";
import typeScriptLogo from "../assets/technologies/typescript.svg";

export type TechnologyGroupId =
  | "mobile"
  | "server"
  | "database"
  | "cloud"
  | "artificialIntelligence"
  | "infrastructure";

type Technology = {
  name: string;
  logo: string;
};

type TechnologyGroup = {
  id: TechnologyGroupId;
  technologies: Technology[];
};

export const technologyGroups: TechnologyGroup[] = [
  {
    id: "mobile",
    technologies: [
      { name: "React Native", logo: reactLogo },
      { name: "TypeScript", logo: typeScriptLogo },
      { name: "Expo", logo: expoLogo },
    ],
  },
  {
    id: "server",
    technologies: [
      { name: "Python", logo: pythonLogo },
      { name: "FastAPI", logo: fastApiLogo },
    ],
  },
  {
    id: "database",
    technologies: [
      { name: "PostgreSQL", logo: postgreSqlLogo },
      { name: "SQLite", logo: sqliteLogo },
    ],
  },
  {
    id: "cloud",
    technologies: [
      { name: "AWS Lambda", logo: awsLambdaLogo },
      { name: "Amazon Aurora", logo: amazonAuroraLogo },
    ],
  },
  {
    id: "artificialIntelligence",
    technologies: [{ name: "Amazon Bedrock", logo: amazonBedrockLogo }],
  },
  {
    id: "infrastructure",
    technologies: [
      { name: "OpenTofu", logo: openTofuLogo },
      { name: "GitHub Actions", logo: gitHubActionsLogo },
    ],
  },
];
