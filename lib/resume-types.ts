export interface PersonalInfo {
  fullName: string;
  email: string;
  phone: string;
  location: string;
  summary: string;
}

export interface Education {
  id: string;
  school: string;
  degree: string;
  field: string;
  startDate: string;
  endDate: string;
}

export interface Experience {
  id: string;
  company: string;
  position: string;
  startDate: string;
  endDate: string;
  description: string;
}

export interface Project {
  id: string;
  title: string;
  description: string;
  technologies: string;
  url: string;
}

export interface Skill {
  id: string;
  name: string;
  category: 'technical' | 'soft' | 'tools';
}

export interface Link {
  id: string;
  label: string;
  url: string;
}

export interface ResumeData {
  personalInfo: PersonalInfo;
  education: Education[];
  experience: Experience[];
  projects: Project[];
  skills: Skill[];
  links: Link[];
  template: 'classic' | 'modern' | 'minimal';
  colorTheme: 'teal' | 'navy' | 'burgundy' | 'forest' | 'charcoal';
}

export const defaultResumeData: ResumeData = {
  personalInfo: {
    fullName: '',
    email: '',
    phone: '',
    location: '',
    summary: '',
  },
  education: [],
  experience: [],
  projects: [],
  skills: [],
  links: [],
  template: 'modern',
  colorTheme: 'teal',
};

export interface ATSScore {
  score: number;
  status: 'critical' | 'warning' | 'good';
  suggestions: string[];
  checklist: ATSChecklistItem[];
}

export interface ATSChecklistItem {
  name: string;
  passed: boolean;
  description: string;
}
