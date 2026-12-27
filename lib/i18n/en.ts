import type { Dictionary } from "./types";

export const en: Dictionary = {
  meta: {
    title: "Axel Molina · Full Stack Developer",
    description:
      "Axel Molina builds web products end to end: React, Next.js and TypeScript on .NET, plus custom skills, MCP servers and agent orchestration. Buenos Aires.",
    keywords: [
      "Axel Molina",
      "Full Stack Developer",
      "React",
      "Next.js",
      "TypeScript",
      ".NET",
      "AWS",
      "Artificial Intelligence",
      "MCP servers",
      "Custom skills",
      "Agent orchestration",
      "Agentic IDEs",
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
      "Full Stack Developer with over five years building digital products with React, Next.js, TypeScript and .NET. I also build custom skills, wire up MCP servers and orchestrate agents.",
  },
  navigation: [
    { href: "#sobre-mi", label: "About" },
    { href: "#proyectos", label: "Projects" },
    { href: "#skills", label: "Skills" },
    { href: "#ia", label: "AI" },
    { href: "#contacto", label: "Contact" },
  ],
  mobileNavigation: [
    { href: "#sobre-mi", label: "About" },
    { href: "#proyectos", label: "Projects" },
    { href: "#skills", label: "Skills" },
    { href: "#ia", label: "AI" },
    { href: "#formacion", label: "Education" },
    { href: "#contacto", label: "Contact" },
  ],
  about: {
    eyebrow: "About me",
    titleBefore: "Full stack on ",
    titleHighlight: ".NET and React",
    titleAfter: ", with the AI tooling wired in.",
    body: "I'm a Full Stack Developer with an e-commerce background. I work with React, Next.js and TypeScript on .NET/C# and SQL Server backends, integrating AWS, testing and CI/CD. I combine product engineering with agentic AI: I build custom skills, wire up MCP servers and orchestrate agents to optimize workflows.",
    tags: ["React", "Next.js", "TypeScript", ".NET", "AWS", "Custom skills", "MCP", "Agent orchestration"],
    stats: {
      experience: "Experience",
      projects: "Projects",
      certifications: "Certifications",
      basedIn: "Based in",
      yearsSuffix: " years",
      location: "Buenos Aires",
    },
  },
  projects: [
    {
      slug: "qrcodedj",
      title: "QRDJ",
      featured: true,
      categories: ["SaaS", "Music", "Payments"],
      summary:
        "SaaS for DJs: guests request songs by scanning a QR while the DJ approves and queues them in real time, with subscription plans and built-in payments. It connects with DiscNativePro to pull approved songs straight into the playlist.",
      tech: ["React", "TypeScript", "Supabase", "Mercado Pago", "PayPal"],
      cover: {
        src: "/projects/qrcodedj.png",
        alt: "QRDJ landing page presenting its QR song-request platform for DJs",
      },
      links: [{ label: "Demo", href: "https://qrdj.com.ar/", kind: "external" }],
    },
    {
      slug: "discnativepro",
      title: "DiscNativePro",
      featured: true,
      categories: ["Desktop", "AI", "Open Source"],
      summary:
        "Open-source, cross-platform DJ software with low-latency audio and AI-assisted harmonic matching.",
      tech: ["C++20", "JUCE", "GitHub Actions"],
      cover: {
        src: "/projects/discnativepro.png",
        alt: "Official DiscNativePro site showing its native DJ suite",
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
        "Interactive music learning platform with a progressive curriculum, tablatures and skill assessment.",
      tech: ["Next.js", "AlphaTab", "Technical SEO"],
      cover: {
        src: "/projects/aprendeguitarra.png",
        alt: "Illustrative view of AprendeGuitarra with interactive tablature and skill assessment",
      },
      links: [{ label: "Demo", href: "https://aprendeguitarra.site", kind: "external" }],
    },
    {
      slug: "gamecollab",
      title: "GameCollab",
      categories: ["Social network", "Collaboration"],
      summary:
        "Social network connecting developers, artists, musicians and designers through projects and collaboration roles.",
      tech: ["Supabase", "PostgreSQL", "Storage"],
      cover: {
        src: "/projects/gamecollab.png",
        alt: "GameCollab home page, a social network for team projects",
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
        "Local 1v1 split-screen multiplayer driving simulator, finalist of the City of Buenos Aires Game Jam.",
      tech: ["Unity", "Split-screen", "ADVA"],
      cover: {
        src: "/projects/alto-bondi.jpg",
        alt: "Promotional illustration of Alto Bondi with buses racing down the avenue",
      },
      links: [{ label: "Play", href: "https://oslothlas.itch.io/alto-bondi", kind: "external" }],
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
      title: "Backend & data",
      items: [
        "C#",
        ".NET / .NET Core",
        "REST APIs",
        "Microservices",
        "Entity Framework Core",
        "SQL Server",
        "MySQL",
      ],
    },
    {
      key: "cloud",
      title: "Cloud & DevOps",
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
      title: "Testing & quality",
      items: ["Vitest", "React Testing Library", "Performance", "Technical SEO", "UI/UX"],
    },
    {
      key: "ai",
      title: "Data, AI & agents",
      items: [
        "GitHub Copilot",
        "Cursor",
        "Claude Code",
        "Antigravity",
        "OpenCode",
        "Google Gemini",
        "NotebookLM",
        "Custom skills",
        "MCP servers",
        "Agent orchestration",
        "Agentic IDEs",
        "Pandas",
        "scikit-learn",
      ],
    },
    {
      key: "methods",
      title: "Methodologies",
      items: ["Scrum", "Agile", "Distributed teams"],
    },
  ],
  experience: [
    {
      id: "oversoft",
      company: "Oversoft",
      role: "Full Stack Developer",
      period: "Nov 2022 · Present",
      current: true,
      highlights: [
        "Vehicle management and e-commerce platform for the car market: vehicle records, purchase orders and internal tools.",
        "Migration of core modules to React, TypeScript and .NET with SQL Server; REST APIs with Entity Framework Core.",
        "Integration of AWS S3, Amplify, Cognito, CodeCommit and CodeArtifact; testing with Vitest and React Testing Library in Scrum teams.",
      ],
    },
    {
      id: "aol-ideas",
      company: "AOL Ideas",
      role: "Software Developer",
      period: "Apr 2022 · Oct 2022",
      highlights: [
        "Web and mobile apps with React, React Native and TypeScript for global clients.",
        "REST API integration and collaboration with distributed teams across time zones.",
      ],
    },
    {
      id: "casa-del-audio",
      company: "Casa del Audio",
      role: "E-commerce Operator",
      period: "Jan 2022 · Mar 2022",
      highlights: [
        "Online store, catalog, SEO and analytics with Google Analytics and SEMrush.",
        "Backlog prioritization alongside the development team.",
      ],
    },
    {
      id: "trust-digital-producer",
      company: "Trust Digital Producer",
      role: "Web Developer",
      period: "Jan 2021 · Dec 2021",
      highlights: [
        "Responsive landing pages with HTML, CSS, JavaScript, React, Bootstrap and Tailwind CSS.",
        "Proposed and executed redesigns to improve user experience.",
      ],
    },
  ],
  aiWorkflow: {
    eyebrow: "AI workflow",
    titleBefore: "AI multiplies execution; ",
    titleHighlight: "judgment",
    titleAfter: " keeps control.",
    subtitle:
      "A seven-stage flow where AI accelerates and engineering decides, using agentic IDEs, custom skills, MCP servers and agent orchestration. Tools I ship with:",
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
    capabilityTags: ["Custom skills", "MCP servers", "Agent orchestration", "Agentic IDEs"],
    capabilitiesEyebrow: "Agentic engineering",
    capabilitiesTitleBefore: "Custom skills, ",
    capabilitiesTitleHighlight: "MCP",
    capabilitiesTitleAfter: " servers and agent orchestration.",
    capabilitiesSubtitle:
      "I design the tools and workflows agents run inside, with the project's context and standards attached.",
    stages: [
      {
        number: 1,
        label: "Discover",
        purpose: "Understand the problem, context and constraints before generating solutions.",
      },
      {
        number: 2,
        label: "Specify",
        purpose: "Turn goals into acceptance criteria, boundaries and actionable artifacts.",
      },
      {
        number: 3,
        label: "Plan",
        purpose: "Break down the work, identify dependencies and choose agents, skills or tools.",
      },
      {
        number: 4,
        label: "Build",
        purpose:
          "Coordinate agentic IDEs, custom skills and MCP servers to implement and generate resources while keeping decisions explicit.",
      },
      {
        number: 5,
        label: "Verify",
        purpose:
          "Review code, run tests and check security, accessibility and acceptance criteria with human validation.",
      },
      {
        number: 6,
        label: "Optimize",
        purpose: "Measure and improve performance, quality, cost and maintainability.",
      },
      {
        number: 7,
        label: "Deliver",
        purpose: "Automate releases, document decisions and leave the work ready to evolve.",
      },
    ],
    caseTitle: "Automated delivery in DiscNativePro",
    caseBody:
      "Linux and Windows builds with GitHub Actions, release publishing and self-updates via GitHub Releases.",
    avatar: {
      src: "/avatar/axel-anime-programming-cutout.png",
      alt: "Anime-style avatar of Axel programming at his desk",
    },
  },
  aiCapabilities: [
    {
      key: "skills",
      title: "Custom skills",
      badge: "Skill authoring",
      featured: true,
      description:
        "I package conventions, quality criteria and repeatable steps into reusable skills so every agent runs with the project's context and standards.",
    },
    {
      key: "mcp",
      title: "MCP servers",
      badge: "MCP integration",
      featured: true,
      description:
        "I connect agents to repositories, documentation, tools and data through MCP servers.",
    },
    {
      key: "orchestration",
      title: "Agent orchestration",
      badge: "Multi-agent",
      description:
        "I split work across specialized agents for implementation, testing, review and documentation, with human validation at every stage.",
    },
    {
      key: "ides",
      title: "Agentic IDEs",
      description:
        "I work with agentic IDEs, persistent context and project memory.",
    },
    {
      key: "resources",
      title: "Resource generation",
      badge: "AI assets",
      description:
        "I generate and evaluate prototypes and visual assets with AI before integrating them into the product.",
    },
    {
      key: "automation",
      title: "Automation & optimization",
      description:
        "I automate builds, validations and deliveries with GitHub Actions and optimize the flow before adding more tools.",
    },
  ],
  formationCards: [
    {
      key: "google-ai",
      title: "Google AI Professional Certificate",
      meta: "Google / Coursera · 2026",
      description:
        "Applied AI professional certificate made up of six courses: app building, data analysis, content creation, writing, research and brainstorming.",
      credential: {
        label: "View credential",
        href: "https://www.coursera.org/account/accomplishments/professional-cert/certificate/NSQEQM07YTLP",
      },
    },
    {
      key: "ai-fundamentals",
      title: "AI Fundamentals",
      meta: "Google · Jun 2026",
      description: "Google fundamentals course on artificial intelligence.",
      credential: {
        label: "View credential",
        href: "https://www.coursera.org/account/accomplishments/records/0RBE22HK2DU1",
      },
    },
    {
      key: "ml-educacionit",
      title: "Machine Learning",
      meta: "EducacionIT · Dec 2023",
      description: "Applied machine learning with Pandas and scikit-learn.",
      credential: {
        label: "View credential",
        href: "https://www.educacionit.com/perfil/ivan-molina-369134/certificado/68646",
      },
    },
    {
      key: "scrum",
      title: "Scrum Fundamentals Certified",
      meta: "SCRUMstudy",
      description: "Scrum fundamentals and agile work in product teams.",
      pending: "Credential to be published",
    },
    {
      key: "unq",
      title: "Programming Degree",
      meta: "National University of Quilmes · 2020–2023",
      description: "University Technical Degree in Computer Programming, in progress.",
    },
  ],
  languages: [
    { name: "Spanish", level: "Native" },
    { name: "English", level: "A2" },
  ],
  heroAvatar: {
    src: "/avatar/axel-anime-cutout.png",
    alt: "Anime-style avatar of Axel Molina standing",
    width: 928,
    height: 1908,
  },
  contactAvatar: {
    src: "/avatar/axel-anime-contact-cutout.png",
    alt: "Anime-style avatar of Axel Molina on a call",
    width: 1000,
    height: 1874,
  },
  ui: {
    nav: {
      brandCta: "Hire me",
      open: "Open menu",
      close: "Close menu",
      navAria: "Sections",
      mobileAria: "Mobile menu",
    },
    footer: { aria: "Footer", copy: "© 2027 Axel Molina. Built with code and AI." },
    toTop: "Back to top",
    hero: {
      greet: "Hi, I'm Axel",
      titleBefore: "Building ",
      titleHighlight: "experiences",
      titleAfter: ".",
      roles: [
        ["Full Stack", "Developer"],
        ["Agentic AI", "Skills · MCP"],
        ["E-commerce", "to production"],
      ],
      ctaProjects: "View projects",
      ctaCv: "Download CV",
      scroll: "Scroll to explore",
    },
    projects: {
      eyebrow: "Work",
      titleBefore: "Selected ",
      titleHighlight: "projects",
      titleAfter: "",
      sub: "Products in production, open source repos and live demos. Each card links to the running app or its repository.",
      featured: "Featured",
    },
    skills: {
      eyebrow: "Skills",
      titleBefore: "Stack and ",
      titleHighlight: "tools",
      titleAfter: "",
      sub: "The technologies I use day to day, grouped by discipline.",
    },
    experience: {
      eyebrow: "Career",
      titleBefore: "What I shipped across ",
      titleHighlight: "four teams",
      titleAfter: ".",
      now: "Current",
    },
    formation: {
      eyebrow: "Education",
      titleBefore: "Four certifications and a ",
      titleHighlight: "degree",
      titleAfter: " in progress.",
    },
    contact: {
      eyebrow: "Contact",
      sub: "Available for full-stack roles and applied AI projects. Answering from Buenos Aires.",
      labels: { email: "Email", linkedin: "LinkedIn", github: "GitHub", location: "Location" },
      values: { linkedin: "/in/axelmolina-dev", github: "@axel-molina", location: "Buenos Aires, Argentina" },
      subjectPrefix: "Portfolio: message from",
      copyEmail: "Copy email",
    },
    form: {
      name: "Name",
      email: "Email",
      message: "Message",
      placeholders: {
        name: "Your name",
        email: "you@email.com",
        message: "Tell me about your project or the opportunity…",
      },
      submit: "Send message",
      sending: "Sending…",
      note: "Your messages land straight in my inbox. You can also write to {email}.",
    },
    toast: {
      emailCopied: "Email copied: {email}",
      copyFallback: "Copy manually: {email}",
      fillAll: "Please fill in name, email and message.",
      badEmail: "Check the email format.",
      sent: "Message sent. I'll reply by email.",
      sendError: "Couldn't send the message. Write me at {email}.",
    },
  },
};
