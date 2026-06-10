export interface Project {
  id: number;
  title: string;
  description: string;
  technologies: string[];
  githubUrl?: string;
  liveUrl?: string;
  gradient: string;
  featured?: boolean;
}

export interface SkillCategory {
  id: string;
  name: string;
  icon: string;
  gradient: string;
  iconBg: string;
  skills: string[];
}

export interface TimelineEntry {
  id: string;
  type: "education" | "experience";
  title: string;
  organization: string;
  period: string;
  location?: string;
  description?: string;
  tags?: string[];
}

export interface ContactLink {
  label: string;
  value: string;
  href: string;
  icon: "email" | "linkedin" | "github";
}
