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

export type WaitlistConfirmationContent = {
  title: string;
  emailLabel: string;
  nextStepLabel: string;
  nextStep: string;
  note: string;
  changeEmailText: string;
};

export type WaitlistFormContent = {
  emailLabel: string;
  emailPlaceholder: string;
  submitText: string;
  statusMessages: { sending: string; failed: string };
  privacyNote: string;
  confirmation: WaitlistConfirmationContent;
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
      underTheHoodText: "Tecnología",
      questionsText: "Preguntas",
      waitlistText: "Lista de espera",
    },
    hero: {
      titleStart: "Tus gastos,",
      titleHighlight: "como tú los dices.",
      description:
        "Bitacoral es una app para llevar tus gastos. Escribes «Tacos 250», se guarda y ves hasta qué día te alcanza el dinero.",
      screenAlt:
        "Pantalla de Inicio de Bitacoral: te quedan $6,720 para 7 días. Si sigues gastando igual, el dinero se te acaba el jueves 24.",
      facts: [
        { value: "1", description: "frase para anotar un gasto" },
        { value: "0", description: "formularios que llenar" },
        { value: "0", description: "datos de tu banco" },
      ],
    },
    answer: {
      intro: "Si sigues gastando igual, el dinero te alcanza hasta el",
      lastCoveredDay: "jueves 24",
      payday: "y te pagan hasta el 26.",
      explanation:
        "Esto es lo que ves al abrir la app. Sale de los gastos que vas anotando y de la fecha en que te pagan. En este ejemplo puedes gastar hasta $960 al día para llegar al 26.",
      amounts: [
        { name: "Te quedan", value: "$6,720.00" },
        { name: "Puedes gastar al día", value: "$960" },
      ],
    },
    flow: {
      label: "Cómo funciona",
      steps: [
        {
          id: "write",
          title: "Escribe",
          description: "Pones el gasto como te salga: «Tacos 250 ayer».",
          screenAlt:
            "Registrar gasto con la frase «Tacos 250 ayer» mientras la app la interpreta.",
        },
        {
          id: "review",
          title: "Revisa",
          description:
            "Ves si el monto, la fecha y la categoría están bien. Si no, los cambias.",
          screenAlt:
            "La app muestra «Se registrará así»: $250, Tacos, Comida, ayer 18 dic, proyecto Personal.",
        },
        {
          id: "save",
          title: "Guarda",
          description:
            "El gasto se guarda y se actualiza hasta qué día te alcanza.",
          screenAlt: "Inicio actualizado después de guardar.",
        },
      ],
    },
    projects: {
      label: "Proyectos y ahorros",
      title: "Separa tus gastos por proyecto.",
      steps: [
        "Haz un proyecto para la casa, otro para un viaje y otro para regalos.",
        "Le puedes poner un presupuesto, o una meta si estás ahorrando.",
        "Si te estás pasando, la app te avisa.",
      ],
      projectsScreenAlt:
        "Pantalla Proyectos con cajas de color: Personal, Viaje a Cancún, Casa, Regalos y dos ahorros.",
      projectDetailsScreenAlt:
        "Detalle del Viaje a Cancún: $8,900 gastados; quedan $1,100 de $10,000.",
    },
    privacy: {
      label: "Privacidad y uso sin internet",
      title: "Sirve sin internet y no te pide datos del banco.",
      benefits: [
        {
          id: "offline",
          title: "Puedes usarla sin internet",
          description:
            "Si no hay señal, llenas el gasto a mano y se guarda en el teléfono. Cuando vuelve el internet, se sincroniza.",
        },
        {
          id: "bank",
          title: "No se conecta a tu banco",
          description:
            "Los gastos los anotas tú. La app no te pide tu tarjeta ni tu cuenta.",
        },
        {
          id: "backup",
          title: "No tienes que crear una cuenta",
          description:
            "Si creas una, tus gastos se respaldan y los tienes ahí cuando cambies de teléfono.",
        },
      ],
      securityNote: "Tus datos se guardan cifrados.",
    },
    tourToggle: { pauseText: "Pausar", playText: "Reproducir" },
    architecture: {
      label: "Cómo está hecha",
      title: "Qué pasa cuando registras un gasto",
      description:
        "Una inteligencia artificial lee la frase y saca los datos del gasto. Tú los revisas y, cuando los guardas, quedan en el teléfono y luego se suben a la nube.",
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
          description: "La frase sale del teléfono y llega al servidor (API).",
        },
        {
          id: "read",
          title: "La IA lo lee",
          dataLabel: "Comida · $250.00",
          description:
            "Amazon Bedrock saca el monto, el concepto y la categoría.",
        },
        {
          id: "review",
          title: "Lo revisas",
          dataLabel: "Se registrará así",
          description:
            "Ves cómo va a quedar. Hasta aquí no se ha guardado nada.",
        },
        {
          id: "save",
          title: "Lo guardas",
          dataLabel: "Sincronizar",
          description:
            "Se guarda en el teléfono y, con internet, también en la base de datos (Aurora).",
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
            "Todavía no tenemos fecha, estamos terminando la primera versión. Si dejas tu correo, te escribimos cuando ya se pueda descargar.",
        },
        {
          question: "¿Necesito internet?",
          answer:
            "Solo si quieres anotar el gasto con una frase. Sin internet lo llenas a mano y se sincroniza después.",
        },
        {
          question: "¿Se conecta a mi banco?",
          answer:
            "No. Los gastos los anotas tú y la app no te pide datos del banco.",
        },
        {
          question: "¿Es de código abierto?",
          answer:
            "Sí, con licencia GPLv3. El código está en GitHub por si quieres ver cómo funciona o qué hacemos con tus datos.",
        },
        {
          question: "¿Qué pasa con mis datos?",
          answer:
            "Se guardan cifrados y los usamos solo para que la app funcione. Si quieres, puedes borrar tu cuenta y tus datos desde la app.",
        },
      ],
    },
    waitlist: {
      title: "Te avisamos cuando salga.",
      description:
        "Déjanos tu correo y te escribimos cuando Bitacoral esté en App Store y Google Play.",
      form: {
        emailLabel: "Correo electrónico",
        emailPlaceholder: "tu@correo.com",
        submitText: "Avísame cuando salga",
        statusMessages: {
          sending: "Enviando…",
          failed:
            "No se pudo guardar tu correo. Revisa tu internet e intenta de nuevo.",
        },
        privacyNote:
          "La app todavía no sale. Tu correo solo lo usamos para avisarte.",
        confirmation: {
          title: "Te encuentras en lista de espera",
          emailLabel: "Tu correo",
          nextStepLabel: "Te escribimos",
          nextStep: "Cuando ya se pueda descargar",
          note: "Antes de eso no te va a llegar nada.",
          changeEmailText: "Registrar otro correo",
        },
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
      underTheHoodText: "Technology",
      questionsText: "FAQ",
      waitlistText: "Join the waitlist",
    },
    hero: {
      titleStart: "Your expenses,",
      titleHighlight: "the way you say them.",
      description:
        "Bitacoral is an app to keep track of your spending. You type “Tacos 250”, it gets saved, and you see which day your money lasts until.",
      screenAlt:
        "Bitacoral Home screen: you have $6,720 left for 7 days. If you keep spending the same, your money runs out on Thursday the 24th.",
      facts: [
        { value: "1", description: "sentence to record an expense" },
        { value: "0", description: "forms to fill in" },
        { value: "0", description: "bank details" },
      ],
    },
    answer: {
      intro: "If you keep spending the same, your money lasts until",
      lastCoveredDay: "Thursday 24",
      payday: "and you get paid on the 26th.",
      explanation:
        "This is what you see when you open the app. It comes from the expenses you write down and the date you get paid. In this example you can spend up to $960 a day to make it to the 26th.",
      amounts: [
        { name: "You have left", value: "$6,720.00" },
        { name: "You can spend per day", value: "$960" },
      ],
    },
    flow: {
      label: "How it works",
      steps: [
        {
          id: "write",
          title: "Write",
          description:
            "Type the expense however you like: “Tacos 250 yesterday”.",
          screenAlt:
            "Recording an expense with the phrase “Tacos 250 yesterday” while the app interprets it.",
        },
        {
          id: "review",
          title: "Check",
          description:
            "See if the amount, date and category are right. If not, change them.",
          screenAlt:
            "The app shows “It will be saved as”: $250, Tacos, Food, yesterday Dec 18, Personal project.",
        },
        {
          id: "save",
          title: "Save",
          description:
            "The expense is saved and the day your money lasts until is updated.",
          screenAlt: "Home updated after saving.",
        },
      ],
    },
    projects: {
      label: "Projects and savings",
      title: "Separate your expenses by project.",
      steps: [
        "Make one project for the house, another for a trip and another for gifts.",
        "You can give it a budget, or a goal if you're saving.",
        "If you're going over, the app lets you know.",
      ],
      projectsScreenAlt:
        "Projects screen with colored boxes: Personal, Trip to Cancún, House, Gifts and two savings.",
      projectDetailsScreenAlt:
        "Trip to Cancún detail: $8,900 spent; $1,100 left of $10,000.",
    },
    privacy: {
      label: "Privacy and offline use",
      title: "It works offline and doesn't ask for bank details.",
      benefits: [
        {
          id: "offline",
          title: "You can use it offline",
          description:
            "If there's no signal, you fill in the expense by hand and it's saved on your phone. When you're back online, it syncs.",
        },
        {
          id: "bank",
          title: "It doesn't connect to your bank",
          description:
            "You write down your expenses. The app doesn't ask for your card or account.",
        },
        {
          id: "backup",
          title: "You don't have to create an account",
          description:
            "If you create one, your expenses are backed up and they'll be there when you change phones.",
        },
      ],
      securityNote: "Your data is stored encrypted.",
    },
    tourToggle: { pauseText: "Pause", playText: "Play" },
    architecture: {
      label: "How it is built",
      title: "What happens when you record an expense",
      description:
        "An AI reads the sentence and picks out the details. You check them and, when you save, they stay on your phone and are then uploaded to the cloud.",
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
          description:
            "The sentence leaves your phone and reaches the server (API).",
        },
        {
          id: "read",
          title: "The AI reads it",
          dataLabel: "Food · $250.00",
          description:
            "Amazon Bedrock picks out the amount, the item and the category.",
        },
        {
          id: "review",
          title: "You check it",
          dataLabel: "It will be saved as",
          description:
            "You see how it will look. Nothing has been saved up to here.",
        },
        {
          id: "save",
          title: "You save it",
          dataLabel: "Sync",
          description:
            "It's saved on your phone and, once online, in the database (Aurora) too.",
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
          question: "When is it coming out?",
          answer:
            "We don't have a date yet, we're finishing the first version. If you leave your email, we'll write to you when you can download it.",
        },
        {
          question: "Do I need internet?",
          answer:
            "Only if you want to add the expense with a sentence. Offline you fill it in by hand and it syncs later.",
        },
        {
          question: "Does it connect to my bank?",
          answer:
            "No. You write down your expenses and the app doesn't ask for bank details.",
        },
        {
          question: "Is it open source?",
          answer:
            "Yes, under the GPLv3 license. The code is on GitHub if you want to see how it works or what we do with your data.",
        },
        {
          question: "What happens to my data?",
          answer:
            "It's stored encrypted and we only use it to make the app work. You can delete your account and your data from the app.",
        },
      ],
    },
    waitlist: {
      title: "We'll let you know when it's out.",
      description:
        "Leave us your email and we'll write to you when Bitacoral is on the App Store and Google Play.",
      form: {
        emailLabel: "Email",
        emailPlaceholder: "you@email.com",
        submitText: "Notify me",
        statusMessages: {
          sending: "Sending…",
          failed:
            "Your email couldn't be saved. Check your internet and try again.",
        },
        privacyNote:
          "The app isn't out yet. We only use your email to let you know.",
        confirmation: {
          title: "You're on the waitlist",
          emailLabel: "Your email",
          nextStepLabel: "We'll write to you",
          nextStep: "When you can download it",
          note: "You won't get anything before that.",
          changeEmailText: "Add another email",
        },
      },
    },
    footer: {
      technologyLinkText: "Technology",
      copyright: "© 2026 Bitacoral. Made in Mexico.",
    },
  },
};
