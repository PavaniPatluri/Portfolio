export interface Project {
  id: string;
  title: string;
  category: 'Full-Stack' | 'Cloud & Systems' | 'Frontend Architecture' | 'Tools & Automation';
  summary: string;
  image?: string;
  tags: string[];
  metrics: string;
  problem: string;
  solution: string;
  architectureHighlights: string[];
  techStack: string[];
  demoUrl?: string;
  githubUrl?: string;
  featured?: boolean;
}

export interface SkillItem {
  name: string;
  level: number; // 1-100
  experience: string;
  category: 'frontend' | 'backend' | 'cloud' | 'practices';
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  period: string;
  location: string;
  description: string;
  achievements: string[];
  skills: string[];
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  period: string;
  location: string;
  grade?: string;
  highlights: string[];
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  year: string;
  credentialId?: string;
}

export interface UserProfile {
  name: string;
  title: string;
  shortBio: string;
  fullBio: string[];
  email: string;
  location: string;
  photoUrl: string;
  availability: string;
  githubUrl: string;
  linkedinUrl: string;
  yearsExperience: string;
  projectsCompleted: string;
  codeUptime: string;
  usersImpacted: string;
}

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  createdAt: string;
}
