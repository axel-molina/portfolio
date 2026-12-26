export type Locale = "es" | "en";

export type NavItem = { href: string; label: string };

export type ProjectLink = { label: string; href: string; kind: "external" | "repo" };

export type Project = {
  slug: string;
  title: string;
  featured?: boolean;
  categories: string[];
  summary: string;
  tech: string[];
  cover: { src: string; alt: string };
  links: ProjectLink[];
};

export type SkillGroup = {
  key: "frontend" | "backend" | "cloud" | "quality" | "ai" | "methods";
  title: string;
  items: string[];
};

export type ExperienceItem = {
  id: string;
  company: string;
  role: string;
  period: string;
  current?: boolean;
  highlights: string[];
};

export type WorkflowStage = {
  number: number;
  label: string;
  purpose: string;
  verified?: boolean;
};

export type AiCapability = {
  key: "skills" | "mcp" | "orchestration" | "ides" | "resources" | "automation";
  title: string;
  description: string;
  badge?: string;
  featured?: boolean;
};

export type FormationCard = {
  key: "google-ai" | "scrum" | "unq";
  title: string;
  meta: string;
  description: string;
  pending?: string;
};

export type Language = { name: string; level: string };

export type RoleCard = [string, string];

export type Dictionary = {
  meta: { title: string; description: string; keywords: string[] };
  profile: {
    name: string;
    role: string;
    email: string;
    linkedin: string;
    github: string;
    location: string;
    cv: string;
    experienceYears: string;
    summary: string;
  };
  navigation: NavItem[];
  mobileNavigation: NavItem[];
  about: {
    eyebrow: string;
    titleBefore: string;
    titleHighlight: string;
    titleAfter: string;
    body: string;
    tags: string[];
    stats: {
      experience: string;
      projects: string;
      certifications: string;
      basedIn: string;
      yearsSuffix: string;
      location: string;
    };
  };
  projects: Project[];
  skillGroups: SkillGroup[];
  experience: ExperienceItem[];
  aiWorkflow: {
    eyebrow: string;
    titleBefore: string;
    titleHighlight: string;
    titleAfter: string;
    subtitle: string;
    tools: string[];
    capabilityTags: string[];
    capabilitiesEyebrow: string;
    capabilitiesTitleBefore: string;
    capabilitiesTitleHighlight: string;
    capabilitiesTitleAfter: string;
    capabilitiesSubtitle: string;
    stages: WorkflowStage[];
    caseTitle: string;
    caseBody: string;
    avatar: { src: string; alt: string };
  };
  aiCapabilities: AiCapability[];
  formationCards: FormationCard[];
  languages: Language[];
  heroAvatar: { src: string; alt: string; width: number; height: number };
  contactAvatar: { src: string; alt: string; width: number; height: number };
  ui: {
    nav: { brandCta: string; open: string; close: string; navAria: string; mobileAria: string };
    footer: { aria: string; copy: string };
    toTop: string;
    aiVerified: string;
    hero: {
      greet: string;
      titleBefore: string;
      titleHighlight: string;
      titleAfter: string;
      roles: RoleCard[];
      ctaProjects: string;
      ctaCv: string;
      scroll: string;
    };
    projects: {
      eyebrow: string;
      titleBefore: string;
      titleHighlight: string;
      titleAfter: string;
      sub: string;
      featured: string;
    };
    skills: {
      eyebrow: string;
      titleBefore: string;
      titleHighlight: string;
      titleAfter: string;
      sub: string;
    };
    experience: {
      eyebrow: string;
      titleBefore: string;
      titleHighlight: string;
      titleAfter: string;
      now: string;
    };
    formation: {
      eyebrow: string;
      titleBefore: string;
      titleHighlight: string;
      titleAfter: string;
    };
    contact: {
      eyebrow: string;
      titleBefore: string;
      titleHighlight: string;
      titleAfter: string;
      sub: string;
      labels: { email: string; linkedin: string; github: string; location: string };
      values: { linkedin: string; github: string; location: string };
      subjectPrefix: string;
      copyEmail: string;
    };
    form: {
      name: string;
      email: string;
      message: string;
      placeholders: { name: string; email: string; message: string };
      submit: string;
      sending: string;
      note: string;
    };
    toast: {
      emailCopied: string;
      copyFallback: string;
      fillAll: string;
      badEmail: string;
      sent: string;
      sendError: string;
    };
  };
};
