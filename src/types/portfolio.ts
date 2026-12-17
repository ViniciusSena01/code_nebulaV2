export type Locale = 'pt' | 'en';
export type Theme = 'dark' | 'light';

export interface LocalizedText {
  pt: string;
  en: string;
}

export type ProjectStage = 'production' | 'completed' | 'mvp' | 'collaborative';
export type ProjectCategory = 'microservices' | 'backend' | 'fullstack' | 'data';

export interface ProjectLink {
  label: LocalizedText;
  url: string;
  kind: 'github' | 'live';
}

export interface ProjectDecision {
  choice: LocalizedText;
  rationale: LocalizedText;
}

export interface ProjectItem {
  id: string;
  index: string;
  title: LocalizedText;
  subtitle: LocalizedText;
  summary: LocalizedText;
  stage: ProjectStage;
  stageLabel: LocalizedText;
  category: ProjectCategory;
  year: string;
  featured?: boolean;
  stack: string[];
  problem: LocalizedText;
  contribution: LocalizedText;
  challenges: LocalizedText[];
  features: LocalizedText[];
  decisions?: ProjectDecision[];
  links: ProjectLink[];
  visibilityNote?: LocalizedText;
}

export type SkillDepth = 'core' | 'practical' | 'foundations';

export interface SkillGroup {
  id: string;
  title: LocalizedText;
  depth: SkillDepth;
  depthLabel: LocalizedText;
  description: LocalizedText;
  items: (string | LocalizedText)[];
}

export interface TrajectoryEntry {
  id: string;
  period: LocalizedText;
  role: LocalizedText;
  organization: string;
  location: LocalizedText;
  type: 'work' | 'education';
  summary: LocalizedText;
  highlights: LocalizedText[];
}

export interface CertificationItem {
  name: string;
  issuer: string;
  hours: string;
  focus: LocalizedText;
}
