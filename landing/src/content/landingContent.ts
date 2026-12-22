export type Language = "es" | "en";

export type HeroContent = {
  titleStart: string;
  titleHighlight: string;
  description: string;
};

export type ProjectsContent = {
  label: string;
  title: string;
  steps: string[];
};

type LandingContent = {
  hero: HeroContent;
  projects: ProjectsContent;
};

export const landingContent: Record<Language, LandingContent> = {
  es: {
    hero: {
      titleStart: "Tus gastos,",
      titleHighlight: "como tú los dices.",
      description:
        "Son las 2:40. Acabas de pagar unos tacos. Escribes «Tacos 250» y ya sabes que el dinero te alcanza hasta el jueves.",
    },
    projects: {
      label: "Proyectos y ahorros",
      title: "Cada gasto en su caja.",
      steps: [
        "Pon un presupuesto a cada proyecto, o una meta si es un ahorro.",
        "Cada gasto entra a su proyecto al registrarlo.",
        "Un aviso corto te dice cuando algo se sale de lo previsto.",
      ],
    },
  },
  en: {
    hero: {
      titleStart: "Your expenses,",
      titleHighlight: "the way you say them.",
      description:
        "It's 2:40. You just paid for some tacos. You write Tacos 250 and already know the money will last until Thursday.",
    },
    projects: {
      label: "Projects and savings",
      title: "Every expense in its box.",
      steps: [
        "Give each project a budget, or a goal if it's savings.",
        "Each expense goes into its project when you record it.",
        "A short warning tells you when something goes over what you planned.",
      ],
    },
  },
};
