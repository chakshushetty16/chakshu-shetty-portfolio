export interface HighlightMetric {
  value: string;
  label: string;
  context: string;
}

export interface ProfileInfo {
  name: string;
  initials: string;
  title: string;
  tagline: string;
  location: string;
  email: string;
  linkedin: string;
  linkedinHandle: string;
  github: string;
  githubHandle: string;
  resumePath: string;
  availabilityLabel: string;
  summary: string;
  aboutParagraphs: string[];
  focusPillars: {
    title: string;
    description: string;
  }[];
  metrics: HighlightMetric[];
}

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  period: string;
  type: string;
  location?: string;
  bullets: string[];
  tags: string[];
}

export type ProjectCategory = 'Product Strategy' | 'AI & Engineering';

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  category: ProjectCategory;
  context?: string;
  summary: string;
  technologies: string[];
  contributions: string[];
  highlights?: string[];
  githubUrl?: string;
  liveUrl?: string;
}

export interface SkillGroup {
  id: string;
  category: string;
  description: string;
  items: string[];
}

export interface EducationItem {
  id: string;
  institution: string;
  degree: string;
  period: string;
  location?: string;
  details: string[];
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  focus: string;
}

export interface AchievementItem {
  id: string;
  title: string;
  organization: string;
  recognition: string;
  scale?: string;
}
