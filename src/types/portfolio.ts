export interface Project {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  problem: string;
  solution: string;
  architectureDetails: string[];
  challenges: string[];
  metrics: { label: string; value: string }[];
  tags: string[];
  category: 'Distributed Systems' | 'Cloud Infrastructure' | 'AI & Automation' | 'Full Stack Web';
  liveUrl?: string;
  githubUrl?: string;
  featured: boolean;
  image: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  description: string;
  iconName: string;
  skills: {
    name: string;
    level: number; // 1 - 100
    experience: string;
    isPrimary?: boolean;
  }[];
}

export interface VisionPrinciple {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  description: string;
  quote: string;
  iconName: string;
}

export interface ProcessStep {
  step: string;
  title: string;
  subtitle: string;
  description: string;
  artifacts: string[];
  tools: string[];
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  period: string;
  location: string;
  summary: string;
  highlights: string[];
  technologies: string[];
  architectureFocus: string;
}

export interface ContactFormData {
  name: string;
  email: string;
  company?: string;
  subject: string;
  message: string;
  projectScope: string;
}
