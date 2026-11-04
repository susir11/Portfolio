export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  location: string;
  period: string;
  tagline: string;
  highlights: string[];
  skills: string[];
  playbook?: {
    monitoringTools: string[];
    incidentProtocol: string;
    complianceScope: string;
  };
}

export interface ProjectItem {
  id: string;
  title: string;
  tagline: string;
  description: string;
  technologies: string[];
  highlights: string[];
  metrics?: { label: string; value: string }[];
  architectureSteps?: {
    step: number;
    title: string;
    description: string;
    tech: string;
    badge: string;
  }[];
  githubUrl?: string;
  demoNote?: string;
}

export interface RcaCase {
  id: string;
  title: string;
  category: 'Network' | 'Concurrency' | 'Data Precision' | 'Infrastructure';
  severity: 'P1 - High' | 'P2 - Medium' | 'P3 - Low';
  symptom: string;
  investigation: string;
  rootCause: string;
  resolution: string;
  preventativeAction: string;
}

export interface SkillCategory {
  category: string;
  skills: {
    name: string;
    level: string;
    context: string;
  }[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  period: string;
  details: string;
}
