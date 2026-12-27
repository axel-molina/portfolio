import type { Dictionary } from "./types";

export const es: Dictionary = {
  meta: {
    title: "Axel Molina · Full Stack Developer",
    description:
      "Axel Molina desarrolla productos web de punta a punta: React, Next.js y TypeScript sobre .NET, más skills propias y servidores MCP. Buenos Aires.",
    keywords: [
      "Axel Molina",
      "Full Stack Developer",
      "React",
      "Next.js",
      "TypeScript",
      ".NET",
      "AWS",
      "Inteligencia Artificial",
      "Servidores MCP",
      "Skills propias",
      "Orquestación de agentes",
      "IDEs agénticos",
      "Portfolio 2027",
      "Buenos Aires",
    ],
  },
  profile: {
    name: "Axel Molina",
    role: "Full Stack Developer",
    email: "ivanmolina052@gmail.com",
    linkedin: "https://linkedin.com/in/axelmolina-dev",
    github: "https://github.com/axel-molina",
    location: "Buenos Aires, Argentina",
    cv: "/cv/Axel-Molina-CV.pdf",
    experienceYears: "5+",
    summary:
      "Full Stack Developer con más de cinco años creando productos digitales con React, Next.js, TypeScript y .NET. Creo skills propias, conecto servidores MCP y orquesto agentes.",
  },
  navigation: [
    { href: "#sobre-mi", label: "Sobre mí" },
    { href: "#proyectos", label: "Proyectos" },
    { href: "#skills", label: "Skills" },
    { href: "#ia", label: "IA" },
    { href: "#contacto", label: "Contacto" },
  ],
  mobileNavigation: [
    { href: "#sobre-mi", label: "Sobre mí" },
    { href: "#proyectos", label: "Proyectos" },
    { href: "#skills", label: "Skills" },
    { href: "#ia", label: "IA" },
    { href: "#formacion", label: "Formación" },
    { href: "#contacto", label: "Contacto" },
  ],
  about: {
    eyebrow: "Sobre mí",
    titleBefore: "Full stack con ",
    titleHighlight: ".NET y React",
    titleAfter: ", con las herramientas de IA integradas.",
    body: "Soy Full Stack Developer con base en e-commerce. Trabajo con React, Next.js y TypeScript sobre backends .NET/C# y SQL Server, integrando servicios AWS, testing y CI/CD. Combino ingeniería de producto con IA agéntica: creo skills propias, conecto servidores MCP y orquesto agentes para optimizar flujos de trabajo.",
    tags: ["React", "Next.js", "TypeScript", ".NET", "AWS", "Skills propias", "MCP", "Orquestación de agentes"],
    stats: {
      experience: "Experiencia",
      projects: "Proyectos",
      certifications: "Certificaciones",
      basedIn: "Basado en",
      yearsSuffix: " años",
      location: "Buenos Aires",
    },
  },
  projects: [
    {
      slug: "qrcodedj",
      title: "QRDJ",
      featured: true,
      categories: ["SaaS", "Música", "Pagos"],
      summary:
        "SaaS para DJs: los invitados piden canciones escaneando un QR y el DJ aprueba y ordena la cola en tiempo real, con planes de suscripción y cobros integrados. Se conecta con DiscNativePro para llevar las canciones aprobadas directo a su playlist.",
      tech: ["React", "TypeScript", "Supabase", "Mercado Pago", "PayPal"],
      cover: {
        src: "/projects/qrcodedj.png",
        alt: "Landing de QRDJ con su propuesta de pedidos de canciones por QR para DJs",
      },
      links: [{ label: "Demo", href: "https://qrdj.com.ar/", kind: "external" }],
    },
    {
      slug: "discnativepro",
      title: "DiscNativePro",
      featured: true,
      categories: ["Desktop", "IA", "Open Source"],
      summary:
        "Software de DJ open source y multiplataforma con audio de baja latencia y matching armónico asistido por IA.",
      tech: ["C++20", "JUCE", "GitHub Actions"],
      cover: {
        src: "/projects/discnativepro.png",
        alt: "Sitio oficial de DiscNativePro mostrando su suite de DJ nativa",
      },
      links: [
        { label: "Demo", href: "https://discnativepro.dev.ar", kind: "external" },
        { label: "Repo", href: "https://github.com/axel-molina/DiscNativePro", kind: "repo" },
      ],
    },
    {
      slug: "aprendeguitarra",
      title: "AprendeGuitarra",
      categories: ["Full Stack", "E-learning"],
      summary:
        "Plataforma interactiva de aprendizaje musical con un plan de estudios por niveles, tablaturas y evaluación de habilidades.",
      tech: ["Next.js", "AlphaTab", "SEO técnico"],
      cover: {
        src: "/projects/aprendeguitarra.png",
        alt: "Vista ilustrativa de AprendeGuitarra con tablatura interactiva y evaluación de habilidades",
      },
      links: [{ label: "Demo", href: "https://aprendeguitarra.site", kind: "external" }],
    },
    {
      slug: "gamecollab",
      title: "GameCollab",
      categories: ["Red social", "Colaboración"],
      summary:
        "Red social para conectar desarrolladores, artistas, músicos y diseñadores mediante proyectos y roles de colaboración.",
      tech: ["Supabase", "PostgreSQL", "Storage"],
      cover: {
        src: "/projects/gamecollab.png",
        alt: "Página de inicio de GameCollab, red social para armar proyectos en equipo",
      },
      links: [
        { label: "Repo", href: "https://github.com/axel-molina/game-collab-app", kind: "repo" },
      ],
    },
    {
      slug: "alto-bondi",
      title: "Alto Bondi",
      categories: ["Game", "Multiplayer"],
      summary:
        "Simulador de conducción multijugador local 1 vs 1 en pantalla dividida, finalista de la Game Jam de la Ciudad de Buenos Aires.",
      tech: ["Unity", "Split-screen", "ADVA"],
      cover: {
        src: "/projects/alto-bondi.jpg",
        alt: "Ilustración promocional de Alto Bondi con colectivos compitiendo en la avenida",
      },
      links: [{ label: "Jugar", href: "https://oslothlas.itch.io/alto-bondi", kind: "external" }],
    },
  ],
  skillGroups: [
    {
      key: "frontend",
      title: "Frontend",
      items: [
        "React",
        "Next.js",
        "TypeScript",
        "JavaScript ES6+",
        "Redux",
        "React Native",
        "Tailwind CSS",
        "Bootstrap",
        "HTML5",
        "CSS3",
        "Storybook",
      ],
    },
    {
      key: "backend",
      title: "Backend y datos",
      items: [
        "C#",
        ".NET / .NET Core",
        "APIs REST",
        "Microservicios",
        "Entity Framework Core",
        "SQL Server",
        "MySQL",
      ],
    },
    {
      key: "cloud",
      title: "Cloud y DevOps",
      items: [
        "AWS S3",
        "AWS Amplify",
        "AWS Cognito",
        "CodeCommit",
        "CodeArtifact",
        "GitHub Actions",
        "GitHub Releases",
        "Git",
        "Bitbucket",
        "Jira",
      ],
    },
    {
      key: "quality",
      title: "Testing y calidad",
      items: ["Vitest", "React Testing Library", "Rendimiento", "SEO técnico", "UI/UX"],
    },
    {
      key: "ai",
      title: "Datos, IA y agentes",
      items: [
        "GitHub Copilot",
        "Cursor",
        "Claude Code",
        "Antigravity",
        "OpenCode",
        "Google Gemini",
        "NotebookLM",
        "Skills propias",
        "Servidores MCP",
        "Orquestación de agentes",
        "IDEs agénticos",
        "Pandas",
        "scikit-learn",
      ],
    },
    {
      key: "methods",
      title: "Metodologías",
      items: ["Scrum", "Agile", "Equipos distribuidos"],
    },
  ],
  experience: [
    {
      id: "oversoft",
      company: "Oversoft",
      role: "Desarrollador Full Stack",
      period: "nov 2022 · actual",
      current: true,
      highlights: [
        "Plataforma de gestión de vehículos y e-commerce para el mercado automotor: fichas de vehículos, órdenes de compra y herramientas internas.",
        "Migración de módulos core a React, TypeScript y .NET con SQL Server; APIs REST con Entity Framework Core.",
        "Integración de AWS S3, Amplify, Cognito, CodeCommit y CodeArtifact; testing con Vitest y React Testing Library en equipos Scrum.",
      ],
    },
    {
      id: "aol-ideas",
      company: "AOL Ideas",
      role: "Desarrollador de Software",
      period: "abr 2022 · oct 2022",
      highlights: [
        "Aplicaciones web y móviles con React, React Native y TypeScript para clientes globales.",
        "Integración de APIs REST y colaboración con equipos distribuidos en distintos husos horarios.",
      ],
    },
    {
      id: "casa-del-audio",
      company: "Casa del Audio",
      role: "Operador E-commerce",
      period: "ene 2022 · mar 2022",
      highlights: [
        "Administré la tienda online: catálogo, SEO y análisis con Google Analytics y SEMrush.",
        "Priorización del backlog junto al equipo de desarrollo.",
      ],
    },
    {
      id: "trust-digital-producer",
      company: "Trust Digital Producer",
      role: "Desarrollador Web",
      period: "ene 2021 · dic 2021",
      highlights: [
        "Landing pages responsivas con HTML, CSS, JavaScript, React, Bootstrap y Tailwind CSS.",
        "Rediseñé sitios para mejorar la experiencia de uso.",
      ],
    },
  ],
  aiWorkflow: {
    eyebrow: "Flujo con IA",
    titleBefore: "La IA multiplica la ejecución; el ",
    titleHighlight: "criterio",
    titleAfter: " mantiene el control.",
    subtitle:
      "Un flujo de siete etapas en el que la IA acelera y la ingeniería decide, con IDEs agénticos, skills propias, servidores MCP y orquestación de agentes. Herramientas con las que entrego:",
    tools: [
      "GitHub Copilot",
      "Cursor",
      "Claude Code",
      "Antigravity",
      "OpenCode",
      "Google Gemini",
      "NotebookLM",
      "GitHub Actions",
    ],
    capabilityTags: ["Skills propias", "Servidores MCP", "Orquestación de agentes", "IDEs agénticos"],
    capabilitiesEyebrow: "Ingeniería agéntica",
    capabilitiesTitleBefore: "Skills propias, servidores ",
    capabilitiesTitleHighlight: "MCP",
    capabilitiesTitleAfter: " y orquestación de agentes.",
    capabilitiesSubtitle:
      "Diseño las herramientas y los flujos en los que corren los agentes, con el contexto y los estándares del proyecto.",
    stages: [
      {
        number: 1,
        label: "Descubrir",
        purpose: "Comprender el problema, el contexto y las restricciones antes de generar soluciones.",
      },
      {
        number: 2,
        label: "Especificar",
        purpose: "Convertir objetivos en criterios de aceptación, límites y artefactos accionables.",
      },
      {
        number: 3,
        label: "Planificar",
        purpose: "Dividir el trabajo, identificar dependencias y seleccionar agentes, skills o herramientas.",
      },
      {
        number: 4,
        label: "Construir",
        purpose:
          "Coordinar IDEs agénticos, skills propias y servidores MCP para implementar y generar recursos manteniendo decisiones explícitas.",
      },
      {
        number: 5,
        label: "Verificar",
        purpose:
          "Revisar código, ejecutar pruebas y comprobar seguridad, accesibilidad y criterios de aceptación con validación humana.",
      },
      {
        number: 6,
        label: "Optimizar",
        purpose: "Medir y mejorar performance, calidad, coste y mantenibilidad.",
      },
      {
        number: 7,
        label: "Entregar",
        purpose: "Automatizar releases, documentar decisiones y dejar el trabajo listo para evolucionar.",
      },
    ],
    caseTitle: "Entrega automatizada en DiscNativePro",
    caseBody:
      "Builds para Linux y Windows con GitHub Actions, publicación de releases y autoactualizaciones mediante GitHub Releases.",
    avatar: {
      src: "/avatar/axel-anime-programming-cutout.png",
      alt: "Avatar de estilo anime de Axel programando en su escritorio",
    },
  },
  aiCapabilities: [
    {
      key: "skills",
      title: "Skills propias",
      badge: "Creación de skills",
      featured: true,
      description:
        "Empaqueto convenciones, criterios de calidad y pasos repetibles en skills reutilizables para que cada agente ejecute con el contexto y los estándares del proyecto.",
    },
    {
      key: "mcp",
      title: "Servidores MCP",
      badge: "Integración MCP",
      featured: true,
      description:
        "Conecto los agentes con repositorios, documentación, herramientas y datos mediante servidores MCP.",
    },
    {
      key: "orchestration",
      title: "Orquestación de agentes",
      badge: "Multi-agente",
      description:
        "Reparto el trabajo entre agentes especializados de implementación, testing, revisión y documentación, con validación humana en cada etapa.",
    },
    {
      key: "ides",
      title: "IDEs agénticos",
      description:
        "Trabajo con IDEs agénticos, contexto persistente y memoria de proyecto.",
    },
    {
      key: "resources",
      title: "Generación de recursos",
      badge: "Assets con IA",
      description:
        "Genero y evalúo prototipos y assets visuales con IA antes de integrarlos al producto.",
    },
    {
      key: "automation",
      title: "Automatización y optimización",
      description:
        "Automatizo builds, validaciones y entregas con GitHub Actions y optimizo el flujo antes de sumar más herramientas.",
    },
  ],
  formationCards: [
    {
      key: "google-ai",
      title: "Google AI Professional Certificate",
      meta: "Google / Coursera · 2026",
      description:
        "Certificación profesional en IA aplicada, integrada por seis cursos: app building, análisis de datos, creación de contenido, escritura, investigación y brainstorming.",
      credential: {
        label: "Ver credencial",
        href: "https://www.coursera.org/account/accomplishments/professional-cert/certificate/NSQEQM07YTLP",
      },
    },
    {
      key: "ai-fundamentals",
      title: "AI Fundamentals",
      meta: "Google · jun. 2026",
      description: "Curso de fundamentos de inteligencia artificial de Google.",
      credential: {
        label: "Ver credencial",
        href: "https://www.coursera.org/account/accomplishments/records/0RBE22HK2DU1",
      },
    },
    {
      key: "ml-educacionit",
      title: "Machine Learning",
      meta: "EducacionIT · dic. 2023",
      description: "Machine learning aplicado, con Pandas y scikit-learn.",
      credential: {
        label: "Ver credencial",
        href: "https://www.educacionit.com/perfil/ivan-molina-369134/certificado/68646",
      },
    },
    {
      key: "scrum",
      title: "Scrum Fundamentals Certified",
      meta: "SCRUMstudy",
      description: "Fundamentos de Scrum y trabajo ágil en equipos de producto.",
      pending: "Credencial por publicar",
    },
    {
      key: "unq",
      title: "Tecnicatura en Programación",
      meta: "Universidad Nacional de Quilmes · 2020–2023",
      description: "Tecnicatura Universitaria en Programación Informática, cursada.",
    },
  ],
  languages: [
    { name: "Español", level: "Nativo" },
    { name: "Inglés", level: "A2" },
  ],
  heroAvatar: {
    src: "/avatar/axel-anime-cutout.png",
    alt: "Avatar de estilo anime de Axel Molina de pie",
    width: 928,
    height: 1908,
  },
  contactAvatar: {
    src: "/avatar/axel-anime-contact-cutout.png",
    alt: "Avatar de estilo anime de Axel Molina atendiendo una llamada",
    width: 1000,
    height: 1874,
  },
  ui: {
    nav: {
      brandCta: "Contrátame",
      open: "Abrir menú",
      close: "Cerrar menú",
      navAria: "Secciones",
      mobileAria: "Menú móvil",
    },
    footer: { aria: "Pie", copy: "© 2027 Axel Molina. Hecho con código e IA." },
    toTop: "Volver arriba",
    hero: {
      greet: "Hola, soy Axel",
      titleBefore: "Construyendo ",
      titleHighlight: "experiencias",
      titleAfter: ".",
      roles: [
        ["Full Stack", "Developer"],
        ["IA agéntica", "Skills · MCP"],
        ["E-commerce", "a producción"],
      ],
      ctaProjects: "Ver proyectos",
      ctaCv: "Descargar CV",
      scroll: "Seguí bajando",
    },
    projects: {
      eyebrow: "Trabajo",
      titleBefore: "Proyectos ",
      titleHighlight: "seleccionados",
      titleAfter: "",
      sub: "Productos en producción, código abierto y demos en vivo. Cada tarjeta enlaza al proyecto funcionando o a su repositorio.",
      featured: "Destacado",
    },
    skills: {
      eyebrow: "Skills",
      titleBefore: "Stack y ",
      titleHighlight: "herramientas",
      titleAfter: "",
      sub: "Las tecnologías que uso a diario en producto, agrupadas por disciplina.",
    },
    experience: {
      eyebrow: "Trayectoria",
      titleBefore: "Qué construí en ",
      titleHighlight: "cuatro equipos",
      titleAfter: ".",
      now: "Actual",
    },
    formation: {
      eyebrow: "Formación",
      titleBefore: "Cuatro certificaciones y una ",
      titleHighlight: "tecnicatura",
      titleAfter: " en curso.",
    },
    contact: {
      eyebrow: "Contacto",
      sub: "Disponible para oportunidades full stack y proyectos con IA aplicada. Te respondo desde Buenos Aires.",
      labels: { email: "Email", linkedin: "LinkedIn", github: "GitHub", location: "Ubicación" },
      values: { linkedin: "/in/axelmolina-dev", github: "@axel-molina", location: "Buenos Aires, Argentina" },
      subjectPrefix: "Portfolio: contacto de",
      copyEmail: "Copiar email",
    },
    form: {
      name: "Nombre",
      email: "Email",
      message: "Mensaje",
      placeholders: {
        name: "Tu nombre",
        email: "tu@email.com",
        message: "Contame sobre tu proyecto o la oportunidad…",
      },
      submit: "Enviar mensaje",
      sending: "Enviando…",
      note: "Tus mensajes me llegan directo al correo. También podés escribirme a {email}.",
    },
    toast: {
      emailCopied: "Email copiado: {email}",
      copyFallback: "Copiá manualmente: {email}",
      fillAll: "Completá nombre, email y mensaje.",
      badEmail: "Revisá el formato del email.",
      sent: "Mensaje enviado. Te respondo por email.",
      sendError: "No se pudo enviar. Escribime a {email}.",
    },
  },
};
