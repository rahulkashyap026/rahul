export interface NavLink {
  name: string;
  href: string;
}

export interface Metric {
  label: string;
  value: number;
  prefix?: string;
  suffix?: string;
}

export interface SkillItem {
  name: string;
  level: number;
}

export interface SkillCategory {
  category: string;
  icon: string;
  items: SkillItem[];
}

export interface Service {
  title: string;
  icon: string;
  description: string;
}

export interface ExperienceItem {
  company: string;
  role: string;
  duration: string;
  logo: string;
  responsibilities: string[];
}

export interface EducationItem {
  degree: string;
  institute: string;
  logo: string;
}

export interface CertificationItem {
  name: string;
  issuer: string;
  icon: string;
}

export interface Testimonial {
  name: string;
  role: string;
  avatar: string;
  rating: number;
  quote: string;
}

export interface SocialLink {
  name: string;
  url: string;
  icon: string;
  handle: string;
}