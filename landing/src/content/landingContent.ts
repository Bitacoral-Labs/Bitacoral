import type { TechnologyGroupId } from "./technologyGroups";
export type Language = "es" | "en";

export type NavigationContent = {
  label: string;
  howItWorksText: string;
  projectsText: string;
  underTheHoodText: string;
  questionsText: string;
  waitlistText: string;
};

export type HeroFact = {
  value: string;
  description: string;
};

export type HeroContent = {
  titleStart: string;
  titleHighlight: string;
  description: string;
  screenAlt: string;
  facts: HeroFact[];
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

export type TourToggleContent = {
  pauseText: string;
  playText: string;
};

export type ArchitectureNodeId =
  "mobileApp" | "api" | "artificialIntelligence" | "database";

export type ArchitectureStepId = "write" | "read" | "review" | "save";

export type ArchitectureStep = {
  id: ArchitectureStepId;
  title: string;
  description: string;
  dataLabel: string;
};

export type ArchitectureContent = {
  label: string;
  title: string;
  description: string;
  draftNotice: string;
  nodes: Record<ArchitectureNodeId, { name: string; note?: string }>;
  steps: ArchitectureStep[];
};

export type TechnologyContent = {
  label: string;
  title: string;
  description: string;
  groupNames: Record<TechnologyGroupId, string>;
  licenseSummary: string;
  licenseLinkText: string;
  repositoryLinkText: string;
};

export type FooterContent = {
  technologyLinkText: string;
  copyright: string;
};

type Question = {
  question: string;
  answer: string;
};

export type QuestionsContent = {
  label: string;
  title: string;
  items: Question[];
};

export type WaitlistStatus = "idle" | "sending" | "succeeded" | "failed";

export type WaitlistFormContent = {
  emailLabel: string;
  emailPlaceholder: string;
  submitText: string;
  statusMessages: Record<WaitlistStatus, string>;
  privacyNote: string;
};

export type WaitlistContent = {
  title: string;
  description: string;
  form: WaitlistFormContent;
};

type LandingContent = {
  navigation: NavigationContent;
  hero: HeroContent;
  answer: AnswerContent;
  flow: FlowContent;
  projects: ProjectsContent;
  privacy: PrivacyContent;
  tourToggle: TourToggleContent;
  architecture: ArchitectureContent;
  technology: TechnologyContent;
  questions: QuestionsContent;
  waitlist: WaitlistContent;
  footer: FooterContent;
};

export const landingContent: Record<Language, LandingContent> = {
  es: {
    navigation: {
      label: "Principal",
      howItWorksText: "Cómo funciona",
      projectsText: "Proyectos",
      underTheHoodText: "Por dentro",
      questionsText: "Preguntas",
      waitlistText: "Lista de espera",
    },
    hero: {
      titleStart: "Tus gastos,",
      titleHighlight: "como tú los dices.",
      description:
        "Son las 2:40. Acabas de pagar unos tacos. Escribes «Tacos 250» y ya sabes que el dinero te alcanza hasta el jueves.",
      screenAlt:
        "Pantalla de Inicio de Bitacoral: al ritmo actual, el dinero alcanza hasta el jueves 24.",
      facts: [
        { value: "1", description: "frase por gasto" },
        { value: "0", description: "formularios que llenar" },
        { value: "0", description: "datos bancarios que compartir" },
      ],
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
    tourToggle: { pauseText: "Pausar", playText: "Reproducir" },
    architecture: {
      label: "Por dentro",
      title: "Qué pasa cuando registras un gasto",
      description:
        "La IA solo lee tu frase. Tú revisas el resultado. Al confirmar, el gasto se guarda primero en el teléfono y se sincroniza con la nube cuando hay conexión.",
      draftNotice: "Arquitectura en diseño: puede cambiar",
      nodes: {
        mobileApp: {
          name: "App móvil",
          note: "SQLite en el teléfono · sin internet",
        },
        api: {
          name: "API",
          note: "Verifica que el proyecto sea tuyo",
        },
        artificialIntelligence: { name: "Agente de IA" },
        database: { name: "Base de datos" },
      },
      steps: [
        {
          id: "write",
          title: "Escribes",
          dataLabel: "«Tacos 250»",
          description: "«Tacos 250» sale de la app hacia la API.",
        },
        {
          id: "read",
          title: "Bedrock la lee",
          dataLabel: "Comida · $250.00",
          description: "Devuelve monto, concepto y categoría.",
        },
        {
          id: "review",
          title: "Lo revisas",
          dataLabel: "Se registrará así",
          description:
            "La app muestra «Se registrará así». Todavía no se guarda nada.",
        },
        {
          id: "save",
          title: "Lo guardas",
          dataLabel: "Sincronizar",
          description:
            "Se guarda en el teléfono y se sincroniza con Aurora cuando hay conexión.",
        },
      ],
    },
    technology: {
      label: "Tecnología",
      title: "Código abierto, por diseño.",
      description:
        "Bitacoral es de código abierto con licencia GPLv3: todo el código es público en GitHub. Una aplicación multiplataforma que combina almacenamiento local, servicios en la nube e inteligencia artificial.",
      groupNames: {
        mobile: "Aplicación móvil",
        server: "Servidor",
        database: "Base de datos",
        cloud: "Nube",
        artificialIntelligence: "IA",
        infrastructure: "Infraestructura",
      },
      licenseSummary:
        "Puedes usar, estudiar, modificar y compartir el código. Toda versión modificada que se distribuya debe publicarse también con GPLv3 y con su código fuente.",
      licenseLinkText: "Leer la licencia",
      repositoryLinkText: "Ver código en GitHub",
    },
    questions: {
      label: "Preguntas",
      title: "Preguntas frecuentes",
      items: [
        {
          question: "¿Cuándo sale?",
          answer:
            "Estamos terminando la primera versión. Deja tu correo y te avisamos el día que esté en las tiendas.",
        },
        {
          question: "¿Necesito internet?",
          answer:
            "Para escribir el gasto en una frase, sí. Sin conexión lo registras a mano y se sincroniza después.",
        },
        {
          question: "¿Se conecta a mi banco?",
          answer:
            "No. Tú registras tus gastos y la app no pide datos bancarios.",
        },
        {
          question: "¿Es de código abierto?",
          answer:
            "Sí, con licencia GPLv3. Todo el código es público en GitHub: cualquiera puede revisar cómo funciona y cómo se manejan tus datos.",
        },
        {
          question: "¿Qué pasa con mis datos?",
          answer:
            "Se guardan cifrados en tu cuenta y solo se usan para que la app funcione. Puedes borrar tu cuenta y tus datos desde la app.",
        },
      ],
    },
    waitlist: {
      title: "Sé de los primeros en usarla.",
      description:
        "Deja tu correo y te avisamos cuando Bitacoral esté en App Store y Google Play.",
      form: {
        emailLabel: "Correo electrónico",
        emailPlaceholder: "tu@correo.com",
        submitText: "Avísame cuando salga",
        statusMessages: {
          idle: "",
          sending: "Enviando…",
          succeeded: "Listo. Te escribimos cuando salga.",
          failed: "No pudimos guardar tu correo. Inténtalo de nuevo.",
        },
        privacyNote: "Solo usamos tu correo para avisarte del lanzamiento.",
      },
    },
    footer: {
      technologyLinkText: "Tecnología",
      copyright: "© 2026 Bitacoral. Hecho en México.",
    },
  },
  en: {
    navigation: {
      label: "Main",
      howItWorksText: "How it works",
      projectsText: "Projects",
      underTheHoodText: "Under the hood",
      questionsText: "FAQ",
      waitlistText: "Join the waitlist",
    },
    hero: {
      titleStart: "Your expenses,",
      titleHighlight: "the way you say them.",
      description:
        "It's 2:40. You just paid for some tacos. You write “Tacos 250” and already know the money will last until Thursday.",
      screenAlt:
        "Bitacoral Home screen: at the current pace, the money lasts until Thursday the 24th.",
      facts: [
        { value: "1", description: "sentence per expense" },
        { value: "0", description: "forms to fill in" },
        { value: "0", description: "bank details to share" },
      ],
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
      steps: [
        {
          id: "write",
          title: "Write",
          description: "As you would say it.",
          screenAlt:
            "Recording an expense with the phrase “Tacos 250 yesterday” while the app interprets it.",
        },
        {
          id: "review",
          title: "Check",
          description:
            "Review what the app understood and correct it if needed.",
          screenAlt:
            "The app shows “It will be saved as”: $250.00, Tacos, Food, yesterday Dec 18, Personal project.",
        },
        {
          id: "save",
          title: "Save",
          description: "Home updates immediately.",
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
    tourToggle: { pauseText: "Pause", playText: "Play" },
    architecture: {
      label: "Under the hood",
      title: "What happens when you record an expense",
      description:
        "The AI only reads your sentence. You check the result. When you confirm, the expense is saved on the phone first and syncs to the cloud when there is a connection.",
      draftNotice: "Architecture in progress: it may change",
      nodes: {
        mobileApp: {
          name: "Mobile app",
          note: "SQLite on the phone · works offline",
        },
        api: {
          name: "API",
          note: "Checks the project is yours",
        },
        artificialIntelligence: { name: "AI agent" },
        database: { name: "Database" },
      },
      steps: [
        {
          id: "write",
          title: "You type",
          dataLabel: "“Tacos 250”",
          description: "“Tacos 250” goes from the app to the API.",
        },
        {
          id: "read",
          title: "Bedrock reads it",
          dataLabel: "Food · $250.00",
          description: "It returns amount, item and category.",
        },
        {
          id: "review",
          title: "You check it",
          dataLabel: "It will be saved as",
          description:
            "The app shows “It will be saved as”. Nothing is saved yet.",
        },
        {
          id: "save",
          title: "You save it",
          dataLabel: "Sync",
          description:
            "It is saved on the phone and syncs to Aurora when there is a connection.",
        },
      ],
    },
    technology: {
      label: "Technology",
      title: "Open source by design.",
      description:
        "Bitacoral is open source under the GPLv3 license: all the code is public on GitHub. A cross-platform app that combines local storage, cloud services and artificial intelligence.",
      groupNames: {
        mobile: "Mobile app",
        server: "Server",
        database: "Database",
        cloud: "Cloud",
        artificialIntelligence: "AI",
        infrastructure: "Infrastructure",
      },
      licenseSummary:
        "You can use, study, change and share the code. Any modified version you distribute must also be released under GPLv3, with its source code.",
      licenseLinkText: "Read the license",
      repositoryLinkText: "View code on GitHub",
    },
    questions: {
      label: "FAQ",
      title: "Frequently asked questions",
      items: [
        {
          question: "When does it launch?",
          answer:
            "We are finishing the first version. Leave your email and we will let you know the day it reaches the stores.",
        },
        {
          question: "Do I need internet?",
          answer:
            "To type the expense as a sentence, yes. Offline you record it by hand and it syncs later.",
        },
        {
          question: "Does it connect to my bank?",
          answer:
            "No. You record your expenses and the app never asks for bank details.",
        },
        {
          question: "Is it open source?",
          answer:
            "Yes, under the GPLv3 license. All the code is public on GitHub: anyone can review how it works and how your data is handled.",
        },
        {
          question: "What happens to my data?",
          answer:
            "It is stored encrypted in your account and only used to make the app work. You can delete your account and your data from the app.",
        },
      ],
    },
    waitlist: {
      title: "Be among the first to use it.",
      description:
        "Leave your email and we will let you know when Bitacoral is on the App Store and Google Play.",
      form: {
        emailLabel: "Email",
        emailPlaceholder: "you@email.com",
        submitText: "Notify me",
        statusMessages: {
          idle: "",
          sending: "Sending…",
          succeeded: "Done. We will email you at launch.",
          failed: "We could not save your email. Please try again.",
        },
        privacyNote: "We only use your email to tell you about the launch.",
      },
    },
    footer: {
      technologyLinkText: "Technology",
      copyright: "© 2026 Bitacoral. Made in Mexico.",
    },
  },
};
