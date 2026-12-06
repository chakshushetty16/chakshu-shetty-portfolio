export interface ProfileInfo {
  name: string;
  initials: string;
  headline: string;
  tagline: string;
  location: string;
  email: string;
  linkedin: string;
  linkedinHandle: string;
  github: string;
  githubHandle: string;
  resumePath: string;
  availability: string;
  summary: string;
  extendedBio: string[];
  careerDirections: {
    title: string;
    description: string;
  }[];
  highlights: {
    value: string;
    label: string;
    source: string;
    featured?: boolean;
  }[];
}

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  period: string;
  category: 'Internship' | 'Leadership' | 'Ambassador';
  location?: string;
  bullets: string[];
  tags: string[];
}

export type ProjectCategory = 'All' | 'Product Strategy' | 'AI & Full-Stack';

export interface ProjectItem {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  category: Exclude<ProjectCategory, 'All'>;
  context: string;
  summary: string;
  technologies: string[];
  contributions: string[];
  metrics: string[];
  routePath?: string;
  githubUrl?: string;
  liveUrl?: string;
  repoStatusNote: string;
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
  details: string;
}

export interface AchievementItem {
  id: string;
  title: string;
  organization: string;
  scale?: string;
  summary: string;
}

export interface SkillEntry {
  name: string;
  evidence: 'Resume' | 'BUGSage Project' | 'Campus 2.0 Case Study';
}

export interface SkillGroupDual {
  id: 'tech' | 'non-tech';
  title: string;
  subtitle: string;
  skills: SkillEntry[];
}
