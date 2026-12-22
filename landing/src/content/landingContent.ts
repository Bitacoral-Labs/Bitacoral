export type Language = "es" | "en";

export type HeroContent = {
  titleStart: string;
  titleHighlight: string;
  description: string;
  screenAlt: string;
};

export type AnswerContent = {
  intro: string;
  lastCoveredDay: string;
  payday: string;
  explanation: string;
  amounts: { name: string; value: string }[];
};

export type FlowStepId = "write" | "review" | "save";

type FlowStep = {
  id: FlowStepId;
  title: string;
  description: string;
  screenAlt: string;
};

export type FlowContent = {
  label: string;
  title: string;
  steps: FlowStep[];
};

export type ProjectsContent = {
  label: string;
  title: string;
  steps: string[];
  projectsScreenAlt: string;
  projectDetailsScreenAlt: string;
};
export type PrivacyBenefitId = "offline" | "bank" | "backup";

type PrivacyBenefit = {
  id: PrivacyBenefitId;
  title: string;
  description: string;
};

export type PrivacyContent = {
  label: string;
  title: string;
  benefits: PrivacyBenefit[];
  securityNote: string;
};

type LandingContent = {
  hero: HeroContent;
  answer: AnswerContent;
  flow: FlowContent;
  projects: ProjectsContent;
  privacy: PrivacyContent;
};

export const landingContent: Record<Language, LandingContent> = {
  es: {
    hero: {
      titleStart: "Tus gastos,",
      titleHighlight: "como tú los dices.",
      description:
        "Son las 2:40. Acabas de pagar unos tacos. Escribes «Tacos 250» y ya sabes que el dinero te alcanza hasta el jueves.",
      screenAlt:
        "Pantalla de Inicio de Bitacoral: al ritmo actual, el dinero alcanza hasta el jueves 24.",
    },
    answer: {
      intro: "Al ritmo actual, tu dinero te alcanza hasta el",
      lastCoveredDay: "jueves 24",
      payday: "y tu pago llega el 26.",
      explanation:
        "Bitacoral no te muestra gráficas para que las descifres. Hace las cuentas con lo que registras y te dice el resultado: si llegas a tu pago y cuánto puedes gastar al día para llegar.",
      amounts: [
        { name: "Disponible", value: "$6,720.00" },
        { name: "Por día, hasta", value: "$960" },
      ],
    },
    flow: {
      label: "Lenguaje natural",
      title: "Escribe. Revisa. Guarda.",
      steps: [
        {
          id: "write",
          title: "Escribe",
          description: "Como lo dirías.",
          screenAlt:
            "Registrar gasto con la frase «Tacos 250 ayer» mientras la app la interpreta.",
        },
        {
          id: "review",
          title: "Revisa",
          description: "Ve lo que entendió la app y corrígelo si hace falta.",
          screenAlt:
            "La app muestra «Se registrará así»: $250.00, Tacos, Comida, ayer 18 dic, proyecto Personal.",
        },
        {
          id: "save",
          title: "Guarda",
          description: "Inicio se actualiza al momento.",
          screenAlt: "Inicio actualizado después de guardar.",
        },
      ],
    },
    projects: {
      label: "Proyectos y ahorros",
      title: "Cada gasto en su caja.",
      steps: [
        "Pon un presupuesto a cada proyecto, o una meta si es un ahorro.",
        "Cada gasto entra a su proyecto al registrarlo.",
        "Un aviso corto te dice cuando algo se sale de lo previsto.",
      ],
      projectsScreenAlt:
        "Pantalla Proyectos con cajas de color: Personal, Viaje a Cancún, Casa, Regalos y dos ahorros.",
      projectDetailsScreenAlt:
        "Detalle del Viaje a Cancún: $8,900.00 gastados; quedan $1,100 de $10,000.",
    },
    privacy: {
      label: "Privacidad y uso sin internet",
      title: "Funciona sin señal y sin tu banco.",
      benefits: [
        {
          id: "offline",
          title: "Funciona sin internet",
          description:
            "Sin señal registras el gasto a mano. Se guarda en el teléfono y se sincroniza cuando vuelve la conexión.",
        },
        {
          id: "bank",
          title: "No necesitas conectar tu banco",
          description:
            "Tú registras tus gastos. La app no pide datos bancarios.",
        },
        {
          id: "backup",
          title: "Respalda tus datos cuando quieras",
          description:
            "Empieza sin cuenta. Cuando crees una, tus gastos se respaldan y los recuperas en otro teléfono.",
        },
      ],
      securityNote: "Tus datos están cifrados y protegidos.",
    },
  },
  en: {
    hero: {
      titleStart: "Your expenses,",
      titleHighlight: "the way you say them.",
      description:
        "It's 2:40. You just paid for some tacos. You write “Tacos 250” and already know the money will last until Thursday.",
      screenAlt:
        "Bitacoral Home screen: at the current pace, the money lasts until Thursday the 24th.",
    },
    answer: {
      intro: "At your current pace, your money lasts until",
      lastCoveredDay: "Thursday 24",
      payday: "and your payday is the 26th.",
      explanation:
        "Bitacoral does not show you charts to figure out. It does the math with what you record and tells you the result: whether you make it to payday, and how much you can spend per day to get there.",
      amounts: [
        { name: "Available", value: "$6,720.00" },
        { name: "Per day, up to", value: "$960" },
      ],
    },
    flow: {
      label: "Natural language",
      title: "Write. Check. Save.",
      steps: [
        {
          id: "write",
          title: "Write",
          description: "The way you would say it.",
          screenAlt:
            "Add expense with the sentence “Tacos 250 yesterday” while the app reads it.",
        },
        {
          id: "review",
          title: "Check",
          description: "See what the app understood and fix it if needed.",
          screenAlt:
            "The app shows “It will be saved as”: $250.00, Tacos, Food, yesterday Dec 18, Personal project.",
        },
        {
          id: "save",
          title: "Save",
          description: "Home is updated at once.",
          screenAlt: "Home updated after saving.",
        },
      ],
    },
    projects: {
      label: "Projects and savings",
      title: "Every expense in its box.",
      steps: [
        "Give each project a budget, or a goal if it's savings.",
        "Each expense goes into its project when you record it.",
        "A short warning tells you when something goes over what you planned.",
      ],
      projectsScreenAlt:
        "Projects screen with colored boxes: Personal, Trip to Cancún, House, Gifts and two savings.",
      projectDetailsScreenAlt:
        "Trip to Cancún detail: $8,900.00 spent; $1,100 left of $10,000.",
    },
    privacy: {
      label: "Privacy and offline use",
      title: "It works with no signal, and without your bank.",
      benefits: [
        {
          id: "offline",
          title: "Works offline",
          description:
            "With no signal you record the expense by hand. It is saved on the phone and syncs when you are back online.",
        },
        {
          id: "bank",
          title: "No need to connect your bank",
          description:
            "You record your expenses. The app never asks for bank details.",
        },
        {
          id: "backup",
          title: "Back up your data whenever you want",
          description:
            "Start without an account. When you create one, your expenses are backed up and you get them back on another phone.",
        },
      ],
      securityNote: "Your data is encrypted and protected.",
    },
  },
};
