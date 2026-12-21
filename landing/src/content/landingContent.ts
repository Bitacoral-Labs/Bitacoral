export type Language = "es" | "en";

export type HeroContent = {
  titleStart: string;
  titleHighlight: string;
  description: string;
};

type LandingContent = {
  hero: HeroContent;
};

export const landingContent: Record<Language, LandingContent> = {
  es: {
    hero: {
      titleStart: "Tus gastos,",
      titleHighlight: "como tú los dices.",
      description:
        "Son las 2:40. Acabas de pagar unos tacos. Escribes «Tacos 250» y ya sabes que el dinero te alcanza hasta el jueves.",
    },
  },
  en: {
    hero: {
      titleStart: "Your expenses,",
      titleHighlight: "the way you say them.",
      description:
        "It's 2:40. You just paid for some tacos. You write Tacos 250 and already know the money will last until Thursday.",
    },
  },
};
